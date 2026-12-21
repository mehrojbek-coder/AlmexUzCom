// Ittifoq galaktikasi (faqat Padshax Owner uchun): galaktika va tergov doskasi ko'rinishlari
(() => {
const NS = "http://www.w3.org/2000/svg";
const mk = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e };
const kes = (s, n) => s.length > n ? s.slice(0, n - 1) + "…" : s;
const RANG = ["#7F77DD", "#1D9E75", "#D85A30", "#D4537E", "#378ADD", "#BA7517", "#639922", "#993556"];
const FON = [["#26215C", "#AFA9EC"], ["#04342C", "#5DCAA5"], ["#4A1B0C", "#F0997B"], ["#4B1528", "#ED93B1"],
  ["#042C53", "#85B7EB"], ["#412402", "#EF9F27"], ["#173404", "#97C459"], ["#72243E", "#D4537E"]];
const NAMUNA = { namuna: true, orglar: [
  { n: "Kazino", it: ["Ittifoq 1", "Ittifoq 2"] }, { n: "Camelot", it: ["Ittifoq 3", "Ittifoq 4", "Ittifoq 5"] },
  { n: "Azakaban", it: ["Ittifoq 6"] }, { n: "Xarvard", it: ["Ittifoq 7", "Ittifoq 8"] }, { n: "Omon", it: ["Ittifoq 9", "Ittifoq 10"] }] };

function galaktika(data, cap) {
  const N = data.orglar.length, cx = 190, cy = 215, R = 100;
  const svg = mk("svg", { viewBox: "0 0 380 430", width: "100%", role: "img", "aria-label": "Ittifoq galaktikasi" });
  svg.style.cssText = "display:block;border-radius:14px;background:#0b0b16";
  let s = 7; const rn = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 55; i++) mk("circle", { cx: rn() * 380, cy: rn() * 430, r: 0.6 + rn() * 0.9, fill: "#cfd2ff", opacity: 0.3 + rn() * 0.5 }, svg);
  mk("circle", { cx, cy, r: R, fill: "none", stroke: "#3a3a66", "stroke-width": 0.5, "stroke-dasharray": "3 5" }, svg);
  mk("circle", { cx, cy, r: 150, fill: "none", stroke: "#25254a", "stroke-width": 0.5, "stroke-dasharray": "2 7" }, svg);
  const halo = mk("circle", { cx, cy, r: 38, fill: "#F5C451", opacity: 0.18 }, svg);
  if (!TINCH) mk("animate", { attributeName: "r", values: "34;42;34", dur: "4s", repeatCount: "indefinite" }, halo);
  mk("circle", { cx, cy, r: 26, fill: "#F5C451" }, svg);
  mk("circle", { cx, cy, r: 18, fill: "#FAEEDA" }, svg);
  const sun = mk("text", { x: cx, y: 263, "text-anchor": "middle", "font-size": 12, "font-weight": 500, fill: "#FAC775" }, svg);
  sun.textContent = "Padshax Owner";
  const orglar = data.orglar.map((o, i) => {
    const k = o.it.length, g = mk("g", { tabindex: "0", role: "button", "aria-label": `${o.n} org, ${k} ta ittifoq` }, svg);
    g.style.cursor = "pointer";
    const rang = RANG[i % RANG.length];
    const x = { o, a: i * 2 * Math.PI / N - Math.PI / 2, k, mr: k > 3 ? 24 : 21 };
    x.ring = mk("circle", { r: 17, fill: "none", stroke: rang, "stroke-width": 1, opacity: 0 }, g);
    x.p = mk("circle", { r: 11, fill: rang }, g);
    x.t = mk("text", { "text-anchor": "middle", "font-size": 12, "font-weight": 500, fill: "#E8E8F5" }, g); x.t.textContent = kes(o.n, 11);
    x.m = o.it.map(() => mk("circle", { r: 4.5, fill: "#D6D8F5", opacity: 0.9 }, g));
    const pick = () => {
      orglar.forEach(y => y.ring.setAttribute("opacity", y === x ? 1 : 0));
      cap(`${o.n} — ${k ? o.it.join(", ") : "ittifoq yo'q"}`);
    };
    g.addEventListener("click", pick);
    g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick() } });
    return x;
  });
  const draw = t => orglar.forEach(x => {
    const a = x.a + t * 0.07, px = cx + Math.cos(a) * R, py = cy + Math.sin(a) * R;
    for (const e of [x.p, x.ring]) { e.setAttribute("cx", px); e.setAttribute("cy", py) }
    x.t.setAttribute("x", px + Math.cos(a) * 36); x.t.setAttribute("y", py + Math.sin(a) * 36 + 4);
    x.m.forEach((m, j) => { const b = t * (0.7 + j * 0.15) + j * (6.283 / x.m.length); m.setAttribute("cx", px + Math.cos(b) * x.mr); m.setAttribute("cy", py + Math.sin(b) * x.mr) });
  });
  draw(0);
  if (!TINCH) { const t0 = performance.now(); const f = n => { if (!svg.isConnected) return; draw((n - t0) / 1000); requestAnimationFrame(f) }; requestAnimationFrame(f) }
  return svg;
}

function doska(data, cap) {
  const N = data.orglar.length, maxK = Math.max(1, ...data.orglar.map(o => o.it.length));
  const slot = 380 / N, OW = Math.min(88, slot - 8), H = 330 + maxK * 34 + 30;
  const svg = mk("svg", { viewBox: `0 0 380 ${H}`, width: "100%", role: "img", "aria-label": "Ittifoq tergov doskasi" });
  svg.style.cssText = "display:block;border-radius:14px;background:#1a1410";
  mk("rect", { x: 14, y: 14, width: 76, height: 22, fill: "none", stroke: "#C0392B", "stroke-width": 1.5 }, svg);
  const mt = mk("text", { x: 52, y: 29, "text-anchor": "middle", "font-size": 12, "font-weight": 500, fill: "#E24B4A" }, svg); mt.textContent = "MAXFIY";
  const S = mk("g", {}, svg), C = mk("g", {}, svg);
  const nodes = [{ id: "o", n: "Padshax Owner", x: 190, y: 40, w: 104, h: 92, bg: "#3a3220", fg: "#F5C451", lv: "Eng tepada" }];
  data.orglar.forEach((o, i) => {
    const x = slot * i + slot / 2, f = FON[i % FON.length];
    nodes.push({ id: "g" + i, n: kes(o.n, Math.max(6, Math.floor(OW / 7))), x, y: 178, w: OW, h: 78, bg: f[0], fg: f[1], p: "o", lv: "Org", full: o.n, k: o.it.length });
    o.it.forEach((t, j) => nodes.push({ id: `g${i}_${j}`, n: kes(t, Math.max(6, Math.floor((slot - 6) / 7))), x: x + (j % 2 ? 5 : -5), y: 322 + j * 34, w: Math.min(70, slot - 6), h: 26, bg: "#2a2a3a", fg: "#8a86a8", p: "g" + i, lv: "Ittifoq", full: t, mini: true }));
  });
  const by = {}; nodes.forEach(n => by[n.id] = n);
  nodes.forEach((n, i) => {
    if (!n.p) return; const q = by[n.p], x1 = q.x, y1 = q.y + 2, x2 = n.x, y2 = n.y + 2;
    n.s = mk("path", { d: `M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.max(y1, y2) + 12 + (y2 - y1) * 0.35} ${x2} ${y2}`, fill: "none", stroke: "#C0392B", "stroke-width": 1.6, pathLength: 1 }, S);
    if (!TINCH) n.s.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1100, delay: 100 * i, easing: "ease-out", fill: "backwards" }), n.s.style.strokeDasharray = 1;
  });
  nodes.forEach(n => {
    const g = mk("g", { tabindex: "0", role: "button", "aria-label": `${n.full || n.n}, ${n.lv}` }, C); g.style.cursor = "pointer"; n.g = g;
    const x = n.x - n.w / 2, y = n.y;
    mk("rect", { x: x + 3, y: y + 3, width: n.w, height: n.h, fill: "#000", opacity: 0.35 }, g);
    n.paper = mk("rect", { x, y, width: n.w, height: n.h, fill: "#EAE2CC", stroke: "none", "stroke-width": 2 }, g);
    if (n.mini) { const t = mk("text", { x: n.x, y: y + 17, "text-anchor": "middle", "font-size": 11, "font-weight": 500, fill: "#2b2418" }, g); t.textContent = n.n }
    else {
      const ph = n.h - 24; mk("rect", { x: x + 6, y: y + 8, width: n.w - 12, height: ph - 4, fill: n.bg }, g);
      const m = y + 8 + (ph - 4) / 2, r = Math.min(n.w, ph) * 0.16;
      mk("circle", { cx: n.x, cy: m - r * 0.6, r, fill: n.fg }, g);
      mk("path", { d: `M${n.x - r * 2} ${y + 8 + ph - 4} Q${n.x} ${m + r * 0.4} ${n.x + r * 2} ${y + 8 + ph - 4} Z`, fill: n.fg }, g);
      const t = mk("text", { x: n.x, y: y + n.h - 7, "text-anchor": "middle", "font-size": 12, "font-weight": 500, fill: "#2b2418" }, g); t.textContent = n.n;
    }
    mk("circle", { cx: n.x, cy: y + 3, r: 3.5, fill: "#8c2a20" }, g);
    const pick = () => {
      nodes.forEach(o => {
        const on = o === n || o.p === n.id || n.p === o.id;
        if (o.s) { o.s.setAttribute("opacity", on ? 1 : 0.25); o.s.setAttribute("stroke-width", on ? 2.4 : 1.6) }
        o.paper.setAttribute("stroke", o === n ? "#E24B4A" : "none"); o.g.setAttribute("opacity", on ? 1 : 0.55);
      });
      cap(`${n.full || n.n} — ${n.lv}${n.k ? ` · ${n.k} ta ittifoq` : ""}`);
    };
    g.addEventListener("click", pick);
    g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick() } });
  });
  return svg;
}

window.galaktikaEkran = async function () {
  const orq = ortga;
  screen(p("Yuklanmoqda..."), end(back(orq)));
  let data = NAMUNA;
  try { const r = await api("/api/shajara"); if (r && Array.isArray(r.orglar) && r.orglar.length) data = r } catch {}
  if (location.hash !== "#/galaktika") return;
  let rejim = store.get("galaktika") === "doska" ? "doska" : "galaktika";
  const joy = el("div"), izoh = el("p", { className: "kichik", ariaLive: "polite" }, "Birini bosing: bog'lanishlar ko'rinadi");
  const g1 = btn("🪐 Galaktika", () => qur("galaktika")), g2 = btn("🕵️ Doska", () => qur("doska"));
  function qur(r) {
    rejim = r; store.set("galaktika", r);
    g1.className = r === "galaktika" ? "gold" : ""; g2.className = r === "doska" ? "gold" : "";
    g1.setAttribute("aria-pressed", r === "galaktika"); g2.setAttribute("aria-pressed", r === "doska");
    izoh.textContent = "Birini bosing: bog'lanishlar ko'rinadi";
    joy.replaceChildren((r === "galaktika" ? galaktika : doska)(data, t => { izoh.textContent = t }));
  }
  screen(h1("Ittifoq galaktikasi"), p("Padshax Owner → orglar → ittifoqlar"),
    el("div", { style: "display:flex;gap:10px" }, g1, g2), joy, izoh,
    data.namuna ? p("Hozircha namuna ma'lumot: haqiqiy orglar va ittifoqlar keyin ulanadi.") : null,
    end(back(orq)));
  qur(rejim);
};
})();
