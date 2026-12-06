// Dasturxon API: Bun + SQLite, tashqi paketlarsiz
import { Database } from "bun:sqlite";

const db = new Database(Bun.env.DB_PATH || "/data/dasturxon.db", { create: true });
db.exec(`PRAGMA journal_mode=WAL; PRAGMA busy_timeout=3000;
CREATE TABLE IF NOT EXISTS tables(id TEXT PRIMARY KEY, key TEXT NOT NULL, name TEXT NOT NULL, answers TEXT NOT NULL, created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS guests(token TEXT PRIMARY KEY, table_id TEXT NOT NULL, device TEXT NOT NULL, name TEXT NOT NULL, score INTEGER NOT NULL, wish TEXT, created INTEGER NOT NULL, UNIQUE(table_id, device));`);
// qs: shu dasturxonga tushgan savol raqamlari (eski dasturxonlarda bo'sh = 0..9)
try { db.exec("ALTER TABLE tables ADD COLUMN qs TEXT"); } catch {}
const FIRST_TEN = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

// 2027-01-01 00:00 Toshkent vaqti
const OPENS_AT = Date.parse(Bun.env.OPENS_AT || "2027-01-01T00:00:00+05:00");
const ORIGINS = (Bun.env.ORIGINS || "https://almexuz.com,https://www.almexuz.com").split(",");
const QUESTIONS = 10, MAX_GUESTS = 300;

const hits = new Map<string, { n: number; until: number }>();
function limited(k: string, max: number) {
  const now = Date.now();
  if (hits.size > 20000) for (const [key, v] of hits) if (v.until < now) hits.delete(key);
  let h = hits.get(k);
  if (!h || h.until < now) hits.set(k, (h = { n: 0, until: now + 3600_000 }));
  return ++h.n > max;
}
const rand = (n: number) => Buffer.from(crypto.getRandomValues(new Uint8Array(n))).toString("base64url");
const clean = (v: unknown, max: number) =>
  typeof v === "string" ? [...v.replace(/[\u0000-\u001f\u007f‪-‮⁦-⁩]/g, " ").trim()].slice(0, max).join("") : "";
const validAnswers = (a: unknown): a is number[] =>
  Array.isArray(a) && a.length === QUESTIONS && a.every((x) => Number.isInteger(x) && x >= 0 && x <= 3);

const validQs = (q: unknown): q is number[] =>
  Array.isArray(q) && q.length === QUESTIONS && new Set(q).size === QUESTIONS && q.every((x) => Number.isInteger(x) && x >= 0 && x < 1000);

async function handle(req: Request, ip: string): Promise<[number, unknown]> {
  const url = new URL(req.url);
  if (url.pathname === "/health") return [200, { ok: true }];
  const m = url.pathname.match(/^\/api\/tables(?:\/([\w-]{8}))?(?:\/(play|wish))?$/);
  if (!m) return [404, { error: "Topilmadi" }];
  const [, id, action] = m;
  let body: any = {};
  if (req.method === "POST") {
    try { body = await req.json(); } catch { return [400, { error: "Noto'g'ri so'rov" }]; }
    if (!body || typeof body !== "object") return [400, { error: "Noto'g'ri so'rov" }];
  }

  if (!id) {
    if (req.method !== "POST") return [405, { error: "Ruxsat yo'q" }];
    const name = clean(body.name, 24);
    if (!name || !validAnswers(body.answers)) return [400, { error: "Ism va javoblarni to'ldiring" }];
    const qs = body.qs === undefined ? FIRST_TEN : body.qs;
    if (!validQs(qs)) return [400, { error: "Savollar noto'g'ri, sahifani yangilang" }];
    if (limited("new:" + ip, 100)) return [429, { error: "Juda ko'p urinish, keyinroq" }];
    const newId = rand(6), key = rand(18);
    db.query("INSERT INTO tables(id,key,name,answers,created,qs) VALUES(?,?,?,?,?,?)")
      .run(newId, key, name, JSON.stringify(body.answers), Date.now(), JSON.stringify(qs));
    return [200, { id: newId, key }];
  }

  const table = db.query("SELECT * FROM tables WHERE id=?").get(id) as any;
  if (!table) return [404, { error: "Bunday dasturxon yo'q" }];

  if (!action) {
    const isOwner = req.headers.get("x-key") === table.key;
    const unlocked = Date.now() >= OPENS_AT;
    const guests = (db.query("SELECT name,score,wish FROM guests WHERE table_id=? ORDER BY score DESC, created ASC").all(id) as any[])
      .map((g) => ({ name: g.name, score: g.score, hasWish: !!g.wish, wish: isOwner && unlocked ? g.wish : null }));
    const qs = table.qs ? JSON.parse(table.qs) : FIRST_TEN;
    return [200, { name: table.name, qs, isOwner, unlocked, opensAt: OPENS_AT, guests }];
  }
  if (req.method !== "POST") return [405, { error: "Ruxsat yo'q" }];

  if (action === "play") {
    const name = clean(body.name, 24), device = clean(body.device, 64);
    if (!name || device.length < 8 || !validAnswers(body.answers)) return [400, { error: "Ism va javoblarni to'ldiring" }];
    if (limited("play:" + ip, 300)) return [429, { error: "Juda ko'p urinish, keyinroq" }];
    if (db.query("SELECT 1 FROM guests WHERE table_id=? AND device=?").get(id, device))
      return [409, { error: "Siz bu dasturxonda o'ynab bo'lgansiz" }];
    const { n } = db.query("SELECT COUNT(*) n FROM guests WHERE table_id=?").get(id) as any;
    if (n >= MAX_GUESTS) return [409, { error: "Dasturxon to'lib ketdi" }];
    const right = JSON.parse(table.answers) as number[];
    const score = body.answers.filter((a: number, i: number) => a === right[i]).length;
    const token = rand(18);
    db.query("INSERT INTO guests VALUES(?,?,?,?,?,NULL,?)").run(token, id, device, name, score, Date.now());
    return [200, { score, token }];
  }

  const wish = clean(body.wish, 300);
  if (!wish) return [400, { error: "Tilak bo'sh" }];
  const r = db.query("UPDATE guests SET wish=? WHERE token=? AND table_id=? AND wish IS NULL").run(wish, clean(body.token, 64), id);
  return r.changes ? [200, { ok: true }] : [409, { error: "Tilak allaqachon yozilgan" }];
}

const server = Bun.serve({
  port: Number(Bun.env.PORT || 8080),
  maxRequestBodySize: 4096,
  async fetch(req, srv) {
    const origin = req.headers.get("origin") || "";
    const headers: Record<string, string> = { "cache-control": "no-store", vary: "origin" };
    if (ORIGINS.includes(origin)) Object.assign(headers, {
      "access-control-allow-origin": origin,
      "access-control-allow-headers": "content-type,x-key",
      "access-control-allow-methods": "GET,POST",
      "access-control-max-age": "86400",
    });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
    const ip = req.headers.get("x-real-ip") || srv.requestIP(req)?.address || "?";
    try {
      const [status, data] = await handle(req, ip);
      return Response.json(data, { status, headers });
    } catch (e) {
      console.error("ERROR", e);
      return Response.json({ error: "Server xatosi" }, { status: 500, headers });
    }
  },
});
console.log("Dasturxon API ishga tushdi, port", server.port);
