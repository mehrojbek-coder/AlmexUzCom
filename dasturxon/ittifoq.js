// Ittifoq shajarasi (faqat Padshax Owner uchun): mafiya tergov doskasi
(() => {
const NS = "http://www.w3.org/2000/svg";
const mk = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e };
const kes = (s, n) => s.length > n ? s.slice(0, n - 1) + "…" : s;
const SERIF = "Lora,Georgia,serif", MONO = "'Courier New',Courier,monospace";
// [quyuq, o'rta, harf rangi]
const FON = [["#1d1850", "#4a3fa8", "#CECBF6"], ["#04342C", "#0F6E56", "#9FE1CB"], ["#4A1B0C", "#993C1D", "#F5C4B3"], ["#4B1528", "#993556", "#F4C0D1"],
  ["#042C53", "#185FA5", "#B5D4F4"], ["#412402", "#854F0B", "#FAC775"], ["#173404", "#3B6D11", "#C0DD97"], ["#501313", "#A32D2D", "#F7C1C1"]];
const L = (n, extra) => ({ n, photo: "img/" + n.toLowerCase() + ".jpg", ...extra });
const NAMUNA = { orglar: [
  { n: "Old Jama", full: "Old Jama", rol: "PIK 1-organizator · Kazino va Camelot reklama kapitani", photo: "img/old-owner.jpg", it: [
    L("Kazino", { yil: "2024", tarix: [
      ["03.12.2024", "Kazino ittifoqi ochildi."],
      ["12.10.2025", "Kazinoning 1-owneri Pazeek (@Pazeek) ittifoqni Padshax Owner Mehrojga sotdi. Mehroj sotib oldi va shundan beri egalik qiladi."]] }),
    L("Camelot", { yil: "2025", tarix: [["15.11.2025", "Camelot ittifoqi ochildi."]] })] },
  { ...L("Padshax", { yil: "2026", tarix: [["12.01.2026", "Padshax ittifoqi ochildi."]] }), itf: true, it: [] },
  { ...L("Azakaban"), itf: true, it: [] },
  { ...L("Xarvard", { yil: "2026", tarix: [["13.08.2026", "Mehroj tomonidan sotib olingan."]] }), itf: true, it: [] },
  { ...L("Omon", { yil: "2026", tarix: [["08.09.2026", "Ittifoq Mehrojga sotildi, Mehroj sotib oldi."]] }), itf: true, it: [] }] };

if (!document.getElementById("shj-css")) {
  const st = document.createElement("style"); st.id = "shj-css";
  st.textContent = `.shj-stat{display:flex;gap:10px;margin:4px 0 14px}
.shj-stat div{flex:1;text-align:center;padding:10px 6px;border-radius:14px;border:1px solid rgba(241,195,106,.4);background:linear-gradient(180deg,rgba(241,195,106,.16),rgba(241,195,106,.03))}
.shj-stat b{display:block;font:600 26px/1.1 Lora,Georgia,serif;color:#fce6ae}.shj-stat span{font-size:12px;color:var(--xira)}
.shj-dosye{margin-top:14px;padding:14px 16px 16px;border-radius:6px;background:linear-gradient(180deg,#F3EBD6,#DDD0AE);color:#2b2418;font:13px/1.55 'Courier New',Courier,monospace;text-align:left;border-left:5px solid #C0392B;box-shadow:0 8px 22px #0007;min-height:70px;position:relative}
.shj-dosye small{display:block;font-size:11px;letter-spacing:2px;color:#9a3b30;margin-bottom:2px}
.shj-dosye b{display:block;font:600 19px/1.25 Lora,Georgia,serif;margin-bottom:6px}
.shj-dosye i{font-style:normal;display:inline-block;margin:4px 5px 0 0;padding:2px 9px;border-radius:99px;background:#2b2418;color:#EAE2CC;font-size:12px}
.shj-tl{margin-top:10px;border-top:1px dashed #8a7656;padding-top:6px}.shj-tl p{margin:6px 0;text-align:left;color:#2b2418;font-size:13px}.shj-tl strong{color:#9a3b30}
.shj-dosye.yangi{animation:shj-in .35s ease-out}
@keyframes shj-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`;
  document.head.append(st);
}

function doska(data, onPick) {
  const nm = t => typeof t === "string" ? t : t.n;
  const N = data.orglar.length, maxK = Math.max(1, ...data.orglar.map(o => o.it.length));
  const slot = 372 / N, OW = Math.max(46, Math.min(96, slot - 4)), NW = Math.min(78, slot - 4);
  const Y_OWN = 48, Y_ORG = 204, ORG_H = 102, Y_IT = 352, H = maxK ? Y_IT + maxK * 42 + 28 : Y_ORG + ORG_H + 44;
  const svg = mk("svg", { viewBox: `0 0 380 ${H}`, width: "100%", role: "img", "aria-label": "Ittifoq shajarasi: tergov doskasi" });
  svg.style.cssText = "display:block;border-radius:16px;box-shadow:0 14px 34px #000a";
  const D = mk("defs", {}, svg);
  const grad = (id, a, stops) => { const g = mk("linearGradient", { id, ...a }, D); stops.forEach(([o, c, op]) => mk("stop", { offset: o, "stop-color": c, "stop-opacity": op ?? 1 }, g)) };
  const rg = mk("radialGradient", { id: "bgr", cx: "50%", cy: "20%", r: "90%" }, D);
  [[0, "#34271d"], [0.55, "#1b1511"], [1, "#0b0705"]].forEach(([o, c]) => mk("stop", { offset: o, "stop-color": c }, rg));
  grad("ppr", { x1: 0, y1: 0, x2: 0, y2: 1 }, [[0, "#F6EEDA"], [1, "#DFD2B0"]]);
  grad("nte", { x1: 0, y1: 0, x2: 1, y2: 1 }, [[0, "#F1E4B6"], [1, "#DCCB92"]]);
  grad("gld", { x1: 0, y1: 0, x2: 1, y2: 1 }, [[0, "#FCE6AE"], [0.5, "#EEBD5F"], [1, "#A9792A"]]);
  grad("spt", { x1: 0, y1: 0, x2: 0, y2: 1 }, [[0, "#fff6d8", 0.13], [1, "#fff6d8", 0]]);
  FON.slice(0, Math.min(N, FON.length)).forEach((f, i) => grad("f" + i, { x1: 0, y1: 0, x2: 1, y2: 1 }, [[0, f[0]], [1, f[1]]]));
  grad("own", { x1: 0, y1: 0, x2: 1, y2: 1 }, [[0, "#4a3d22"], [1, "#17120b"]]);
  const fl = mk("filter", { id: "shd", x: "-20%", y: "-20%", width: "150%", height: "160%" }, D);
  mk("feDropShadow", { dx: 2, dy: 5, stdDeviation: 3, "flood-color": "#000", "flood-opacity": 0.55 }, fl);
  const gr = mk("filter", { id: "grn", x: 0, y: 0, width: "100%", height: "100%" }, D);
  mk("feTurbulence", { type: "fractalNoise", baseFrequency: 0.85, numOctaves: 2, seed: 4 }, gr);
  mk("feColorMatrix", { values: "0 0 0 0 0.95  0 0 0 0 0.85  0 0 0 0 0.65  0 0 0 0.10 0" }, gr);

  mk("rect", { width: 380, height: H, fill: "url(#bgr)" }, svg);
  mk("rect", { width: 380, height: H, filter: "url(#grn)", "pointer-events": "none" }, svg);
  mk("polygon", { points: `150,0 230,0 330,${Y_ORG + 120} 50,${Y_ORG + 120}`, fill: "url(#spt)", "pointer-events": "none" }, svg);
  mk("rect", { x: 5, y: 5, width: 370, height: H - 10, rx: 12, fill: "none", stroke: "#5a4330", "stroke-width": 3 }, svg);
  mk("rect", { x: 8.5, y: 8.5, width: 363, height: H - 17, rx: 10, fill: "none", stroke: "#2a1d12", "stroke-width": 1 }, svg);
  [[16, 16], [364, 16], [16, H - 16], [364, H - 16]].forEach(([x, y]) => { mk("circle", { cx: x, cy: y, r: 3.4, fill: "#B88A2E" }, svg); mk("circle", { cx: x - 0.9, cy: y - 0.9, r: 1.1, fill: "#FCE6AE", opacity: 0.8 }, svg) });
  const stamp = mk("g", { transform: "rotate(-7 58 34)", opacity: 0.92 }, svg);
  mk("rect", { x: 18, y: 20, width: 80, height: 26, fill: "none", stroke: "#C0392B", "stroke-width": 1.8 }, stamp);
  mk("rect", { x: 21, y: 23, width: 74, height: 20, fill: "none", stroke: "#C0392B", "stroke-width": 0.6 }, stamp);
  const sm = mk("text", { x: 58, y: 38, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: "#E24B4A", "font-family": MONO, "letter-spacing": 2 }, stamp); sm.textContent = "MAXFIY";

  const S = mk("g", {}, svg), C = mk("g", {}, svg);
  const me = (typeof TG !== "undefined" && TG?.initDataUnsafe?.user) || {};
  const meIsm = [me.first_name, me.last_name].filter(Boolean).join(" ") + (me.username ? ` (@${me.username})` : "");
  const nodes = [{ id: "o", n: "Padshax Owner", x: 190, y: Y_OWN, w: 118, h: 112, lv: "owner", rot: 0, info: { title: "Padshax Owner", rol: (meIsm ? meIsm + " · " : "") + "Eng tepada", items: data.orglar.map(o => o.full || o.n) } }];
  const ROT = [-2.6, 1.8, -1.3, 2.5, -1.9, 1.2, -2.2, 2];
  data.orglar.forEach((o, i) => {
    const x = 4 + slot * i + slot / 2;
    nodes.push({ id: "g" + i, n: kes(o.n, Math.max(6, Math.floor(OW / (OW < 70 ? 5.6 : 7.2)))), x, y: Y_ORG, w: OW, h: ORG_H, p: "o", lv: "org", f: i % FON.length, rot: ROT[i % ROT.length], photo: o.photo, letter: (o.n[0] || "?").toUpperCase(), k: o.it.length, itf: o.itf, yil: o.yil,
      info: { title: o.full || o.n, rol: o.itf ? "Ittifoq" : (o.rol || `Org · ${o.it.length} ta ittifoq`), items: o.it.map(nm), tarix: o.tarix } });
    o.it.forEach((t, j) => nodes.push({ id: `g${i}_${j}`, photo: t.photo, n: kes(nm(t), Math.max(5, Math.floor((NW - (t.photo ? 30 : 6)) / (t.photo ? 5.6 : 6.3)))), x: Math.min(374 - NW / 2, Math.max(6 + NW / 2, x + (j % 2 ? 3 : -3))), y: Y_IT + j * 42, w: NW, h: 32, p: "g" + i, lv: "it", rot: (j % 2 ? 2.4 : -2.2),
      info: { title: nm(t), rol: `Ittifoq · ${o.full || o.n} tarkibida`, items: [], tarix: t.tarix } }));
  });
  const by = {}; nodes.forEach(n => by[n.id] = n);
  const lvOrder = { owner: 0, org: 1, it: 2 };

  nodes.forEach((n, i) => {
    if (!n.p) return; const q = by[n.p], x1 = q.x, y1 = q.y + 3, x2 = n.x, y2 = n.y + 3;
    const d = `M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.max(y1, y2) + 14 + (y2 - y1) * 0.3} ${x2} ${y2}`;
    n.sh = mk("path", { d, fill: "none", stroke: "#000", "stroke-width": 2.4, opacity: 0.35, transform: "translate(1.5 3)", pathLength: 1 }, S);
    n.s = mk("path", { d, fill: "none", stroke: "#D23B32", "stroke-width": 1.8, "stroke-linecap": "round", pathLength: 1 }, S);
    if (!TINCH) for (const e of [n.sh, n.s]) { e.style.strokeDasharray = 1; e.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 900, delay: 750 + 70 * i, easing: "ease-out", fill: "backwards" }) }
  });

  const pin = (g, x, y) => { mk("circle", { cx: x + 1, cy: y + 2, r: 4.6, fill: "#000", opacity: 0.4 }, g); mk("circle", { cx: x, cy: y, r: 4.6, fill: "#B88A2E" }, g); mk("circle", { cx: x, cy: y, r: 3.6, fill: "#E9C25F" }, g); mk("circle", { cx: x - 1.1, cy: y - 1.2, r: 1.2, fill: "#fff", opacity: 0.75 }, g) };

  nodes.forEach((n, idx) => {
    const outer = mk("g", { tabindex: "0", role: "button", "aria-label": `${n.info.title}, ${n.info.rol}` }, C);
    outer.style.cssText = "cursor:pointer;transform-box:fill-box;transform-origin:center;transition:transform .25s ease,opacity .25s;outline:none";
    n.g = outer;
    const g = mk("g", { transform: `rotate(${n.rot} ${n.x} ${n.y + n.h / 2})` }, outer), x = n.x - n.w / 2, y = n.y;
    const card = mk("g", { filter: "url(#shd)" }, g);
    n.paper = mk("rect", { x, y, width: n.w, height: n.h, rx: n.lv === "owner" ? 4 : 2, fill: n.lv === "it" ? "url(#nte)" : "url(#ppr)" }, card);
    if (n.lv === "owner") {
      mk("rect", { x: x + 1.5, y: y + 1.5, width: n.w - 3, height: n.h - 3, rx: 3, fill: "none", stroke: "url(#gld)", "stroke-width": 3 }, g);
      mk("rect", { x: x + 9, y: y + 14, width: n.w - 18, height: 62, fill: "url(#own)" }, g);
      const ou = (typeof TG !== "undefined" && TG?.initDataUnsafe?.user) || {};
      if (ou.photo_url && /^https:\/\//.test(ou.photo_url)) {
        const cp = mk("clipPath", { id: "cpo" }, D); mk("rect", { x: x + 9, y: y + 14, width: n.w - 18, height: 62 }, cp);
        mk("image", { href: ou.photo_url, x: x + 9, y: y + 14, width: n.w - 18, height: 62, preserveAspectRatio: "xMidYMid slice", "clip-path": "url(#cpo)" }, g);
      } else {
        mk("circle", { cx: n.x, cy: y + 38, r: 12, fill: "#F5C451" }, g);
        mk("path", { d: `M${n.x - 27} ${y + 76} Q${n.x} ${y + 40} ${n.x + 27} ${y + 76} Z`, fill: "#F5C451" }, g);
      }
      mk("rect", { x: x + 9, y: y + 82, width: n.w - 18, height: 21, fill: "#1c1710" }, g);
      const t = mk("text", { x: n.x, y: y + 96.5, "text-anchor": "middle", "font-size": 12.5, "font-weight": 600, fill: "#FAC775", "font-family": SERIF, "letter-spacing": 0.4 }, g); t.textContent = "Padshax Owner";
      const cr = mk("g", { transform: `translate(${n.x} ${y - 2})` }, g);
      mk("path", { d: "M-16 0 L-16 -13 L-8 -6 L0 -17 L8 -6 L16 -13 L16 0 Z", fill: "url(#gld)", stroke: "#8a6320", "stroke-width": 1 }, cr);
      [[-16, -14], [0, -18], [16, -14]].forEach(([a, b]) => mk("circle", { cx: a, cy: b, r: 2.2, fill: "#fff3c4" }, cr));
      mk("circle", { cx: x + n.w - 6, cy: y + n.h - 6, r: 9, fill: "#8c2a20" }, g); mk("circle", { cx: x + n.w - 6, cy: y + n.h - 6, r: 6, fill: "none", stroke: "#b8443a", "stroke-width": 1 }, g);
    } else if (n.lv === "org") {
      const f = FON[n.f], ph = ORG_H - 40;
      mk("rect", { x: x + 6, y: y + 10, width: n.w - 12, height: ph, fill: `url(#f${n.f})` }, g);
      if (n.photo && /^(https:\/\/|img\/)/.test(n.photo)) {
        const cp = mk("clipPath", { id: "cp" + idx }, D); mk("rect", { x: x + 6, y: y + 10, width: n.w - 12, height: ph }, cp);
        mk("image", { href: n.photo, x: x + 6, y: y + 10, width: n.w - 12, height: ph, preserveAspectRatio: "xMidYMid meet", "clip-path": `url(#cp${idx})` }, g);
      } else {
        const l = mk("text", { x: n.x, y: y + 10 + ph / 2 + 11, "text-anchor": "middle", "font-size": 34, "font-weight": 600, fill: f[2], "font-family": SERIF }, g); l.textContent = n.letter;
      }
      mk("rect", { x: x + 6.5, y: y + 10.5, width: n.w - 13, height: ph - 1, fill: "none", stroke: "#fff", "stroke-opacity": 0.14 }, g);
      const t = mk("text", { x: n.x, y: y + ORG_H - 21, "text-anchor": "middle", "font-size": OW < 70 ? 10.5 : 12.5, "font-weight": 600, fill: "#2b2418", "font-family": SERIF }, g); t.textContent = n.n;
      const c = mk("text", { x: n.x, y: y + ORG_H - 7, "text-anchor": "middle", "font-size": 10.5, fill: "#8a7656", "font-family": MONO }, g); c.textContent = n.k ? `${n.k} ittifoq` : (n.itf ? (n.yil ? `${n.yil}-yil` : "ittifoq") : "org");
      mk("rect", { x: n.x - 17, y: y - 7, width: 34, height: 13, fill: "#EADFC0", opacity: 0.8, transform: `rotate(-4 ${n.x} ${y})` }, g);
    } else {
      mk("path", { d: `M${x + n.w - 9} ${y + n.h} L${x + n.w} ${y + n.h - 9} L${x + n.w} ${y + n.h} Z`, fill: "#B9A66B" }, g);
      const lg = n.photo && /^img\//.test(n.photo);
      if (lg) { const cp = mk("clipPath", { id: "cpn" + idx }, D); mk("rect", { x: x + 5, y: y + 6, width: 22, height: 22, rx: 3 }, cp);
        mk("image", { href: n.photo, x: x + 5, y: y + 6, width: 22, height: 22, preserveAspectRatio: "xMidYMid slice", "clip-path": `url(#cpn${idx})` }, g); }
      const t = mk("text", { x: lg ? n.x + 13 : n.x, y: y + 20, "text-anchor": "middle", "font-size": lg ? 9.5 : 11.5, "font-weight": 600, fill: "#2b2418", "font-family": MONO }, g); t.textContent = n.n;
      mk("rect", { x: x + 8, y: y + 25, width: n.w - 16, height: 1, fill: "#2b2418", opacity: 0.25 }, g);
    }
    if (n.lv !== "org") pin(g, n.x, y + 3);

    if (!TINCH) outer.animate([{ transform: "translateY(-34px) scale(.92)", opacity: 0 }, { transform: "none", opacity: 1 }],
      { duration: 560, delay: 130 * lvOrder[n.lv] + 30 * idx, easing: "cubic-bezier(.2,.9,.3,1.25)", fill: "backwards" });

    const pick = () => {
      try { TG?.HapticFeedback?.impactOccurred?.("light") } catch {}
      nodes.forEach(o => {
        const on = o === n || o.p === n.id || n.p === o.id;
        if (o.s) { o.s.setAttribute("stroke", on ? "#FF5A4F" : "#D23B32"); o.s.setAttribute("stroke-width", on ? 2.8 : 1.8); o.s.setAttribute("opacity", on ? 1 : 0.22); o.sh.setAttribute("opacity", on ? 0.4 : 0.1) }
        o.g.style.opacity = on ? 1 : 0.5; o.g.style.transform = o === n ? "translateY(-4px) scale(1.05)" : "none";
        o.paper.setAttribute("stroke", o === n ? "#E24B4A" : "none"); o.paper.setAttribute("stroke-width", 2);
      });
      onPick(n.info);
    };
    outer.addEventListener("click", pick);
    outer.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick() } });
  });
  return svg;
}

window.galaktikaEkran = async function () {
  const orq = ortga;
  screen(p("Yuklanmoqda..."), end(back(orq)));
  let data = NAMUNA;
  try { const r = await api("/api/shajara"); if (r && Array.isArray(r.orglar) && r.orglar.length) data = r } catch {}
  if (location.hash !== "#/galaktika") return;
  const dosye = el("div", { className: "shj-dosye", ariaLive: "polite" });
  const bosh = () => dosye.replaceChildren(el("small", null, "DOSYE"), "Birini bosing: dosyesi ochiladi, bog'lanishlar yonadi.");
  bosh();
  const info = i => {
    dosye.classList.remove("yangi"); void dosye.offsetWidth; dosye.classList.add("yangi");
    dosye.replaceChildren(el("small", null, "DOSYE"), el("b", null, i.title), i.rol, el("br"), i.items.map(t => el("i", null, t)),
      i.tarix?.length ? el("div", { className: "shj-tl" }, i.tarix.map(([d, m]) => el("p", null, el("strong", null, d), " " + m))) : null);
  };
  const son = (n, t) => el("div", null, el("b", null, String(n)), el("span", null, t));
  const itSoni = data.orglar.reduce((a, o) => a + o.it.length + (o.itf ? 1 : 0), 0), orSoni = data.orglar.filter(o => !o.itf).length;
  screen(h1("Ittifoq shajarasi"), p("Padshax Owner → orglar → ittifoqlar"),
    el("div", { className: "shj-stat" }, [son(orSoni, "org"), son(itSoni, "ittifoq")]),
    doska(data, info), dosye,
    p("Qolgan orglar keyin ulanadi."),
    end(back(orq)));
};
})();
