// Ittifoq shajarasi (faqat Padshax Owner uchun): mafiya tergov doskasi
(() => {
const NS = "http://www.w3.org/2000/svg";
const mk = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e };
const kes = (s, n) => s.length > n ? s.slice(0, n - 1) + "…" : s;
const SERIF = "Lora,Georgia,serif", MONO = "'Courier New',Courier,monospace";
// [quyuq, o'rta, harf rangi]
const FON = [["#1d1850", "#4a3fa8", "#CECBF6"], ["#04342C", "#0F6E56", "#9FE1CB"], ["#4A1B0C", "#993C1D", "#F5C4B3"], ["#4B1528", "#993556", "#F4C0D1"],
  ["#042C53", "#185FA5", "#B5D4F4"], ["#412402", "#854F0B", "#FAC775"], ["#173404", "#3B6D11", "#C0DD97"], ["#501313", "#A32D2D", "#F7C1C1"]];

const OLD = { n: "Old Jama", rol: "PIK 1-organizator", izoh: "Kazino va Camelot reklama kapitani", photo: "img/old-owner.jpg" };
const KC1 = { tg: 8845007911, rol: "Kazino va Camelot 1-organizator" };
const FULL = [{ tg: 8421198122, joriy: true, rol: "Full organizator · Yordamchi organizator" }, { tg: 6380279876, joriy: true, rol: "Full organizator" }, { tg: 8769647744, joriy: true, rol: "Yordamchi organizator" }];
const ITT = [
  { n: "Kazino", photo: "img/kazino.jpg", yil: "2024", zona: "pik", orglar: [
    { tg: 8820654218, joriy: true, rol: "Kazino hozirgi organizator" }, OLD, KC1,
    { tg: 6380279876, rol: "Kazino 2-organizator" }, { tg: 8634466699, rol: "Kazino 3-organizator" }, { tg: 5153714924, rol: "Kazino 4-organizator" }], tarix: [
    ["03.12.2024", "Kazino ittifoqi ochildi."],
    ["12.10.2025", "Kazinoning 1-owneri Pazeek (@Pazeek) ittifoqni Padshax Owner Mehrojga sotdi. Mehroj sotib oldi va shundan beri egalik qiladi."]] },
  { n: "Camelot", photo: "img/camelot.jpg", yil: "2025", zona: "pik", orglar: [{ tg: 7582952871, joriy: true, rol: "Camelot hozirgi organizator" }, { tg: 5809547952, joriy: true, rol: "Camelot hozirgi organizator" }, OLD, KC1, { tg: 8726960590, rol: "Camelot organizator" }, { tg: 9291724037, rol: "Camelot organizator" }], tarix: [["15.11.2025", "Camelot ittifoqi ochildi."]] },
  { n: "Padshax", photo: "img/padshax.jpg", yil: "2026", zona: "padshax", orglar: [
    { tg: 1239540970, joriy: true, rol: "Padshax hozirgi organizator" }, { tg: 8334919786, joriy: true, rol: "Padshax hozirgi organizator" },
    { tg: 8997018392, rol: "Padshax 1-organizator" }, { tg: 8110374958, rol: "Padshax 1-organizator" },
    { tg: 6590670246, rol: "Padshax full reklama kapitani" }], tarix: [["12.01.2026", "Padshax ittifoqi ochildi."]] },
  { n: "Azakaban", photo: "img/azakaban.jpg", orglar: [{ tg: 1684346222, joriy: true, rol: "Azakaban Organizator" }], tarix: [] },
  { n: "Xarvard", photo: "img/xarvard.jpg", yil: "2026", orglar: [], tarix: [["13.08.2026", "Mehroj tomonidan sotib olingan."]] },
  { n: "Omon", photo: "img/omon.jpg", yil: "2026", orglar: [{ tg: 8997139393, joriy: true, rol: "Omon Organizator" }], tarix: [["08.09.2026", "Ittifoq Mehrojga sotildi, Mehroj sotib oldi."]] }];
const odamAt = o => { if (o.tg && !o.n) o.n = "ID " + o.tg; return o };
ITT.forEach(t => t.orglar.forEach(odamAt)); FULL.forEach(odamAt);
const BARCHA = [...ITT, { orglar: FULL }];
const AKS = { Kazino: "#37c3f0", Camelot: "#e0364a", Padshax: "#f0c14b", Azakaban: "#8fa6c4", Xarvard: "#a566f0", Omon: "#ff7a1f" };
const ZONA = [{ id: "pik", n: "PIK", orglar: [] }, { id: "padshax", n: "PADSHAX", orglar: [] }, { id: "almex", n: "ALMEX", orglar: [] }];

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
.shj-kut{animation:shjkut 1.1s ease-in-out infinite;color:#8a7656}.shj-av.shj-kut{background:#d9c99f;color:transparent}@keyframes shjkut{0%,100%{opacity:.35}50%{opacity:1}}@keyframes shj-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.shj-stg .shj-o,.shj-stg .shj-tl p,.shj-stg>div>i{animation:shj-st .42s cubic-bezier(.2,.9,.3,1.1) backwards;animation-delay:calc(var(--k,0)*75ms + 120ms)}@keyframes shj-st{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:none}}
.shj-pr-bg{position:fixed;inset:0;z-index:9999;background:rgba(4,8,22,.72);backdrop-filter:blur(3px);display:flex;align-items:flex-end;justify-content:center;animation:shj-pb .25s ease-out}
@keyframes shj-pb{from{opacity:0}to{opacity:1}}@keyframes shj-ps{from{transform:translateY(40px) scale(.97);opacity:0}to{transform:none;opacity:1}}
.shj-pr{width:100%;max-width:460px;max-height:88vh;overflow:auto;box-sizing:border-box;padding:18px 18px 16px;border-radius:18px 18px 0 0;background:linear-gradient(180deg,#F3EBD6,#DDD0AE);color:#2b2418;font:13px/1.55 'Courier New',Courier,monospace;border-top:5px solid var(--ac,#C0392B);box-shadow:0 -10px 30px #000a;animation:shj-ps .32s cubic-bezier(.2,.9,.3,1.1)}
.shj-pr small{display:block;font-size:11px;letter-spacing:2px;color:#9a3b30}
.shj-pr .shj-ph{display:flex;gap:14px;align-items:center;margin:8px 0 12px}
.shj-pr .shj-pf{width:84px;height:84px;border-radius:50%;object-fit:cover;border:3px solid #b88a2e;box-shadow:0 4px 12px #0005;flex:none;background:#2b2418;color:#FCE6AE;display:flex;align-items:center;justify-content:center;font:600 34px Lora,Georgia,serif}
.shj-pr h3{margin:0;font:600 21px/1.2 Lora,Georgia,serif}.shj-pr .shj-un{color:#9a3b30}.shj-pr .shj-id{color:#8a7656;font-size:11px}
.shj-pr .shj-ls{margin:6px 0 0;padding:8px 10px;border-left:3px solid var(--c,#b88a2e);background:rgba(255,255,255,.35);border-radius:0 8px 8px 0}
.shj-pr .shj-ls b{display:block;font:600 15px Lora,Georgia,serif}.shj-pr .shj-ls span{font-size:12px;color:#5a4a30}
.shj-pr .shj-hl{display:inline-block;margin-left:6px;padding:0 8px;border-radius:99px;background:#2b2418;color:#fce6ae;font-size:10px;letter-spacing:1px}
.shj-pr .shj-bt{display:flex;gap:10px;margin-top:14px}.shj-pr button{flex:1;padding:11px 8px;border-radius:12px;border:0;font:600 14px system-ui,sans-serif;cursor:pointer}
.shj-pr .shj-tgb{background:linear-gradient(135deg,#ffe9a8,#f0bd4c);color:#4a3200}.shj-pr .shj-bk{background:#2b2418;color:#EAE2CC}
.shj-o.shj-tap{cursor:pointer;border-radius:10px;padding:2px 4px;margin-left:-4px;transition:background .2s}.shj-o.shj-tap:active{background:rgba(184,138,46,.22)}.shj-o.shj-tap strong{text-decoration:underline dotted rgba(43,36,24,.4);text-underline-offset:3px}@media (prefers-reduced-motion:reduce){.shj-stg .shj-o,.shj-stg .shj-tl p,.shj-stg>div>i{animation:none}}`;
  document.head.append(st);
}

if (!document.getElementById("shj-css2")) {
  const st = document.createElement("style"); st.id = "shj-css2";
  st.textContent = `.shj-h1{margin:6px 0 2px;font:700 30px/1.15 Lora,Georgia,serif;letter-spacing:1px;text-align:center;background:linear-gradient(90deg,#f0bd4c,#fff3cf 45%,#f0bd4c);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;animation:shj-shn 5s linear infinite}
.shj-sub{margin:0 0 14px;text-align:center;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:var(--xira)}
@keyframes shj-shn{to{background-position:-200% 0}}@media (prefers-reduced-motion:reduce){.shj-h1{animation:none}}
.shj-dosye i.egasi{margin:3px 0 0;padding:2px 10px;background:linear-gradient(135deg,#ffe9a8,#f0bd4c);color:#4a3200;font:700 11px/1.6 system-ui,sans-serif;display:block;width:fit-content}
.shj-dosye .shj-t{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px}.shj-dosye .shj-t b{margin:0}.shj-dosye .shj-iz{font-size:12px;color:#5a4a2c}
body.shj #guruh,body.shj #hamma{display:none!important}
.shj-dosye .shj-o{display:flex;align-items:center;gap:8px;margin:6px 0}.shj-dosye .shj-o img{width:30px;height:30px;border-radius:50%;object-fit:cover;border:2px solid #b88a2e}
.shj-dosye .shj-av{width:30px;height:30px;border-radius:50%;border:2px solid #b88a2e;background:#2b2418;color:#FCE6AE;display:flex;align-items:center;justify-content:center;font:600 14px Lora,Georgia,serif;flex:none}.shj-dosye .shj-h{display:block;font-size:11px;letter-spacing:2px;color:#9a3b30;margin:10px 0 2px}`;
  document.head.append(st);
}

function doska(onPick) {
  const W = 380, CW = 106, CH = 122, GX = (W - 3 * CW) / 4;
  const Y_OWN = 24, Y_Z = 168, Y_I1 = 300, Y_I2 = 440, H = Y_I2 + CH + 26;
  const svg = mk("svg", { viewBox: `0 0 ${W} ${H}`, width: "100%", role: "img", "aria-label": "Ittifoq shajarasi" });
  svg.style.cssText = "display:block;border-radius:16px;box-shadow:0 14px 34px #000a";
  const D = mk("defs", {}, svg);
  const grad = (id, a, stops) => { const g = mk("linearGradient", { id, ...a }, D); stops.forEach(([o, c, op]) => mk("stop", { offset: o, "stop-color": c, "stop-opacity": op ?? 1 }, g)) };
  const rg = mk("radialGradient", { id: "bgr", cx: "50%", cy: "15%", r: "95%" }, D);
  [[0, "#34271d"], [0.55, "#1b1511"], [1, "#0b0705"]].forEach(([o, c]) => mk("stop", { offset: o, "stop-color": c }, rg));
  grad("ppr", { x1: 0, y1: 0, x2: 0, y2: 1 }, [[0, "#F6EEDA"], [1, "#DFD2B0"]]);
  grad("gld", { x1: 0, y1: 0, x2: 1, y2: 1 }, [[0, "#FCE6AE"], [0.5, "#EEBD5F"], [1, "#A9792A"]]);
  grad("spt", { x1: 0, y1: 0, x2: 0, y2: 1 }, [[0, "#fff6d8", 0.13], [1, "#fff6d8", 0]]);
  grad("own", { x1: 0, y1: 0, x2: 1, y2: 1 }, [[0, "#4a3d22"], [1, "#17120b"]]);
  const og = mk("radialGradient", { id: "og", cx: "50%", cy: "50%", r: "50%" }, D);
  [[0, "#ffd77a", 0.55], [0.6, "#f0bd4c", 0.12], [1, "#f0bd4c", 0]].forEach(([o, c, op]) => mk("stop", { offset: o, "stop-color": c, "stop-opacity": op }, og));
  grad("shn", { x1: 0, y1: 0, x2: 1, y2: 0 }, [[0, "#fff", 0], [0.5, "#fff", 0.38], [1, "#fff", 0]]);
  grad("zon", { x1: 0, y1: 0, x2: 0, y2: 1 }, [[0, "#3a2c1c"], [1, "#150f09"]]);
  const fl = mk("filter", { id: "shd", x: "-20%", y: "-20%", width: "150%", height: "160%" }, D);
  mk("feDropShadow", { dx: 2, dy: 5, stdDeviation: 3, "flood-color": "#000", "flood-opacity": 0.55 }, fl);
  const gr = mk("filter", { id: "grn", x: 0, y: 0, width: "100%", height: "100%" }, D);
  mk("feTurbulence", { type: "fractalNoise", baseFrequency: 0.85, numOctaves: 2, seed: 4 }, gr);
  mk("feColorMatrix", { values: "0 0 0 0 0.95  0 0 0 0 0.85  0 0 0 0 0.65  0 0 0 0.10 0" }, gr);
  mk("rect", { width: W, height: H, fill: "url(#bgr)" }, svg);
  mk("rect", { width: W, height: H, filter: "url(#grn)", "pointer-events": "none" }, svg);
  if (!TINCH) { let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    for (let k = 0; k < 28; k++) { const cx = 14 + rnd() * (W - 28), cy = 40 + rnd() * (H - 60), r = 0.6 + rnd() * 1.3;
      const c = mk("circle", { cx, cy, r, fill: "#ffe2a8", opacity: 0 }, svg); c.style.pointerEvents = "none";
      mk("animate", { attributeName: "cy", values: `${cy};${cy - 26 - rnd() * 30}`, dur: `${6 + rnd() * 6}s`, repeatCount: "indefinite", begin: `${rnd() * 5}s` }, c);
      mk("animate", { attributeName: "opacity", values: "0;0.7;0", dur: `${6 + rnd() * 6}s`, repeatCount: "indefinite", begin: `${rnd() * 5}s` }, c); } }
  mk("polygon", { points: `150,0 230,0 340,${Y_Z + 140} 40,${Y_Z + 140}`, fill: "url(#spt)", "pointer-events": "none" }, svg);
  mk("rect", { x: 5, y: 5, width: W - 10, height: H - 10, rx: 12, fill: "none", stroke: "#5a4330", "stroke-width": 3 }, svg);
  mk("rect", { x: 8.5, y: 8.5, width: W - 17, height: H - 17, rx: 10, fill: "none", stroke: "#2a1d12" }, svg);
  [[16, 16], [W - 16, 16], [16, H - 16], [W - 16, H - 16]].forEach(([x, y]) => { mk("circle", { cx: x, cy: y, r: 3.4, fill: "#B88A2E" }, svg); mk("circle", { cx: x - 0.9, cy: y - 0.9, r: 1.1, fill: "#FCE6AE", opacity: 0.8 }, svg) });

  const S = mk("g", {}, svg), C = mk("g", {}, svg);
  const me = (typeof TG !== "undefined" && TG?.initDataUnsafe?.user) || {};
  const meIsm = [me.first_name, me.last_name].filter(Boolean).join(" ") + (me.username ? ` (@${me.username})` : "");
  const colX = i => GX + i * (CW + GX) + CW / 2;
  const nodes = [];
  nodes.push({ id: "o", lv: "owner", x: W / 2, y: Y_OWN, w: 112, h: 108, rot: 0, info: { title: me.first_name || "Mehroj", belgi: "Padshax Owner", rol: (me.username ? "@" + me.username + " · " : "") + "Eng tepada", items: ZONA.map(z => z.n + " zonasi"), orglar: FULL } });
  ZONA.forEach((z, i) => nodes.push({ id: "z" + z.id, lv: "zona", n: z.n, x: colX(i), y: Y_Z, w: CW, h: 74, p: "o", rot: [-1.2, 0.8, -0.7][i],
    info: { title: z.n + " zonasi", rol: "Turnir zonasi", items: ITT.filter(t => t.zona === z.id).map(t => t.n), orglar: z.orglar } }));
  const ROT = [-2.2, 1.6, -1.2, 2, -1.7, 1.3];
  ITT.forEach((t, i) => nodes.push({ id: "i" + i, lv: "it", n: t.n, photo: t.photo, yil: t.yil, zona: t.zona, x: colX(i % 3), y: i < 3 ? Y_I1 : Y_I2, w: CW, h: CH, p: t.zona ? "z" + t.zona : null, rot: ROT[i], accent: AKS[t.n],
    info: { accent: AKS[t.n], title: t.n, rol: "Ittifoq" + (t.yil ? ` · ${t.yil}-yil` : ""), items: [], orglar: t.orglar, tarix: t.tarix } }));
  const by = {}; nodes.forEach(n => by[n.id] = n);
  const lvOrder = { owner: 0, zona: 1, it: 2 };

  nodes.forEach((n, i) => {
    if (!n.p) return; const q = by[n.p], x1 = q.x, y1 = q.y + q.h / 2, x2 = n.x, y2 = n.y + 3;
    const d = `M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.max(y1, y2) + 12} ${x2} ${y2}`;
    n.sh = mk("path", { d, fill: "none", stroke: "#000", "stroke-width": 2.4, opacity: 0.35, transform: "translate(1.5 3)", pathLength: 1 }, S);
    n.s = mk("path", { d, fill: "none", stroke: "#D23B32", "stroke-width": 1.8, "stroke-linecap": "round", pathLength: 1 }, S);
    n.f = mk("path", { d, fill: "none", stroke: "#FFE2A8", "stroke-width": 1.7, "stroke-linecap": "round", pathLength: 1, opacity: 0, "pointer-events": "none" }, S);
    n.f.style.cssText = "stroke-dasharray:.03 .08;transition:opacity .35s";
    if (!TINCH) n.f.animate([{ strokeDashoffset: 0 }, { strokeDashoffset: -0.11 }], { duration: 800, iterations: Infinity, easing: "linear" });
    if (!TINCH) { const pg = mk("g", { "pointer-events": "none" }, S); const bg = mk("circle", { r: 5.5, fill: "#ff8a6a", opacity: 0.22 }, pg), pt = mk("circle", { r: 2.1, fill: "#fff0d0" }, pg);
      for (const c of [bg, pt]) mk("animateMotion", { path: d, dur: `${3.4 + (i % 3) * 0.5}s`, repeatCount: "indefinite", begin: `${2.2 + i * 0.45}s` }, c); }
    if (!TINCH) for (const e of [n.sh, n.s]) { e.style.strokeDasharray = 1; e.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 900, delay: 700 + 80 * i, easing: "ease-out", fill: "backwards" }) }
  });
  const pin = (g, x, y) => { mk("circle", { cx: x + 1, cy: y + 2, r: 4.6, fill: "#000", opacity: 0.4 }, g); mk("circle", { cx: x, cy: y, r: 4.6, fill: "#B88A2E" }, g); mk("circle", { cx: x, cy: y, r: 3.6, fill: "#E9C25F" }, g); mk("circle", { cx: x - 1.1, cy: y - 1.2, r: 1.2, fill: "#fff", opacity: 0.75 }, g) };

  nodes.forEach((n, idx) => {
    const outer = mk("g", { tabindex: "0", role: "button", "aria-label": `${n.info.title}, ${n.info.rol}` }, C);
    outer.style.cssText = "cursor:pointer;transform-box:fill-box;transform-origin:center;transition:transform .25s ease,opacity .25s;outline:none";
    n.g = outer;
    const g = mk("g", { transform: `rotate(${n.rot} ${n.x} ${n.y + n.h / 2})` }, outer), x = n.x - n.w / 2, y = n.y;
    if (n.lv === "owner") { const gl = mk("ellipse", { cx: n.x, cy: y + n.h / 2, rx: 96, ry: 84, fill: "url(#og)", "pointer-events": "none" }, g);
      if (!TINCH) mk("animate", { attributeName: "opacity", values: "0.55;1;0.55", dur: "3.6s", repeatCount: "indefinite" }, gl); }
    if (!TINCH && n.lv !== "owner") mk("animateTransform", { attributeName: "transform", type: "translate", values: "0 0;0 -2.6;0 0", dur: `${4 + (idx % 3) * 0.7}s`, repeatCount: "indefinite", additive: "sum" }, g);
    if (!TINCH) { const A = n.lv === "owner" ? 0.35 : 0.9, px = n.x, py = y + 3;
      mk("animateTransform", { attributeName: "transform", type: "rotate", values: `${-A} ${px} ${py};${A} ${px} ${py};${-A} ${px} ${py}`, keyTimes: "0;0.5;1", calcMode: "spline", keySplines: ".45 0 .55 1;.45 0 .55 1", dur: `${5.2 + (idx % 4) * 0.6}s`, begin: `${(idx % 5) * 0.4}s`, repeatCount: "indefinite", additive: "sum" }, g); }
    const card = mk("g", { filter: "url(#shd)" }, g);
    if (n.lv === "owner") {
      n.paper = mk("rect", { x, y, width: n.w, height: n.h, rx: 4, fill: "url(#ppr)" }, card);
      mk("rect", { x: x + 1.5, y: y + 1.5, width: n.w - 3, height: n.h - 3, rx: 3, fill: "none", stroke: "url(#gld)", "stroke-width": 3 }, g);
      mk("rect", { x: x + 9, y: y + 12, width: n.w - 18, height: 62, fill: "url(#own)" }, g);
      const ou = me;
      if (ou.photo_url && /^https:\/\//.test(ou.photo_url)) {
        const cp = mk("clipPath", { id: "cpo" }, D); mk("rect", { x: x + 9, y: y + 12, width: n.w - 18, height: 62 }, cp);
        mk("image", { href: ou.photo_url, x: x + 9, y: y + 12, width: n.w - 18, height: 62, preserveAspectRatio: "xMidYMid slice", "clip-path": "url(#cpo)" }, g);
      } else {
        mk("circle", { cx: n.x, cy: y + 36, r: 12, fill: "#F5C451" }, g);
        mk("path", { d: `M${n.x - 27} ${y + 74} Q${n.x} ${y + 38} ${n.x + 27} ${y + 74} Z`, fill: "#F5C451" }, g);
      }
      mk("rect", { x: x + 9, y: y + 80, width: n.w - 18, height: 20, fill: "#1c1710" }, g);
      const t = mk("text", { x: n.x, y: y + 94, "text-anchor": "middle", "font-size": 12, "font-weight": 600, fill: "#FAC775", "font-family": SERIF }, g); t.textContent = "Padshax Owner";
      const cr = mk("g", { transform: `translate(${n.x} ${y - 2})` }, g);
      mk("path", { d: "M-16 0 L-16 -13 L-8 -6 L0 -17 L8 -6 L16 -13 L16 0 Z", fill: "url(#gld)", stroke: "#8a6320", "stroke-width": 1 }, cr);
      [[-16, -14], [0, -18], [16, -14]].forEach(([a, b]) => mk("circle", { cx: a, cy: b, r: 2.2, fill: "#fff3c4" }, cr));
      if (!TINCH) [[-22, -20, 0], [6, -26, 0.9], [23, -17, 1.7], [-8, -9, 2.4]].forEach(([a, b, dl]) => { const sp = mk("path", { d: `M${a} ${b - 4} L${a + 1.2} ${b - 1.2} L${a + 4} ${b} L${a + 1.2} ${b + 1.2} L${a} ${b + 4} L${a - 1.2} ${b + 1.2} L${a - 4} ${b} L${a - 1.2} ${b - 1.2} Z`, fill: "#fff7d6", opacity: 0, "pointer-events": "none" }, cr);
        mk("animate", { attributeName: "opacity", values: "0;1;0;0", keyTimes: "0;0.15;0.4;1", dur: "3.2s", begin: `${dl}s`, repeatCount: "indefinite" }, sp); });
    } else if (n.lv === "zona") {
      n.paper = mk("rect", { x, y, width: n.w, height: n.h, rx: 8, fill: "url(#zon)" }, card);
      mk("rect", { x: x + 2, y: y + 2, width: n.w - 4, height: n.h - 4, rx: 6, fill: "none", stroke: "url(#gld)", "stroke-width": 2 }, g);
      mk("rect", { x: x + 7, y: y + 7, width: n.w - 14, height: n.h - 14, rx: 4, fill: "none", stroke: "#EEBD5F", "stroke-opacity": 0.3 }, g);
      const tt = mk("text", { x: n.x, y: y + 32, "text-anchor": "middle", "font-size": 16, "font-weight": 700, fill: "#FCE6AE", "font-family": SERIF, "letter-spacing": 1 }, g); tt.textContent = n.n;
      const ln = mk("rect", { x: n.x - 22, y: y + 40, width: 44, height: 1.5, fill: "#EEBD5F", opacity: 0.7 }, g);
      const st = mk("text", { x: n.x, y: y + 57, "text-anchor": "middle", "font-size": 9.5, fill: "#C9B98E", "font-family": MONO, "letter-spacing": 0.5 }, g); st.textContent = "TURNIR ZONASI";
    } else {
      n.paper = mk("rect", { x, y, width: n.w, height: n.h, rx: 2, fill: "url(#ppr)" }, card);
      const pw = n.w - 14, ph = pw;
      mk("rect", { x: x + 7, y: y + 9, width: pw, height: ph - 14, fill: "#120d09" }, g);
      const cp = mk("clipPath", { id: "cpi" + idx }, D); mk("rect", { x: x + 7, y: y + 9, width: pw, height: ph - 14 }, cp);
      mk("image", { href: n.photo, x: x + 7, y: y + 9, width: pw, height: ph - 14, preserveAspectRatio: "xMidYMid slice", "clip-path": `url(#cpi${idx})` }, g);
      if (!TINCH) { const sh = mk("rect", { x: x + 7 - 30, y: y + 9, width: 26, height: ph - 14, fill: "url(#shn)", "clip-path": `url(#cpi${idx})`, "pointer-events": "none", transform: "skewX(-18)" }, g);
        mk("animateTransform", { attributeName: "transform", type: "translate", values: `0 0;0 0;${pw + 60} 0`, keyTimes: "0;0.62;1", dur: "6s", begin: `${idx * 0.8}s`, repeatCount: "indefinite", additive: "sum" }, sh); }
      if (n.accent) mk("rect", { x: x + 7, y: y + n.h - 4, width: pw, height: 2.5, rx: 1, fill: n.accent, opacity: 0.9 }, g);
      const t = mk("text", { x: n.x, y: y + n.h - 21, "text-anchor": "middle", "font-size": 14, "font-weight": 600, fill: "#2b2418", "font-family": SERIF }, g); t.textContent = n.n;
      const c = mk("text", { x: n.x, y: y + n.h - 7, "text-anchor": "middle", "font-size": 11, fill: "#8a7656", "font-family": MONO }, g); c.textContent = n.yil ? `${n.yil}-yil` : "ittifoq";
      mk("rect", { x: n.x - 18, y: y - 7, width: 36, height: 13, fill: "#EADFC0", opacity: 0.8, transform: `rotate(-4 ${n.x} ${y})` }, g);
    }
    if (n.lv !== "it") pin(g, n.x, y + 3);
    if (!TINCH) outer.animate([{ transform: "translateY(-34px) scale(.92)", opacity: 0 }, { transform: "none", opacity: 1 }],
      { duration: 560, delay: 130 * lvOrder[n.lv] + 40 * idx, easing: "cubic-bezier(.2,.9,.3,1.25)", fill: "backwards" });
    const pick = () => {
      try { TG?.HapticFeedback?.impactOccurred?.("light") } catch {}
      nodes.forEach(o => {
        const on = o === n || o.p === n.id || n.p === o.id || (n.p && o.id === by[n.p]?.p);
        if (o.f) o.f.setAttribute("opacity", on && o === n ? 0.95 : on && o.p === n.id ? 0.95 : on && n.p === o.id ? 0.95 : 0);
        if (o.s) { o.s.setAttribute("stroke", on ? "#FF5A4F" : "#D23B32"); o.s.setAttribute("stroke-width", on ? 2.8 : 1.8); o.s.setAttribute("opacity", on ? 1 : 0.22); o.sh.setAttribute("opacity", on ? 0.4 : 0.1) }
        o.g.style.opacity = on ? 1 : 0.5; o.g.style.transform = o === n ? "translateY(-4px) scale(1.05)" : "none"; o.g.style.filter = o === n ? `drop-shadow(0 0 9px ${o.accent || "#f0c14b"})` : "none";
        o.paper.setAttribute("stroke", o === n ? (o.accent || "#E24B4A") : "none"); o.paper.setAttribute("stroke-width", 2);
      });
      onPick(n.info);
    };
    outer.addEventListener("click", pick);
    outer.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick() } });
  });
  return svg;
}

let HOLAT = "", YANGILA = () => {}, YUK = 0;
// oxirgi yuklangan ma'lumot qurilmada saqlanadi: keyingi safar sahifa darrov to'liq ochiladi
const KESH = "shj_kesh1", TOPQO = [];
function keshOl() {
  try {
    const k = JSON.parse(localStorage.getItem(KESH) || "null"); if (!k) return;
    BARCHA.forEach(t => t.orglar.forEach(o => { const d = o.tg && k.odam?.[o.tg]; if (d?.name) { o.n = d.name; if (d.photo) o.photo = d.photo; o.user = d.user } }));
    (k.top || []).forEach(x => { const t = x.zona ? ZONA.find(z => z.id === x.key) : ITT.find(i => i.n === x.key); if (t && !t.orglar.some(o => o.n === x.org.n)) t.orglar.push(x.org) });
  } catch {}
}
function keshYoz() {
  try {
    const odam = {};
    BARCHA.forEach(t => t.orglar.forEach(o => { if (o.tg && o.n && !String(o.n).startsWith("ID ")) odam[o.tg] = { name: o.n, photo: o.photo && o.photo.length < 30000 ? o.photo : undefined, user: o.user } }));
    localStorage.setItem(KESH, JSON.stringify({ odam, top: TOPQO }));
  } catch {}
}
async function odamlarniYukla() {
  const ids = [...new Set(BARCHA.flatMap(t => t.orglar.map(o => o.tg).filter(Boolean)))];
  if (!ids.length) return;
  try {
    const r = await api("/api/shajara?ids=" + ids.join(","));
    BARCHA.forEach(t => t.orglar.forEach(o => { const d = o.tg && r.odamlar?.[o.tg]; if (d?.yashirin) HOLAT = "yashirin"; else if (r.odamlar && o.tg && !d) HOLAT = HOLAT || "bazada topilmadi"; if (d && d.name) { o.n = d.name; if (d.photo) o.photo = d.photo; o.user = d.username } }));
  } catch (e) { HOLAT = String(e?.message || e).slice(0, 80) }
}

// TOP ro'yxatidan: toifasida ittifoq nomi va "org" bor odamlarni shu ittifoqning orglariga qo'shadi
const ATAMA = { kazino: "Kazino", camelot: "Camelot", padshax: "Padshax", azakaban: "Azakaban", azkaban: "Azakaban", xarvard: "Xarvard", harvard: "Xarvard", omon: "Omon" };
async function toifadanOrglar() {
  try {
    for (let dan = 0, sahifa = 0; sahifa < 12; sahifa++) {
      const r = await api("/api/top?from=" + dan);
      const oldin = TOPQO.length;
      for (const x of r.top || []) {
        const tf = String(x.toifa || "").toLowerCase();
        if (x.padshax || !x.name || !/org/.test(tf)) continue;
        const kalit = Object.keys(ATAMA).find(k => tf.includes(k));
        const zk = /almx|almex/.test(tf) ? "almex" : /\bpik\b/.test(tf) ? "pik" : null;
        const t = kalit ? ITT.find(i => i.n === ATAMA[kalit]) : zk ? ZONA.find(z => z.id === zk) : null;
        if (!t || t.orglar.some(o => o.n === x.name)) continue;
        const org = { n: x.name, photo: x.photo || undefined, rol: String(x.toifa).replace(/\borg\b/i, "Organizator").replace(/^almx/i, "Almex") };
        t.orglar.push(org); TOPQO.push({ zona: !kalit, key: t.id || t.n, org });
      }
      if (TOPQO.length !== oldin) YANGILA();
      if (!r.yana) break; dan += (r.top || []).length;
    }
  } catch {}
}

window.galaktikaEkran = async function () {
  const orq = ortga;
  document.body.classList.add("shj");
  keshOl();
  const tozala = () => { if (location.hash !== "#/galaktika") { document.body.classList.remove("shj"); removeEventListener("hashchange", tozala) } };
  addEventListener("hashchange", tozala);
  const dosye = el("div", { className: "shj-dosye", ariaLive: "polite", hidden: true });
  // organizatorning alohida profili (saytning o'zida)
  const profil = (o, ac) => {
    const key = x => x.tg || x;
    const roles = [];
    ITT.forEach(t => t.orglar.forEach(x => { if (key(x) === key(o)) roles.push({ n: t.n, rol: x.rol, joriy: !!x.joriy, c: AKS[t.n] }) }));
    FULL.forEach(x => { if (key(x) === key(o)) roles.push({ n: "Padshax imperiyasi", rol: x.rol, joriy: !!x.joriy, c: "#f0c14b" }) });
    const yopish = () => { bg.remove(); document.removeEventListener("keydown", esc) };
    const esc = e => { if (e.key === "Escape") yopish() };
    const nom = String(o.n || "");
    const av = o.photo ? el("img", { className: "shj-pf", src: o.photo, alt: "" }) : el("span", { className: "shj-pf" }, nom.startsWith("ID ") ? "?" : nom.slice(0, 1).toUpperCase());
    const tgb = o.tg ? el("button", { className: "shj-tgb" }, "Telegramda ochish") : null;
    const bk = el("button", { className: "shj-bk" }, "Orqaga");
    const card = el("div", { className: "shj-pr" }, el("small", null, "PROFIL"),
      el("div", { className: "shj-ph" }, av, el("div", null, el("h3", null, nom), o.user ? el("div", { className: "shj-un" }, "@" + o.user) : null, o.tg && !nom.startsWith("ID ") ? el("div", { className: "shj-id" }, "ID " + o.tg) : null)),
      el("small", null, "LAVOZIMLARI"), roles.length ? roles.map(r => { const d = el("div", { className: "shj-ls" }, el("b", null, r.n, el("span", { className: "shj-hl" }, r.joriy ? "HOZIRGI" : "OLDINGI")), el("span", null, r.rol || "")); d.style.setProperty("--c", r.c || "#b88a2e"); return d })
        : el("div", { className: "shj-ls" }, el("span", null, o.rol || "")),
      o.izoh ? el("div", { className: "shj-ls" }, el("span", null, o.izoh)) : null,
      el("div", { className: "shj-bt" }, tgb, bk));
    card.style.setProperty("--ac", ac || "#C0392B");
    const bg = el("div", { className: "shj-pr-bg" }, card);
    bg.addEventListener("click", e => { if (e.target === bg) yopish() }); bk.onclick = yopish;
    if (tgb) tgb.onclick = () => { const u = o.user ? "https://t.me/" + o.user : "tg://user?id=" + o.tg;
      try { if (o.user && TG?.openTelegramLink) return TG.openTelegramLink(u); const a = document.createElement("a"); a.href = u; a.target = "_blank"; a.rel = "noopener"; document.body.append(a); a.click(); a.remove() } catch { try { location.href = u } catch {} } };
    document.addEventListener("keydown", esc); document.body.append(bg);
  };
  const info = (i, stg) => {
    dosye.classList.toggle("shj-stg", !!stg && !TINCH);
    dosye.style.borderLeftColor = i.accent || "#C0392B"; dosye.hidden = false; dosye.classList.remove("yangi"); void dosye.offsetWidth; dosye.classList.add("yangi");
    dosye.replaceChildren(...[el("small", null, "DOSYE"), i.belgi ? el("div", { className: "shj-t" }, el("b", null, i.title), egasi(i.belgi)) : el("b", null, i.title), i.rol,
      i.items.length ? el("div", null, i.items.map(t => el("i", null, t))) : null,
      i.orglar?.length ? [el("span", { className: "shj-h" }, "ORGLAR"), i.orglar.map(o => el("div", { className: "shj-o" }, (o.photo ? el("img", { src: o.photo, alt: "" }) : el("span", { className: "shj-av" + (YUK > 0 && o.tg ? " shj-kut" : "") }, YUK > 0 && o.tg ? "" : "?")), el("div", null, el("strong", { className: YUK > 0 && String(o.n).startsWith("ID ") ? "shj-kut" : "" }, YUK > 0 && String(o.n).startsWith("ID ") ? "Yuklanmoqda…" : o.n), o.user ? " @" + o.user : "", egasi(o.rol), o.izoh ? el("span", { className: "shj-iz" }, o.izoh) : null)))] : null,
      (YUK <= 0 && i.orglar?.some(o => o.tg && String(o.n).startsWith("ID ")) && HOLAT) ? el("small", null, "Server: " + HOLAT) : null,
      i.tarix?.length ? [el("span", { className: "shj-h" }, "TARIX"), el("div", { className: "shj-tl" }, i.tarix.map(([d, m]) => el("p", null, el("strong", null, d), " " + m)))] : null].flat(Infinity).filter(x => x != null));
    if (stg && !TINCH) dosye.querySelectorAll(".shj-o,.shj-tl p,div>i").forEach((e, k) => e.style.setProperty("--k", Math.min(k, 12)));
    dosye.querySelectorAll(".shj-o").forEach((r, k) => { const o = i.orglar?.[k]; if (!o) return; r.classList.add("shj-tap"); r.onclick = () => { try { TG?.HapticFeedback?.impactOccurred?.("light") } catch {} profil(o, i.accent) }; });
    try { dosye.scrollIntoView({ behavior: TINCH ? "auto" : "smooth", block: "nearest" }) } catch {}
  };
  let joriy = null; const infoK = i => { joriy = i; info(i, true) };
  screen(el("h1", { className: "shj-h1" }, "Ittifoq shajarasi"), el("p", { className: "shj-sub" }, "Padshax imperiyasi · 3 zona · 6 ittifoq"), doska(infoK), dosye, end(back(orq)));
  // sahifa darrov ochiladi; ma'lumot orqada yuklanadi va ochiq turgan dosye o'zi yangilanadi
  const tugat = () => {
    // ID bo'yicha topilmagan joy egalari o'rniga TOPdan topilgan orglar yetarli bo'lsa, ID qatorlarini olib tashlaydi (o'z joyida: dosye havolasi buzilmaydi)
    ITT.forEach(t => { const bosh = t.orglar.filter(o => o.tg && o.joriy && String(o.n).startsWith("ID ")), topilgan = t.orglar.filter(o => !o.tg); if (bosh.length && topilgan.length >= bosh.length) bosh.forEach(o => t.orglar.splice(t.orglar.indexOf(o), 1)); });
    keshYoz();
    if (joriy && location.hash === "#/galaktika" && !dosye.hidden) info(joriy);
  };
  YANGILA = tugat;
  // har manba tayyor bo'lishi bilan ekran yangilanadi (ikkalasini kutmaydi)
  YUK = 2; const bitdi = () => { YUK--; tugat() };
  odamlarniYukla().finally(bitdi); toifadanOrglar().finally(bitdi);
};
})();
