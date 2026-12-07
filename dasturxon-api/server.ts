// Dasturxon API: Bun + SQLite, tashqi paketlarsiz
import { Database } from "bun:sqlite";
import { createPublicKey, verify } from "node:crypto";

const db = new Database(Bun.env.DB_PATH || "/data/dasturxon.db", { create: true });
db.exec(`PRAGMA journal_mode=WAL; PRAGMA busy_timeout=3000;
CREATE TABLE IF NOT EXISTS tables(id TEXT PRIMARY KEY, key TEXT NOT NULL, name TEXT NOT NULL, answers TEXT NOT NULL, created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS guests(token TEXT PRIMARY KEY, table_id TEXT NOT NULL, device TEXT NOT NULL, name TEXT NOT NULL, score INTEGER NOT NULL, wish TEXT, created INTEGER NOT NULL, UNIQUE(table_id, device));`);
// qs: shu dasturxonga tushgan savol raqamlari (eski dasturxonlarda bo'sh = 0..9)
try { db.exec("ALTER TABLE tables ADD COLUMN qs TEXT"); } catch {}
// tg: dasturxon egasining Telegram ID raqami (Mini App'da ochilgan bo'lsa)
try { db.exec("ALTER TABLE tables ADD COLUMN tg INTEGER"); } catch {}
db.exec("CREATE INDEX IF NOT EXISTS tables_tg ON tables(tg)");
db.exec("CREATE INDEX IF NOT EXISTS guests_device ON guests(device)");
// photo: mehmonning Telegram profil rasmi havolasi
try { db.exec("ALTER TABLE guests ADD COLUMN photo TEXT"); } catch {}
// TOP-30: ega rozi bo'lsagina (ochiq=1) ismi va rasmi ko'rinadi
try { db.exec("ALTER TABLE tables ADD COLUMN ochiq INTEGER NOT NULL DEFAULT 0"); } catch {}
try { db.exec("ALTER TABLE tables ADD COLUMN photo TEXT"); } catch {}
// taom: 10/10 topgan mehmon o'zi tanlagan tansiq taom (rasm fayli nomi)
try { db.exec("ALTER TABLE guests ADD COLUMN taom TEXT"); } catch {}
const FIRST_TEN = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

// 2027-01-01 00:00 Toshkent vaqti
const OPENS_AT = Date.parse(Bun.env.OPENS_AT || "2027-01-01T00:00:00+05:00");
const ORIGINS = (Bun.env.ORIGINS || "https://almexuz.com,https://www.almexuz.com").split(",");
const QUESTIONS = 10, MAX_GUESTS = 300;

// Telegram imzosi bot tokenisiz, Telegram'ning ochiq kaliti bilan tekshiriladi
const BOT_IDS = [8153256406, 8530090189]; // AlmexBlackBot, AlmexMafiaBot
const TG_KEY = createPublicKey({ format: "jwk", key: { kty: "OKP", crv: "Ed25519",
  x: Buffer.from(Bun.env.TG_PUBKEY || "e7bf03a2fa4602af4580703d88dda5bb59f32ed8b02a56c187fe7d34caed242d", "hex").toString("base64url") } });
type TgUser = { id: number; name: string; photo: string | null };
function tgUser(initData: string | null): TgUser | null {
  if (!initData || initData.length > 4096) return null;
  try {
    const f = new URLSearchParams(initData);
    const sign = Buffer.from(f.get("signature") || "", "base64url");
    f.delete("signature"); f.delete("hash");
    if (Date.now() / 1000 - Number(f.get("auth_date")) > 86400) return null;
    const rest = [...f.keys()].sort().map((k) => `${k}=${f.get(k)}`).join("\n");
    if (!BOT_IDS.some((b) => verify(null, Buffer.from(`${b}:WebAppData\n${rest}`), TG_KEY, sign))) return null;
    const u = JSON.parse(f.get("user") || "{}");
    if (!Number.isSafeInteger(u.id)) return null;
    const photo = typeof u.photo_url === "string" && u.photo_url.startsWith("https://") && u.photo_url.length <= 400 ? u.photo_url : null;
    return { id: u.id, name: clean(u.first_name, 24) || "Mehmon", photo };
  } catch { return null; }
}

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

// akkauntning dasturxoni (bir nechta eskisi bo'lsa, mehmoni ko'pi)
const myTable = (uid: number) => db.query(`SELECT id,key FROM tables WHERE tg=?
  ORDER BY (SELECT COUNT(*) FROM guests WHERE table_id=tables.id) DESC, created DESC LIMIT 1`).get(uid) as { id: string; key: string } | null;

function profile(uid: number) {
  const mine = myTable(uid);
  const played = db.query("SELECT t.id, t.name, g.score FROM guests g JOIN tables t ON t.id=g.table_id WHERE g.device=? ORDER BY g.created DESC LIMIT 20").all("tg:" + uid);
  if (!mine) return { played };
  const g = db.query("SELECT name,score,photo,wish IS NOT NULL AS w FROM guests WHERE table_id=? ORDER BY score DESC, created ASC").all(mine.id) as any[];
  const stats = { guests: g.length, wishes: g.filter((x) => x.w).length,
    avg: g.length ? Math.round((g.reduce((s, x) => s + x.score, 0) / g.length) * 10) / 10 : 0,
    best: g.length ? { name: g[0].name, score: g[0].score, photo: g[0].photo } : null };
  return { ...mine, stats, played };
}

// umumiy sonlar va eng ko'p mehmon yig'gan 30 dasturxon (teng bo'lsa oldin yig'gani yuqorida)
function reyting(uid: number | null) {
  const jami = db.query(`SELECT (SELECT COUNT(*) FROM tables) tables, COUNT(DISTINCT device) players, COUNT(wish) wishes FROM guests`).get();
  const hammasi = db.query(`SELECT t.name, t.photo, t.ochiq, t.tg, COUNT(*) n FROM guests g JOIN tables t ON t.id=g.table_id
    GROUP BY t.id ORDER BY n DESC, MAX(g.created) ASC`).all() as any[];
  const top = hammasi.slice(0, 30).map((t) => ({ guests: t.n, me: !!uid && t.tg === uid,
    name: t.ochiq ? t.name : null, photo: t.ochiq ? t.photo : null }));
  const mine = uid ? myTable(uid) : null;
  if (!mine) return { jami, top };
  const i = hammasi.findIndex((t) => t.tg === uid);
  const { ochiq } = db.query("SELECT ochiq FROM tables WHERE id=?").get(mine.id) as any;
  return { jami, top, me: { place: i < 0 ? null : i + 1, guests: i < 0 ? 0 : hammasi[i].n, open: !!ochiq } };
}

async function handle(req: Request, ip: string): Promise<[number, unknown]> {
  const url = new URL(req.url);
  if (url.pathname === "/health") return [200, { ok: true }];
  const user = tgUser(req.headers.get("x-tg")), uid = user?.id ?? null;
  if (url.pathname === "/api/me") {
    if (!uid) return [401, { error: "Telegram tasdiqlanmadi" }];
    return [200, profile(uid)];
  }
  if (url.pathname === "/api/top") {
    if (req.method === "POST") {
      if (!user) return [401, { error: "Telegram tasdiqlanmadi" }];
      let b: any;
      try { b = await req.json(); } catch { return [400, { error: "Noto'g'ri so'rov" }]; }
      db.query("UPDATE tables SET ochiq=?, name=?, photo=? WHERE tg=?").run(b?.open === true ? 1 : 0, user.name, user.photo, user.id);
    }
    return [200, reyting(uid)];
  }
  const m = url.pathname.match(/^\/api\/tables(?:\/([\w-]{8}))?(?:\/(play|wish|taom))?$/);
  if (!m) return [404, { error: "Topilmadi" }];
  const [, id, action] = m;
  let body: any = {};
  if (req.method === "POST") {
    try { body = await req.json(); } catch { return [400, { error: "Noto'g'ri so'rov" }]; }
    if (!body || typeof body !== "object") return [400, { error: "Noto'g'ri so'rov" }];
  }

  if (!id) {
    if (req.method !== "POST") return [405, { error: "Ruxsat yo'q" }];
    if (!user) return [401, { error: "Dasturxon Telegram orqali ochiladi. Ilovani yopib, qayta oching" }];
    const name = user.name;
    if (!validAnswers(body.answers)) return [400, { error: "Javoblarni to'ldiring" }];
    const qs = body.qs === undefined ? FIRST_TEN : body.qs;
    if (!validQs(qs)) return [400, { error: "Savollar noto'g'ri, sahifani yangilang" }];
    const bor = myTable(user.id);   // bir akkauntda bitta dasturxon
    if (bor) return [200, bor];
    if (limited("new:" + ip, 100)) return [429, { error: "Juda ko'p urinish, keyinroq" }];
    const newId = rand(6), key = rand(18);
    db.query("INSERT INTO tables(id,key,name,answers,created,qs,tg) VALUES(?,?,?,?,?,?,?)")
      .run(newId, key, name, JSON.stringify(body.answers), Date.now(), JSON.stringify(qs), uid);
    return [200, { id: newId, key }];
  }

  const table = db.query("SELECT * FROM tables WHERE id=?").get(id) as any;
  if (!table) return [404, { error: "Bunday dasturxon yo'q" }];

  if (!action) {
    const byKey = req.headers.get("x-key") === table.key;
    // eski dasturxon: egasi o'z kaliti bilan Mini App'da ochsa, akkauntiga biriktiriladi
    if (byKey && uid && !table.tg) db.query("UPDATE tables SET tg=? WHERE id=? AND tg IS NULL").run(uid, id);
    const isOwner = byKey || (!!uid && uid === table.tg);
    const unlocked = Date.now() >= OPENS_AT;
    const guests = (db.query("SELECT name,score,wish,photo,created,taom FROM guests WHERE table_id=? ORDER BY score DESC, created ASC").all(id) as any[])
      .map((g) => ({ at: g.created, taom: g.taom, name: g.name, photo: g.photo, score: g.score, hasWish: !!g.wish, wish: isOwner && unlocked ? g.wish : null }));
    const qs = table.qs ? JSON.parse(table.qs) : FIRST_TEN;
    const played = !!uid && !!db.query("SELECT 1 FROM guests WHERE table_id=? AND device=?").get(id, "tg:" + uid);
    return [200, { name: table.name, played, qs, isOwner, key: isOwner ? table.key : undefined, unlocked, opensAt: OPENS_AT, guests }];
  }
  if (req.method !== "POST") return [405, { error: "Ruxsat yo'q" }];

  if (action === "play") {
    // faqat Telegram: ism va rasm imzolangan ma'lumotdan olinadi, bir akkaunt bir marta o'ynaydi
    if (!user) return [401, { error: "O'yin Telegram orqali. Ilovani yopib, qayta oching" }];
    if (uid === table.tg) return [409, { error: "Bu o'z dasturxoningiz" }];
    const name = user.name, device = "tg:" + user.id;
    if (!validAnswers(body.answers)) return [400, { error: "Javoblarni to'ldiring" }];
    if (limited("play:" + ip, 300)) return [429, { error: "Juda ko'p urinish, keyinroq" }];
    if (db.query("SELECT 1 FROM guests WHERE table_id=? AND device=?").get(id, device))
      return [409, { error: "Siz bu dasturxonda o'ynab bo'lgansiz" }];
    const { n } = db.query("SELECT COUNT(*) n FROM guests WHERE table_id=?").get(id) as any;
    if (n >= MAX_GUESTS) return [409, { error: "Dasturxon to'lib ketdi" }];
    const right = JSON.parse(table.answers) as number[];
    const score = body.answers.filter((a: number, i: number) => a === right[i]).length;
    const token = rand(18), at = Date.now();
    db.query("INSERT INTO guests(token,table_id,device,name,score,created,photo) VALUES(?,?,?,?,?,?,?)").run(token, id, device, name, score, at, user.photo);
    return [200, { score, token, at, tanlov: score === QUESTIONS }];
  }

  if (action === "taom") {
    // faqat 10/10, bir marta; shu dasturxonda boshqa odam olgan taom berilmaydi
    const taom = typeof body.taom === "string" && /^[a-z0-9_]{2,40}$/.test(body.taom) ? body.taom : null;
    if (!taom) return [400, { error: "Taom tanlanmadi" }];
    if (db.query("SELECT 1 FROM guests WHERE table_id=? AND taom=?").get(id, taom))
      return [409, { error: "Bu taomni boshqa mehmon olib bo'lgan" }];
    const t = db.query("UPDATE guests SET taom=? WHERE token=? AND table_id=? AND score=? AND taom IS NULL").run(taom, clean(body.token, 64), id, QUESTIONS);
    return t.changes ? [200, { ok: true }] : [409, { error: "Taom allaqachon tanlangan" }];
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
      "access-control-allow-headers": "content-type,x-key,x-tg",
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
