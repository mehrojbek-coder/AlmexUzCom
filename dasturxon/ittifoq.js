// Ittifoq shajarasi (faqat Padshax Owner uchun): mafiya tergov doskasi
(() => {
const NS = "http://www.w3.org/2000/svg";
const mk = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e };
// Telegramdagi kabi ko'k yulduzsimon nishon ichida qora toj (Owner uchun)
const toj = (p, cx, cy, r) => {
  const g = mk("g", { transform: `translate(${cx} ${cy}) scale(${r / 20})`, "pointer-events": "none" }, p), N = 64; let d = "";
  for (let k = 0; k < N; k++) { const a = k / N * Math.PI * 2, rr = 19 * (1 + 0.1 * Math.cos(a * 8)); d += (k ? "L" : "M") + (Math.cos(a) * rr).toFixed(2) + " " + (Math.sin(a) * rr).toFixed(2) }
  mk("path", { d: d + "Z", fill: "#1f8bff", "stroke-linejoin": "round", stroke: "#1f8bff", "stroke-width": 1.5 }, g);
  mk("path", { d: "M-9.5 6.5 L-11 -5.5 L-5 -0.5 L0 -8.5 L5 -0.5 L11 -5.5 L9.5 6.5 Z", fill: "#0a1a2e", "stroke-linejoin": "round", stroke: "#0a1a2e", "stroke-width": 2 }, g);
  return g;
};
// tarjima: odam, ittifoq va zona nomlari o'zgarmaydi, faqat atrofidagi so'zlar T() dan o'tadi (ma'lumotning o'zi o'zbekcha turadi)
const NOMLAR = ["Kazino va Camelot", "Padshax Tournament", "Kazino", "Camelot", "Padshax", "Azakaban", "Xarvard", "Omon", "PIK", "Almex"];
const rolT = s => TIL === "uz" || !s ? s : String(s).split(" · ").map(q => {
  const n = NOMLAR.find(x => q.startsWith(x + " ")); if (!n) return T(q);
  const nom = n === "Kazino va Camelot" ? T`${"Kazino"} va ${"Camelot"}` : n, qol = q.slice(n.length + 1).toLowerCase(), m = /^(\d+)-organizator$/.exec(qol);
  if (m) return T`${nom} ${m[1]}-organizator`;
  const kalit = "{0} " + qol, r = T(kalit); return r === kalit ? q : r.replace("{0}", nom);
}).join(" · ");
const nomT = n => { const m = /^(.+) zonasi$/.exec(n); return m ? T`${m[1]} zonasi` : T(n) };
const kes = (s, n) => s.length > n ? s.slice(0, n - 1) + "…" : s;
const SERIF = "Lora,Georgia,serif", MONO = "'Courier New',Courier,monospace";
// [quyuq, o'rta, harf rangi]
const FON = [["#1d1850", "#4a3fa8", "#CECBF6"], ["#04342C", "#0F6E56", "#9FE1CB"], ["#4A1B0C", "#993C1D", "#F5C4B3"], ["#4B1528", "#993556", "#F4C0D1"],
  ["#042C53", "#185FA5", "#B5D4F4"], ["#412402", "#854F0B", "#FAC775"], ["#173404", "#3B6D11", "#C0DD97"], ["#501313", "#A32D2D", "#F7C1C1"]];

const OLD = { n: "Old Jama", rol: "PIK 1-organizator", izoh: "Kazino va Camelot rek kapitani", photo: "img/old-owner.jpg" };
const KC1 = { tg: 8845007911, rol: "Kazino va Camelot 1-organizator" };
const KC2 = { tg: 6416383474, rol: "Kazino va Camelot organizator" };
const FULL = [{ tg: 7045637579, joriy: true, owner: true, rol: "Padshax Owner · barcha ittifoq va zonalar egasi" }, { tg: 6590670246, rol: "Full rek kapitan" }, { tg: 7691463090, joriy: true, rol: "Imperiya paxani" }, { tg: 8845007911, rol: "Full organizator" }, { tg: 8487817471, joriy: true, rol: "Full reyd kapitan" }, { tg: 8421198122, joriy: true, rol: "Full organizator · Yordamchi organizator" }, { tg: 6380279876, joriy: true, rol: "Full organizator" }, { tg: 8769647744, joriy: true, rol: "Yordamchi organizator" }, { tg: 8997018392, joriy: true, rol: "Full organizator · Padshax Family va ittifoqi asoschilaridan biri" }, { tg: 8110374958, joriy: true, rol: "Full organizator · Padshax Family va ittifoqi asoschilaridan biri" }];
const ITT = [
  { n: "Kazino", photo: "img/kazino.jpg", yil: "2024", zona: "pik", orglar: [
    { tg: 8820654218, joriy: true, rol: "Kazino hozirgi organizator" }, { tg: 8822132345, joriy: true, rol: "Kazino rek kapitani" }, OLD, KC1, KC2,
    { tg: 6380279876, rol: "Kazino 2-organizator" }, { tg: 8634466699, rol: "Kazino 3-organizator" }, { tg: 5153714924, rol: "Kazino 4-organizator" }], tarix: [
    ["03.12.2024", "Kazino ittifoqi ochildi."],
    ["12.10.2025", "Kazinoning 1-owneri Pazeek (@Pazeek) ittifoqni Padshax Owner Mehrojga sotdi. Mehroj sotib oldi va shundan beri egalik qiladi."]] },
  { n: "Camelot", photo: "img/camelot.jpg", yil: "2025", zona: "pik", orglar: [{ tg: 7582952871, joriy: true, rol: "Camelot hozirgi organizator" }, { tg: 5809547952, joriy: true, rol: "Camelot hozirgi organizator" }, OLD, KC1, KC2, { tg: 9293434813, rol: "Camelot rek kapitani" }, { tg: 8726960590, rol: "Camelot organizator" }, { tg: 9291724037, rol: "Camelot organizator" }], tarix: [["15.11.2025", "Camelot ittifoqi ochildi."]] },
  { n: "Padshax", photo: "img/padshax.jpg", yil: "2026", zona: "padshax", orglar: [
    { tg: 1239540970, joriy: true, rol: "Padshax hozirgi organizator" }, { tg: 8334919786, joriy: true, rol: "Padshax hozirgi organizator" },
    { tg: 8997018392, rol: "Padshax 1-organizator" }, { tg: 8110374958, rol: "Padshax 1-organizator" }], tarix: [["12.01.2026", "Padshax ittifoqi ochildi."]] },
  { n: "Azakaban", photo: "img/azakaban.jpg", orglar: [{ tg: 1684346222, joriy: true, rol: "Azakaban Organizator" }], tarix: [] },
  { n: "Xarvard", photo: "img/xarvard.jpg", yil: "2026", orglar: [{ tg: 8358583316, joriy: true, rol: "Xarvard Organizator" }, { tg: 5116902942, rol: "Xarvard 1-organizator" }], tarix: [["13.08.2026", "Mehroj tomonidan sotib olingan."]] },
  { n: "Omon", photo: "img/omon.jpg", yil: "2026", orglar: [{ tg: 8997139393, joriy: true, rol: "Omon Organizator" }], tarix: [["08.09.2026", "Ittifoq Mehrojga sotildi, Mehroj sotib oldi."]] }];
const ZONA = [{ id: "pik", n: "PIK", orglar: [{ tg: 8899443067, joriy: true, rol: "PIK zonasi organizatori" }, { tg: 9069060534, joriy: true, rol: "PIK turnir hakam kontrol" }, { tg: 8557337301, rol: "PIK turnir hakam kontrol" }] }, { id: "padshax", n: "PADSHAX", orglar: [{ tg: 8232464824, joriy: true, rol: "Padshax Tournament 1-organizator" }, { tg: 8557337301, joriy: true, rol: "Padshax turnir hakam kontrol" }] }, { id: "almex", n: "ALMEX", orglar: [{ tg: 7582952871, joriy: true, rol: "Almex zonasi organizatori" }] }];
const TART_IT = { Kazino: 1, Camelot: 2, Padshax: 3, Azakaban: 4, Xarvard: 6, Omon: 8 }, TART_Z = { pik: 5, almex: 7, padshax: 9 };  // ochilish tartibi (ittifoq va zonalar birgalikda)
const ZCOL = { pik: "#ff7a90", padshax: "#ffc247", almex: "#3fd9a8" };
// logolar: ittifoq logosi har joyda; zonalarda Padshax logosi yoki monogramma; imperiya uchun guruh logosi
const LOGOP = n => { const t = ITT.find(x => x.n === n); if (t) return t.photo; if (n === "PADSHAX zonasi") return ITT.find(x => x.n === "Padshax").photo; if (n === "Padshax imperiyasi" || n === "Imperiya") return "img/mansab.jpg"; return ""; };
const logoEl = (n, big) => {
  const p = LOGOP(n), m = /^(PIK|ALMEX)/.exec(n);
  if (p) return el("img", { className: "shj-lg" + (big ? " shj-lgb" : ""), src: p, alt: "", loading: "lazy" });
  if (m) { const k = m[1].toLowerCase(), sp = el("span", { className: "shj-lg shj-lm" + (big ? " shj-lgb" : "") }, m[1] === "PIK" ? "PIK" : "A"); sp.style.setProperty("--c", ZCOL[k]); return sp }
  return null;
};
const odamAt = o => { if (o.tg && !o.n) o.n = "ID " + o.tg; return o };
ITT.forEach(t => t.orglar.forEach(odamAt)); ZONA.forEach(z => z.orglar.forEach(odamAt)); FULL.forEach(odamAt);
const BARCHA = [...ITT, ...ZONA, { orglar: FULL }];
const AKS = { Kazino: "#38bdf8", Camelot: "#ff5f7a", Padshax: "#ffc247", Azakaban: "#7c9cff", Xarvard: "#b66dff", Omon: "#ff8a3d" };

if (!document.getElementById("shj-css6")) {
  const st = document.createElement("style"); st.id = "shj-css6";
  st.textContent = `body.shj{--tun:#0e0f11;--xira:#8d8f94;--sut:#ece6d6;--chiroq:#c4a468;--chiziq:#c4a46833;background:radial-gradient(120% 40% at 50% -8%,rgba(196,164,104,.08),transparent 70%),#0e0f11}
body.shj #guruh,body.shj #hamma{display:none!important}
.shj-pn[hidden],.shj-dosye[hidden]{display:none!important}
.shj-hd,.shj-pn{max-width:760px;margin-left:auto;margin-right:auto}
.shj-hd{padding:6px 2px 2px}
.shj-h1{margin:6px 0 4px;text-align:left;font:600 32px/1.12 Lora,Georgia,serif;letter-spacing:.2px;color:#ece6d6;overflow-wrap:anywhere}
.shj-hr{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:2px 0 14px;flex-wrap:wrap}
.shj-sub{margin:0;flex:1;min-width:0;text-align:left;color:#8d8f94;font:13px system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;letter-spacing:.3px}
body.shj .shj-hb{flex:none;width:auto;margin:0;padding:8px 14px;min-height:0;border-radius:99px;border:1px solid rgba(196,164,104,.5);background:rgba(196,164,104,.06);color:#c4a468;font:600 12.5px system-ui,sans-serif;box-shadow:none;white-space:nowrap}
.shj-hint{margin:10px 0 12px;text-align:center;color:#8d8f94;font-size:12px}
.shj-pn{animation:shj-fade .28s ease-out}
@keyframes shj-fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.shj-pn svg path{transition:stroke-width .3s ease,opacity .3s ease}
.shj-tabs{position:fixed;left:0;right:0;bottom:0;z-index:3000;display:flex;justify-content:space-around;padding:8px 10px calc(10px + env(safe-area-inset-bottom) + var(--tg-safe-area-inset-bottom,0px));background:#111215;border-top:1px solid #26282c}
body.shj .shj-tb{flex:1;max-width:150px;width:auto;margin:0;padding:6px 4px;min-height:0;background:none;box-shadow:none;border:0;border-radius:12px;color:#7d7f84;display:flex;flex-direction:column;align-items:center;gap:2px;font:600 12.5px system-ui,sans-serif;transition:background .2s,color .2s}
.shj-tb i{font-style:normal;font-size:20px;line-height:1}
body.shj .shj-tb.on{color:#ffc247;background:linear-gradient(180deg,rgba(255,194,71,.18),rgba(255,138,61,.08))}
.shj-tb i img.shj-ti-img{width:24px;height:24px;max-width:none;border-radius:50%;object-fit:cover;display:block}
.shj-tb.on .shj-ti-img{box-shadow:0 0 0 1.5px #c4a468}
body.shj main{padding-bottom:calc(150px + env(safe-area-inset-bottom) + var(--tg-safe-area-inset-bottom,0px));padding-left:8px;padding-right:8px;max-width:470px;padding-top:calc(var(--tepa) + 14px)}
body.shj.and .shj-tabs{padding-bottom:max(34px,calc(10px + env(safe-area-inset-bottom) + var(--tg-safe-area-inset-bottom,0px)))}
body.shj.and main{padding-bottom:190px}
.shj-hd{padding-left:8px;padding-right:8px}
.shj-dosye,.shj-pr{font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#ece6d6;text-align:left;overflow-wrap:anywhere}
.shj-dosye{margin-top:12px;padding:16px;border-radius:18px;background:#17181b;border:1px solid #2a2c31;border-left:3px solid #c4a468;font-size:14px;line-height:1.55;box-shadow:0 10px 28px rgba(0,0,0,.4);min-width:0;position:relative}
.shj-dosye.yangi{animation:shj-open .38s cubic-bezier(.2,.8,.2,1)}
@keyframes shj-open{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:none}}
.shj-dosye small,.shj-pr small,.shj-dosye .shj-h{display:block;color:#c4a468;letter-spacing:2px;font-size:11px;font-weight:600;text-transform:uppercase}
.shj-dosye .shj-h{margin-top:14px;padding-top:10px;border-top:1px solid #2a2c31}
.shj-dosye b{display:block;font:600 22px/1.25 Lora,Georgia,serif;color:#fff;margin:2px 0 6px}
.shj-dosye .shj-t{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px}.shj-dosye .shj-t b{margin:0}
.shj-dosye i{font-style:normal;display:inline-block;margin:4px 6px 0 0;padding:3px 10px;border-radius:99px;border:1px solid rgba(196,164,104,.4);background:rgba(196,164,104,.07);color:#ece6d6;font-size:12px}
.shj-dosye i.egasi{display:block;width:fit-content;margin:3px 0 0;border:0;background:#c4a468;color:#17140c;font-weight:700;font-size:11px}
.shj-dosye .shj-o{display:flex;align-items:center;gap:10px;margin:6px -6px;padding:6px;border-radius:12px;min-width:0;transition:background .2s}
.shj-dosye .shj-o>div{min-width:0;color:#a3a5aa;font-size:13px}.shj-dosye .shj-o strong{color:#fff;font-weight:600}
.shj-dosye .shj-o img,.shj-dosye .shj-av{width:38px;height:38px;border-radius:50%;object-fit:cover;flex:none;border:1.5px solid #c4a468;background:#111215;color:#c4a468;display:flex;align-items:center;justify-content:center;font:700 15px system-ui,sans-serif}
.shj-iz{display:block;font-size:12px;color:#8d8f94}
.shj-o.shj-tap{cursor:pointer}.shj-o.shj-tap:active{background:rgba(196,164,104,.12)}
.shj-o.shj-tap strong{text-decoration:underline dotted rgba(196,164,104,.6);text-underline-offset:3px}
.shj-tl{margin-top:8px}.shj-tl p{margin:6px 0;text-align:left;color:#ece6d6;font-size:13px}.shj-tl strong{color:#c4a468}
.shj-kut{animation:shjkut 1.1s ease-in-out infinite;color:#6f7176}.shj-av.shj-kut{background:#1d1f23;color:transparent}
@keyframes shjkut{0%,100%{opacity:.35}50%{opacity:1}}
.shj-stg .shj-o,.shj-stg .shj-tl p,.shj-stg>div>i{animation:shj-st .42s cubic-bezier(.2,.9,.3,1.1) backwards;animation-delay:calc(var(--k,0)*60ms + 100ms)}
@keyframes shj-st{from{opacity:0;transform:translateX(-12px)}to{opacity:1;transform:none}}
.shj-pr-bg{position:fixed;inset:0;z-index:9999;background:rgba(5,6,7,.78);display:flex;align-items:flex-end;justify-content:center;animation:shj-pb .25s ease-out}
@keyframes shj-pb{from{opacity:0}to{opacity:1}}@keyframes shj-ps{from{transform:translateY(40px) scale(.98);opacity:0}to{transform:none;opacity:1}}
.shj-pr{width:100%;max-width:460px;max-height:88vh;overflow:auto;box-sizing:border-box;padding:18px 18px 16px;border-radius:22px 22px 0 0;background:#17181b;border:1px solid #2a2c31;border-top:2px solid var(--ac,#c4a468);box-shadow:0 -10px 30px rgba(0,0,0,.6);font-size:14px;line-height:1.5;animation:shj-ps .32s cubic-bezier(.2,.9,.3,1.05)}
.shj-pr .shj-ph{display:flex;gap:14px;align-items:center;margin:8px 0 12px;min-width:0}.shj-pr .shj-ph>div{min-width:0}
.shj-pr .shj-pf{width:84px;height:84px;border-radius:50%;object-fit:cover;border:2px solid #c4a468;flex:none;background:#111215;color:#c4a468;display:flex;align-items:center;justify-content:center;font:600 34px Lora,Georgia,serif}
.shj-pr h3{margin:0;font:600 22px/1.2 Lora,Georgia,serif;color:#fff}.shj-pr .shj-un{color:#c4a468}.shj-pr .shj-id{color:#7d7f84;font-size:12px}
.shj-pr .shj-ls{margin:6px 0 0;padding:8px 10px;border-left:3px solid var(--c,#c4a468);background:rgba(255,255,255,.03);border-radius:0 10px 10px 0}
.shj-pr .shj-ls b{display:block;font-weight:600;font-size:15px;color:#fff}.shj-pr .shj-ls span{font-size:13px;color:#a3a5aa}
.shj-pr .shj-hl{display:inline-block;margin-left:6px;padding:0 8px;border-radius:99px;border:1px solid var(--c,#c4a468);color:var(--c,#c4a468);font-size:10px;letter-spacing:1px;font-weight:600}
.shj-pr .shj-bt{display:flex;gap:10px;margin-top:14px}
.shj-pr .shj-bt button{flex:1;width:auto;margin:0;padding:11px 8px;min-height:0;border-radius:12px;font:600 14px system-ui,sans-serif;cursor:pointer;box-shadow:none}
.shj-pr .shj-tgb{background:#c4a468;color:#17140c;border:0}.shj-pr .shj-bk{background:transparent;color:#ece6d6;border:1px solid #3a3c42}
.shj-gm{margin:4px 0 6px;text-align:left;color:#8d8f94;font-size:12px}
.shj-gl{max-height:340px;overflow:auto;border-radius:12px;border:1px solid #2a2c31;scrollbar-width:thin;scrollbar-color:#c4a46844 transparent}
.shj-gq{width:100%;box-sizing:border-box;margin:2px 0 8px;padding:10px 12px;border-radius:12px;border:1px solid #2a2c31;background:#111215;color:#fff;font:14px system-ui,sans-serif;outline:none}
.shj-gq:focus{border-color:#c4a468}
.shj-gr{display:flex;gap:8px;align-items:center;padding:8px 10px;border-bottom:1px solid #222428;content-visibility:auto;contain-intrinsic-size:auto 52px}.shj-gr:last-child{border-bottom:0}
.shj-gl-i{width:34px;height:34px;border-radius:9px;object-fit:cover;flex:none;box-shadow:0 0 0 1px #2c2e33}.shj-gr>div{min-width:0}.shj-gr.tap{cursor:pointer}.shj-gr.tap:active{background:rgba(196,164,104,.1)}
.shj-dosye .shj-gr b{font:600 13px/1.3 system-ui,sans-serif;margin:0;color:#fff}
.shj-dosye .shj-gr small{display:block;margin:1px 0 0;letter-spacing:0;font-size:11px;font-weight:400;color:#8d8f94;text-transform:none}
.shj-gn{margin-left:auto;flex:none;font:700 12px system-ui,sans-serif;color:#c4a468;white-space:nowrap}
body.shj .shj-more{display:block;width:100%;margin:6px 0;padding:9px;min-height:0;border-radius:10px;border:1px solid #2a2c31;background:#1d1f23;color:#c4a468;font:600 13px system-ui,sans-serif;box-shadow:none}
.shj-mh{display:flex;align-items:center;gap:12px;margin:2px 0 12px;text-align:left;min-width:0}.shj-mh>div{min-width:0}
.shj-mh img{width:56px;height:56px;border-radius:50%;object-fit:cover;border:1.5px solid #c4a468;flex:none}
.shj-mh b{display:block;font:600 21px Lora,Georgia,serif;color:#ece6d6}.shj-mh small{color:#8d8f94;font-size:12px}
body.shj .shj-lr{display:flex;align-items:center;gap:12px;width:100%;margin:0 0 10px;padding:12px;min-height:0;text-align:left;border-radius:16px;border:1px solid #26282c;border-left:3px solid var(--c,#c4a468);background:#17181b;color:#ece6d6;box-shadow:none;content-visibility:auto;contain-intrinsic-size:auto 82px}
.shj-lr>div{min-width:0;flex:1}
.shj-lr img,.shj-lr .shj-av{width:54px;height:54px;border-radius:50%;object-fit:cover;flex:none}
.shj-lr .shj-av{display:flex;align-items:center;justify-content:center;border:1.5px solid var(--c,#c4a468);color:var(--c,#c4a468);font:700 20px system-ui,sans-serif}
.shj-lr b{display:block;font:600 16px system-ui,sans-serif;overflow-wrap:anywhere}.shj-lr small{display:block;color:#8d8f94;font-size:12px;margin-top:2px;overflow-wrap:anywhere}
.shj-lr .shj-ch{margin-left:auto;color:#c4a468;font-size:22px;flex:none}.shj-sc{display:block;margin-top:3px;color:#c4a468;font-size:12px}
.shj-tx{margin-top:6px}.shj-ti{display:flex;gap:12px;padding:12px 4px 14px;border-bottom:1px solid #222428;text-align:left}.shj-ti>div{min-width:0}
body.shj{touch-action:manipulation;-webkit-text-size-adjust:100%;text-size-adjust:100%}body.shj .shj-pn,body.shj .shj-hd{width:100%;max-width:454px;margin-left:auto;margin-right:auto}body.shj *{-webkit-tap-highlight-color:transparent}
.shj-lg{width:20px;height:20px;border-radius:6px;object-fit:cover;vertical-align:-5px;margin-right:6px;flex:none}.shj-lgb{width:44px;height:44px;border-radius:12px;margin:0;box-shadow:0 0 0 1px #2c2e33}.shj-lm{display:inline-flex;align-items:center;justify-content:center;font:800 8px system-ui,sans-serif;background:#1d2024;color:var(--c,#c4a468);box-shadow:inset 0 0 0 1px var(--c,#c4a468)}.shj-lgb.shj-lm{font-size:12px}.shj-tw{position:relative;flex:none;width:44px;height:44px;display:block}.shj-tw i{position:absolute;right:-5px;bottom:-5px;min-width:20px;height:20px;padding:0 4px;border-radius:10px;background:#0e0f11;border:1.5px solid var(--c,#c4a468);color:var(--c,#c4a468);font:700 10px/17px system-ui,sans-serif;font-style:normal;text-align:center;box-sizing:border-box}.shj-lgs{display:flex;gap:4px;margin-top:3px}.shj-lgs .shj-lg{margin:0;width:18px;height:18px;border-radius:5px}
.shj-tn{flex:none;width:34px;height:34px;border-radius:50%;border:1.5px solid var(--c,#c4a468);color:var(--c,#c4a468);display:flex;align-items:center;justify-content:center;font:700 12px system-ui,sans-serif}
.shj-ti b{display:block;font:600 16px system-ui,sans-serif;color:#ece6d6}.shj-ti small{display:block;color:#8d8f94;font-size:12px;margin-bottom:4px}
.shj-ti p{margin:5px 0 0;text-align:left;color:#c9c3b2;font-size:13px;overflow-wrap:anywhere}.shj-ti strong{color:var(--c,#c4a468)}
.shj-soc{margin-top:14px;text-align:left}.shj-lkr{margin:8px 0}
body.shj .shj-lk{width:auto;margin:0;padding:8px 16px;min-height:0;border-radius:99px;border:1px solid rgba(196,164,104,.5);background:rgba(196,164,104,.06);color:#c4a468;font:700 14px system-ui,sans-serif;box-shadow:none;transition:background .2s,transform .15s}
body.shj .shj-lk.on{background:rgba(196,164,104,.2)}body.shj .shj-lk:active{transform:scale(.95)}
.shj-ta{width:100%;box-sizing:border-box;margin:0 0 8px;padding:10px 12px;border-radius:12px;border:1px solid #2a2c31;background:#111215;color:#ece6d6;font:14px system-ui,sans-serif;resize:none}
body.shj .shj-yb{width:auto;margin:0 0 10px;padding:9px 18px;min-height:0;border-radius:99px;border:0;background:#c4a468;color:#17140c;font:700 13.5px system-ui,sans-serif;box-shadow:none}body.shj .shj-yb:disabled{opacity:.5}
.shj-cl{max-height:210px;overflow:auto}.shj-ci{display:flex;gap:10px;padding:9px 22px 9px 0;border-top:1px solid #222428;position:relative;content-visibility:auto;contain-intrinsic-size:auto 56px}.shj-ci>div{min-width:0}
.shj-ci img,.shj-ca{width:34px;height:34px;border-radius:50%;object-fit:cover;flex:none;display:flex;align-items:center;justify-content:center;background:#1d1f23;color:#c4a468;font:700 14px system-ui,sans-serif}
.shj-ci b{display:inline;font:600 13px system-ui,sans-serif;color:#ece6d6;margin:0}.shj-ci b small{display:inline;color:#7d7f84;font-weight:400;margin:0}
.shj-ci p{margin:2px 0 0;text-align:left;color:#c9c3b2;font-size:13px;overflow-wrap:anywhere}
body.shj .shj-cx{position:absolute;right:0;top:6px;width:auto;margin:0;padding:2px 6px;min-height:0;background:none;border:0;box-shadow:none;color:#7d7f84;font-size:13px}
@media (prefers-reduced-motion:reduce){.shj-pn,.shj-dosye.yangi,.shj-pr,.shj-pr-bg,.shj-stg .shj-o,.shj-stg .shj-tl p,.shj-stg>div>i,.shj-kut{animation:none!important}.shj-pn svg path{transition:none}}
`;
  document.head.append(st);
}

function doska(onPick) {
  const W = 380, CW = 106, CH = 122, GX = (W - 3 * CW) / 4;
  const OR = 34, Y_OWN = 30, Y_Z = 152, ZH = 58, Y_I1 = 254, Y_I2 = 390, Y_R = Y_I2 + CH + 8, GH = 96, H = Y_R + 38 + 2 * GH + 14;
  const GOLD = "#c4a468", CREAM = "#ece6d6", PANEL = "#17181b", LINE = "#2c2e33", INK = "#0e0f11", MUTED = "#8d8f94";
  const SANS = "system-ui,-apple-system,'Segoe UI',Roboto,sans-serif", SERIF = "Lora,Georgia,serif";
  const ZC = { pik: "#ff7a90", padshax: "#ffc247", almex: "#3fd9a8" };
  const svg = mk("svg", { viewBox: `0 0 ${W} ${H}`, width: "100%", role: "img", "aria-label": T("Ittifoq shajarasi") });
  svg.style.cssText = "display:block;border-radius:22px;border:1px solid #2a2c31";
  const D = mk("defs", {}, svg);
  const rad = (id, a, stops) => { const g = mk("radialGradient", { id, ...a }, D); stops.forEach(([o, c, op]) => mk("stop", { offset: o, "stop-color": c, "stop-opacity": op ?? 1 }, g)) };
  const lin = (id, a, stops) => { const g = mk("linearGradient", { id, ...a }, D); stops.forEach(([o, c, op]) => mk("stop", { offset: o, "stop-color": c, "stop-opacity": op ?? 1 }, g)) };
  lin("bgv", { x1: 0, y1: 0, x2: 0, y2: 1 }, [[0, "#15161a"], [1, "#0e0f11"]]);
  rad("halo", { cx: "50%", cy: "50%", r: "50%" }, [[0, GOLD, 0.28], [1, GOLD, 0]]);
  rad("glw", { cx: "50%", cy: "0%", r: "80%" }, [[0, "#3a342a", 0.35], [1, "#3a342a", 0]]);
  mk("rect", { width: W, height: H, fill: "url(#bgv)" }, svg);
  mk("rect", { width: W, height: H, fill: "url(#glw)" }, svg);
  // tinch to'lqinsimon chiziqlar (fon bezagi)
  [0.34, 0.52, 0.7].forEach((k, i) => mk("path", { d: `M0 ${H * k} Q${W * 0.3} ${H * k - 18} ${W * 0.55} ${H * k} T${W} ${H * k - 6}`, fill: "none", stroke: "#202226", "stroke-width": 1 }, svg));
  if (false) { let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    for (let k = 0; k < 14; k++) { const cx = 14 + rnd() * (W - 28), cy = 20 + rnd() * (H - 40), r = 0.6 + rnd() * 0.9;
      const c = mk("circle", { cx, cy, r, fill: GOLD, opacity: 0 }, svg); c.style.pointerEvents = "none";
      mk("animate", { attributeName: "cy", values: `${cy};${cy - 22 - rnd() * 22}`, dur: `${8 + rnd() * 6}s`, repeatCount: "indefinite", begin: `${rnd() * 6}s` }, c);
      mk("animate", { attributeName: "opacity", values: "0;0.5;0", dur: `${8 + rnd() * 6}s`, repeatCount: "indefinite", begin: `${rnd() * 6}s` }, c); } }

  const S = mk("g", {}, svg), C = mk("g", {}, svg);
  const me = (typeof TG !== "undefined" && TG?.initDataUnsafe?.user?.id === 7045637579 && TG.initDataUnsafe.user) || {};
  const colX = i => GX + i * (CW + GX) + CW / 2;
  const nodes = [];
  nodes.push({ id: "o", lv: "owner", x: W / 2, y: Y_OWN, w: OR * 2, h: OR * 2, accent: GOLD, info: { accent: GOLD, title: me.first_name || "Mehroj", belgi: "Padshax Owner", rol: (me.username ? "@" + me.username + " · " : "") + T("Eng tepada"), items: ZONA.map(z => nomT(z.n + " zonasi")), orglar: FULL } });
  ZONA.forEach((z, i) => nodes.push({ id: "z" + z.id, lv: "zona", n: z.n, x: colX(i), y: Y_Z, w: CW, h: ZH, p: "o", accent: ZC[z.id], tart: TART_Z[z.id],
    info: { accent: ZC[z.id], title: z.n + " zonasi", rol: (z.id === "padshax" ? T("Yagona family zona: hamma ittifoqni birlashtirib turadi") : T("Turnir zonasi")) + " · " + T`${TART_Z[z.id]}-bo'lib ochilgan`, items: z.id === "padshax" ? ITT.map(t => t.n) : ITT.filter(t => t.zona === z.id).map(t => t.n), orglar: z.orglar } }));
  ITT.forEach((t, i) => nodes.push({ id: "i" + i, lv: "it", n: t.n, photo: t.photo, yil: t.yil, zona: t.zona, x: colX(i % 3), y: i < 3 ? Y_I1 : Y_I2, w: CW, h: CH, p: t.zona ? "z" + t.zona : null, accent: AKS[t.n], tart: TART_IT[t.n],
    info: { accent: AKS[t.n], title: t.n, rol: (t.n === "Padshax" ? T("Ham ittifoq, ham yagona family zona") : T("Ittifoq")) + (t.yil ? " · " + T`${t.yil}-yil` : "") + " · " + T`${TART_IT[t.n]}-bo'lib ochilgan`, items: [], orglar: t.orglar, tarix: t.tarix, guruhBot: (TG?.initDataUnsafe?.user?.id === 7045637579) ? t.n.toLowerCase() : undefined } }));
  const by = {}; nodes.forEach(n => by[n.id] = n);
  const lvOrder = { owner: 0, zona: 1, it: 2 };

  nodes.forEach((n, i) => {
    if (!n.p) return; const q = by[n.p], x1 = q.x, y1 = q.y + q.h / 2, x2 = n.x, y2 = n.y + 1, col = n.lv === "zona" ? n.accent : (by[n.p].accent || GOLD);
    n.col = col;
    const d = `M${x1} ${y1} C${x1} ${(y1 + y2) / 2 + 10} ${x2} ${(y1 + y2) / 2 - 10} ${x2} ${y2}`;
    n.sh = mk("path", { d, fill: "none", stroke: col, "stroke-width": 4, opacity: 0.06, "stroke-linecap": "round", pathLength: 1 }, S);
    n.s = mk("path", { d, fill: "none", stroke: col, "stroke-width": 1.1, opacity: 0.55, "stroke-linecap": "round", pathLength: 1 }, S);
    n.f = mk("path", { d, fill: "none", stroke: "#f3e6c4", "stroke-width": 1.6, "stroke-linecap": "round", pathLength: 1, opacity: 0, "pointer-events": "none" }, S);
    n.f.style.cssText = "stroke-dasharray:.03 .08;transition:opacity .35s";
    if (false) n.f.animate([{ strokeDashoffset: 0 }, { strokeDashoffset: -0.11 }], { duration: 900, iterations: Infinity, easing: "linear" });
    if (false) { const pg = mk("g", { "pointer-events": "none" }, S); const bg = mk("circle", { r: 4.5, fill: col, opacity: 0.16 }, pg), pt2 = mk("circle", { r: 1.7, fill: CREAM }, pg);
      for (const c of [bg, pt2]) mk("animateMotion", { path: d, dur: `${4 + (i % 3) * 0.6}s`, repeatCount: "indefinite", begin: `${1.8 + i * 0.5}s` }, c); }
    if (!TINCH) for (const e of [n.sh, n.s]) { e.style.strokeDasharray = 1; e.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 900, delay: 600 + 80 * i, easing: "ease-out", fill: "backwards" }) }
  });
  const pin = (g, x, y, col) => { mk("circle", { cx: x, cy: y, r: 3.6, fill: INK, stroke: col, "stroke-width": 1.2 }, g); mk("circle", { cx: x, cy: y, r: 1.3, fill: col }, g) };
  const chip = (g, n, cx, cy) => { mk("rect", { x: cx, y: cy, width: 21, height: 14, rx: 7, fill: INK, "fill-opacity": 0.8, stroke: n.accent, "stroke-opacity": 0.55 }, g);
    const tn = mk("text", { x: cx + 10.5, y: cy + 10, "text-anchor": "middle", "font-size": 8.5, "font-weight": 700, fill: n.accent, "font-family": SANS }, g); tn.textContent = "#" + n.tart };

  nodes.forEach((n, idx) => {
    const outer = mk("g", { tabindex: "0", role: "button", "aria-label": `${nomT(n.info.title)}, ${n.info.rol}` }, C);
    outer.style.cssText = "cursor:pointer;transform-box:fill-box;transform-origin:center;transition:transform .25s ease,opacity .25s;outline:none";
    n.g = outer;
    const g = mk("g", {}, outer), x = n.x - n.w / 2, y = n.y;
    if (n.lv === "owner") {
      const hl = mk("circle", { cx: n.x, cy: y + OR, r: OR + 26, fill: "url(#halo)", "pointer-events": "none" }, g);
      if (!TINCH) mk("animate", { attributeName: "opacity", values: "0.55;1;0.55", dur: "4.2s", repeatCount: "indefinite" }, hl);
      mk("circle", { cx: n.x, cy: y + OR, r: OR + 5, fill: "none", stroke: GOLD, "stroke-opacity": 0.28 }, g);
      n.paper = mk("circle", { cx: n.x, cy: y + OR, r: OR, fill: PANEL, stroke: GOLD, "stroke-width": 2 }, g); n.sk = GOLD; n.sw = 2;
      const ou = me, cp = mk("clipPath", { id: "cpo" }, D); mk("circle", { cx: n.x, cy: y + OR, r: OR - 3 }, cp);
      if (ou.photo_url && /^https:\/\//.test(ou.photo_url)) mk("image", { href: ou.photo_url, x: n.x - OR, y, width: OR * 2, height: OR * 2, preserveAspectRatio: "xMidYMid slice", "clip-path": "url(#cpo)" }, g);
      else { mk("circle", { cx: n.x, cy: y + OR - 8, r: 11, fill: GOLD, opacity: 0.8 }, g); mk("path", { d: `M${n.x - 24} ${y + OR + 26} Q${n.x} ${y + OR - 6} ${n.x + 24} ${y + OR + 26} Z`, fill: GOLD, opacity: 0.8, "clip-path": "url(#cpo)" }, g); }
      toj(g, n.x, y - 5, 12);
      const t = mk("text", { x: n.x, y: y + OR * 2 + 17, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: CREAM, "font-family": SANS }, g); t.textContent = "Padshax Owner";
    } else if (n.lv === "zona") {
      n.paper = mk("rect", { x, y, width: n.w, height: n.h, rx: 13, fill: PANEL, stroke: n.accent, "stroke-opacity": 0.5, "stroke-width": 1.2 }, g); n.sk = n.accent; n.sw = 1.2; n.paper.setAttribute("stroke-opacity", 0.5);
      const tt = mk("text", { x: n.x, y: y + 27, "text-anchor": "middle", "font-size": 14.5, "font-weight": 800, fill: n.accent, "font-family": SANS, "letter-spacing": 1.4 }, g); tt.textContent = n.n;
      const st = mk("text", { x: n.x, y: y + 45, "text-anchor": "middle", "font-size": 10.5, fill: MUTED, "font-family": SANS }, g); st.textContent = n.id === "zpadshax" ? T("Family zonasi") : T("Turnir zonasi");
      if (n.tart) chip(g, n, x + n.w - 25, y + 5);
    } else {
      n.paper = mk("rect", { x, y, width: n.w, height: n.h, rx: 15, fill: PANEL, stroke: n.accent, "stroke-opacity": 0.55, "stroke-width": 1.4 }, g); n.sk = n.accent; n.sw = 1.4;
      const ls = 74, lx = n.x - ls / 2, ly = y + 12;
      mk("rect", { x: lx, y: ly, width: ls, height: ls, rx: 15, fill: "#101614" }, g);
      const cp = mk("clipPath", { id: "cpi" + idx }, D); mk("rect", { x: lx, y: ly, width: ls, height: ls, rx: 15 }, cp);
      mk("image", { href: n.photo, x: lx, y: ly, width: ls, height: ls, preserveAspectRatio: "xMidYMid slice", "clip-path": `url(#cpi${idx})` }, g);
      mk("rect", { x: lx, y: ly, width: ls, height: ls, rx: 15, fill: "none", stroke: n.accent, "stroke-opacity": 0.4 }, g);
      const t = mk("text", { x: n.x, y: y + n.h - 24, "text-anchor": "middle", "font-size": 14, "font-weight": 700, fill: CREAM, "font-family": SANS }, g); t.textContent = n.n;
      const c = mk("text", { x: n.x, y: y + n.h - 9, "text-anchor": "middle", "font-size": 10.5, fill: MUTED, "font-family": SANS }, g); c.textContent = n.yil ? T`${n.yil}-yil` : T("ittifoq");
      if (n.tart) chip(g, n, x + 7, y + 7);
    }
    if (n.p) pin(g, n.x, y + 1, n.col || GOLD);
    if (!TINCH) outer.animate([{ transform: "translateY(-22px) scale(.95)", opacity: 0 }, { transform: "none", opacity: 1 }],
      { duration: 520, delay: 110 * lvOrder[n.lv] + 35 * idx, easing: "cubic-bezier(.2,.9,.3,1.15)", fill: "backwards" });
    const pick = n.pick = () => {
      try { TG?.HapticFeedback?.impactOccurred?.("light") } catch {}
      nodes.forEach(o => {
        const on = o === n || o.p === n.id || n.p === o.id || (n.p && o.id === by[n.p]?.p);
        if (o.f) o.f.setAttribute("opacity", on && o === n ? 0.95 : on && o.p === n.id ? 0.95 : on && n.p === o.id ? 0.95 : 0);
        if (o.s) { o.s.setAttribute("stroke-width", on ? 2 : 1.1); o.s.setAttribute("opacity", on ? 1 : 0.18); o.sh.setAttribute("opacity", on ? 0.16 : 0.03) }
        o.g.style.opacity = on ? 1 : 0.45; o.g.style.transform = o === n ? "translateY(-3px) scale(1.04)" : "none"; 
        o.paper.setAttribute("stroke", o === n ? (o.accent || GOLD) : o.sk); o.paper.setAttribute("stroke-width", o === n ? 2 : o.sw); o.paper.setAttribute("stroke-opacity", o === n ? 1 : (o.lv === "owner" ? 1 : 0.55));
      });
      onPick(n.info);
    };
    outer.addEventListener("click", pick);
    outer.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick() } });
  });
  // ILDIZ: har ittifoq ostida faqat hozirgi organizatorlar (ma'lumot kelgach qayta chiziladi)
  const RG = mk("g", {}, svg);
  svg.ildiz = () => {
    RG.replaceChildren();
    const x0 = W / 2, y0 = Y_I2 + CH, yT = Y_R + 14;
    const lbl = mk("text", { x: x0, y: Y_R + 8, "text-anchor": "middle", "font-size": 12, "letter-spacing": 2, fill: GOLD, "font-family": SANS, "font-weight": 700 }, RG); lbl.textContent = T("ORGANIZATORLAR");
    ITT.forEach((t, i) => {
      const cx = colX(i % 3), gy = Y_R + 38 + (i < 3 ? 0 : GH), col = AKS[t.n] || GOLD, n = by["i" + i];
      const d = i < 3 ? `M${x0} ${y0} C${x0} ${y0 + 16} ${cx} ${yT} ${cx} ${gy}` : `M${cx} ${gy - 10} L${cx} ${gy}`;
      mk("path", { d, fill: "none", stroke: col, "stroke-width": 1.1, opacity: 0.45, "stroke-linecap": "round" }, RG);
      const g = mk("g", {}, RG); g.style.cursor = "pointer";
      mk("rect", { x: cx - CW / 2, y: gy, width: CW, height: GH - 10, rx: 14, fill: col, "fill-opacity": 0.1, stroke: col, "stroke-opacity": 0.6, "stroke-width": 1.3 }, g);
      const nm = mk("text", { x: cx, y: gy + 21, "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: col, "font-family": SANS }, g); nm.textContent = t.n;
      const lst = t.orglar.filter(o => o.joriy), show = lst.slice(0, 3), more = lst.length - show.length, r = 12.5, step = 26;
      if (!lst.length) { const e = mk("text", { x: cx, y: gy + 58, "text-anchor": "middle", "font-size": 12, fill: MUTED, "font-family": SANS }, g); e.textContent = "—"; }
      const cnt = show.length + (more > 0 ? 1 : 0), sx = cx - (cnt - 1) * step / 2;
      show.forEach((o, k) => {
        const ax = sx + k * step, ay = gy + 54, id = `rc${i}_${k}`;
        mk("circle", { cx: ax, cy: ay, r: r + 1, fill: INK, stroke: col, "stroke-opacity": 0.7 }, g);
        if (o.photo && /^(https:|data:image)/.test(o.photo)) { const cp = mk("clipPath", { id }, g); mk("circle", { cx: ax, cy: ay, r }, cp);
          mk("image", { href: o.photo, x: ax - r, y: ay - r, width: r * 2, height: r * 2, preserveAspectRatio: "xMidYMid slice", "clip-path": `url(#${id})` }, g); }
        else { const ch = mk("text", { x: ax, y: ay + 4, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: col, "font-family": SANS }, g); ch.textContent = (String(o.n || "?").replace(/^ID\s*/, "#")[0] || "?").toUpperCase(); }
      });
      if (more > 0) { const ax = sx + show.length * step; mk("circle", { cx: ax, cy: gy + 54, r: r + 1, fill: INK, stroke: col, "stroke-opacity": 0.5 }, g);
        const m = mk("text", { x: ax, y: gy + 59, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: CREAM, "font-family": SANS }, g); m.textContent = "+" + more; }
      g.addEventListener("click", () => n && n.pick());
    });
  };
  svg.ildiz();
  svg.tanla = nom => { const n = nodes.find(o => o.n === nom && o.lv === "it"); if (n) n.pick() };
  return svg;
}


// IMPERIYA XARITASI: har ittifoq alohida orol, ichida logosi va hozirgi organizatorlari (statik, yengil)
function imperiya(onPick) {
  const W = 380, RH = 675, H = 1900, GOLD = "#c4a468", CREAM = "#ece6d6", INK = "#0e0f11", PANEL = "#17181b", MUTED = "#8d8f94";
  const SANS = "system-ui,-apple-system,'Segoe UI',Roboto,sans-serif";
  const svg = mk("svg", { viewBox: `0 0 ${W} ${H}`, width: "100%", role: "img", "aria-label": T("Imperiya xaritasi") });
  svg.style.cssText = "display:block;border-radius:22px;border:1px solid #2a2c31";
  const D = mk("defs", {}, svg);
  const lg = mk("linearGradient", { id: "sea", x1: 0, y1: 0, x2: 0, y2: 1 }, D);
  [[0, "#0f1a22"], [1, "#0a0f14"]].forEach(([o, c]) => mk("stop", { offset: o, "stop-color": c }, lg));
  mk("rect", { width: W, height: H, fill: "url(#sea)" }, svg);
  // egasi bergan rasm: butun holicha, cho'zilmagan (941x1672). Pastda o'sha rasm ko'zgudagidek davom etadi, odamlar ro'yxati o'sha yerda
  const FON = "img/xarita-toliq.webp";
  mk("image", { href: FON, x: 0, y: 0, width: W, height: RH, preserveAspectRatio: "none", "pointer-events": "none" }, svg);
  mk("image", { href: FON, x: 0, y: 0, width: W, height: RH, preserveAspectRatio: "none", transform: `translate(0 ${RH * 2 - 0.5}) scale(1 -1)`, "pointer-events": "none" }, svg);
  mk("image", { href: FON, x: 0, y: RH * 2 - 1, width: W, height: RH, preserveAspectRatio: "none", "pointer-events": "none" }, svg);
  const soya = mk("linearGradient", { id: "imp_soya", x1: 0, y1: 0, x2: 0, y2: 1 }, D);
  [[0, 0], [0.12, 0.5], [1, 0.6]].forEach(([o, op]) => mk("stop", { offset: o, "stop-color": "#05070a", "stop-opacity": op }, soya));
  mk("rect", { x: 0, y: RH - 60, width: W, height: H - RH + 60, fill: "url(#imp_soya)", "pointer-events": "none" }, svg);
  const me = (typeof TG !== "undefined" && TG?.initDataUnsafe?.user?.id === 7045637579 && TG.initDataUnsafe.user) || {};
  const OX = 218, OY = 84;   // rasmdagi eng yorug' shahar
  const pos = [[72, 266], [300, 262], [94, 392], [306, 384], [150, 530], [284, 510]];
  const isl = ITT.map((t, i) => ({ t, i, x: pos[i][0], y: pos[i][1], col: AKS[t.n] || GOLD }));
  const avs = (g, list, x, y, col, per, r, step, max) => {
    const arr = [...list.filter(o => o.joriy), ...list.filter(o => !o.joriy)], show = arr.slice(0, max), more = arr.length - show.length;
    if (!arr.length) { const e = mk("text", { x, y: y + 3, "text-anchor": "middle", "font-size": 10, fill: MUTED, "font-family": SANS }, g); e.textContent = "—"; return }
    const items = more > 0 ? [...show, { _more: more }] : show, rows = Math.ceil(items.length / per);
    items.forEach((o, k) => {
      const row = Math.floor(k / per), inRow = row < rows - 1 ? per : items.length - row * per, ax = x + (k % per - (inRow - 1) / 2) * step, ay = y + row * (r * 2 + 6), id = `imp_${Math.round(x)}_${Math.round(y)}_${k}`;
      if (o._more) { mk("circle", { cx: ax, cy: ay, r: r + 1, fill: INK, stroke: col, "stroke-opacity": 0.5 }, g); const m = mk("text", { x: ax, y: ay + 3.5, "text-anchor": "middle", "font-size": 9.5, "font-weight": 700, fill: CREAM, "font-family": SANS }, g); m.textContent = "+" + o._more; return }
      const gg = mk("g", { opacity: o.joriy ? 1 : 0.5 }, g);
      mk("circle", { cx: ax, cy: ay, r: r + 1, fill: INK, stroke: col, "stroke-opacity": 0.7 }, gg);
      if (o.photo && /^(https:|data:image|img\/)/.test(o.photo)) { const c2 = mk("clipPath", { id }, gg); mk("circle", { cx: ax, cy: ay, r }, c2); mk("image", { href: o.photo, x: ax - r, y: ay - r, width: r * 2, height: r * 2, preserveAspectRatio: "xMidYMid slice", "clip-path": `url(#${id})` }, gg) }
      else { const ch = mk("text", { x: ax, y: ay + 3.5, "text-anchor": "middle", "font-size": 10, "font-weight": 700, fill: col, "font-family": SANS }, gg); ch.textContent = (String(o.n || "?").replace(/^ID\s*/, "#")[0] || "?").toUpperCase() }
    });
  };
  // ko'priklar (Ownerdan har orolga)
  isl.forEach(o => mk("path", { d: `M${OX} ${OY + 40} C${OX} ${(OY + o.y) / 2 + 40} ${o.x} ${(OY + o.y) / 2 - 20} ${o.x} ${o.y - 60}`, fill: "none", stroke: o.col, "stroke-width": 1.4, "stroke-dasharray": "2 5", opacity: 0.6 }, svg));
  // Owner oroli
  const ocp = mk("clipPath", { id: "imp_o" }, D); mk("circle", { cx: OX, cy: OY - 4, r: 24 }, ocp);
  mk("circle", { cx: OX, cy: OY - 4, r: 26, fill: PANEL, stroke: GOLD, "stroke-width": 1.8 }, svg);
  const ega = FULL.find(o => o.owner) || {}, efoto = me.photo_url || ega.photo || "";
  if (/^https:\/\//.test(efoto)) mk("image", { href: efoto, x: OX - 24, y: OY - 28, width: 48, height: 48, preserveAspectRatio: "xMidYMid slice", "clip-path": "url(#imp_o)" }, svg);
  else { mk("circle", { cx: OX, cy: OY - 10, r: 8, fill: GOLD, opacity: 0.8 }, svg); mk("path", { d: `M${OX - 17} ${OY + 16} Q${OX} ${OY - 8} ${OX + 17} ${OY + 16} Z`, fill: GOLD, opacity: 0.8, "clip-path": "url(#imp_o)" }, svg) }
  toj(svg, OX, OY - 34, 12);
  const ot = mk("text", { x: OX, y: OY + 36, "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: CREAM, "font-family": SANS, "paint-order": "stroke", stroke: "#05070a", "stroke-width": 4, "stroke-linejoin": "round" }, svg); ot.textContent = "Padshax Owner";
  // zonalar: Ownerdan keyingi qatorda uchta lavha (ichida zona organizatorlari)
  const ZC2 = { pik: "#ff7a90", padshax: "#ffc247", almex: "#3fd9a8" };
  ZONA.forEach((z, k) => {
    const zx = [66, 190, 314][k], zy = 178, zc = ZC2[z.id] || GOLD;
    mk("path", { d: `M${OX} ${OY + 40} C${OX} ${OY + 70} ${zx} ${zy - 50} ${zx} ${zy - 24}`, fill: "none", stroke: zc, "stroke-width": 1.2, opacity: 0.6 }, svg);
    const g = mk("g", { role: "img", "aria-label": nomT(z.n + " zonasi") }, svg);
    mk("rect", { x: zx - 53, y: zy - 24, width: 106, height: 34, rx: 12, fill: "#090c11", "fill-opacity": 0.78, stroke: zc, "stroke-opacity": 0.85, "stroke-width": 1.5 }, g);
    const zt = mk("text", { x: zx, y: zy - 2, "text-anchor": "middle", "font-size": 14, "font-weight": 800, "letter-spacing": 1.2, fill: zc, "font-family": SANS }, g); zt.textContent = z.n;
  });
  // ittifoq orollari
  isl.forEach(({ t, i, x, y, col }) => {
    const g = mk("g", { role: "img", "aria-label": t.n }, svg);
    const rg = mk("radialGradient", { id: "imp_n" + i }, D);   // logo ortidagi yengil nur, rasmni yopmaydi
    [[0, 0.55], [0.5, 0.25], [1, 0]].forEach(([o, op]) => mk("stop", { offset: o, "stop-color": col, "stop-opacity": op }, rg));
    mk("circle", { cx: x, cy: y - 23, r: 58, fill: `url(#imp_n${i})` }, g);
    const cp = mk("clipPath", { id: "imp_l" + i }, D); mk("rect", { x: x - 27, y: y - 50, width: 54, height: 54, rx: 13 }, cp);
    mk("rect", { x: x - 29, y: y - 52, width: 58, height: 58, rx: 14, fill: INK, stroke: col, "stroke-width": 1.8 }, g);
    mk("image", { href: t.photo, x: x - 27, y: y - 50, width: 54, height: 54, preserveAspectRatio: "xMidYMid slice", "clip-path": `url(#imp_l${i})` }, g);
    const nm = mk("text", { x, y: y + 22, "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: CREAM, "font-family": SANS, "paint-order": "stroke", stroke: "#05070a", "stroke-width": 4, "stroke-linejoin": "round" }, g); nm.textContent = t.n;
  });
  // MANSABPARASTLAR: hamma odam alohida (rasm + ism), dizayn uchun
  const pm = new Map();
  const add = (o, c) => { const k = o.tg || o.n; let r = pm.get(k); if (!r) pm.set(k, r = { o, c, n: 0, j: false }); if (o.photo && !r.o.photo) r.o = o; r.n++; if (o.joriy) r.j = true; if (o.owner) r.o.owner = true };
  FULL.forEach(o => add(o, "#c4a468")); ZONA.forEach(z => z.orglar.forEach(o => add(o, ZC2[z.id]))); ITT.forEach(t => t.orglar.forEach(o => add(o, AKS[t.n])));
  const ppl = [...pm.values()].filter(r => !r.o.owner).sort((p, q) => (q.n - p.n) || (q.j - p.j));
  const py = 690, pg2 = mk("g", { role: "img", "aria-label": "Мансабпараслар" }, svg);
  const pt = mk("text", { x: W / 2, y: py - 22, "text-anchor": "middle", "font-size": 14, "letter-spacing": 2, fill: GOLD, opacity: 1, "font-family": SANS, "font-weight": 700 }, pg2); pt.textContent = "МАНСАБПАРАСЛАР";
  ppl.forEach((r, k) => {
    const ax = 52 + (k % 4) * 92, ay = py + 24 + Math.floor(k / 4) * 84, o = r.o, rr = 22, id = `imp_p${k}`, col = r.j ? r.c : "#6b6e75";
    mk("circle", { cx: ax, cy: ay, r: rr + 2, fill: INK, stroke: col, "stroke-width": 1.4, "stroke-opacity": r.j ? 0.9 : 0.6 }, pg2);
    if (o.photo && /^(https:|data:image|img\/)/.test(o.photo)) { const c2 = mk("clipPath", { id }, pg2); mk("circle", { cx: ax, cy: ay, r: rr }, c2); mk("image", { href: o.photo, x: ax - rr, y: ay - rr, width: rr * 2, height: rr * 2, preserveAspectRatio: "xMidYMid slice", "clip-path": `url(#${id})` }, pg2) }
    else { const ch = mk("text", { x: ax, y: ay + 5, "text-anchor": "middle", "font-size": 17, "font-weight": 700, fill: col, "font-family": SANS }, pg2); ch.textContent = (String(o.n || "?").replace(/^ID\s*/, "#")[0] || "?").toUpperCase() }
    const nm0 = String(o.n || "?"), nm = mk("text", { x: ax, y: ay + rr + 17, "text-anchor": "middle", "font-size": 11.5, fill: r.j ? CREAM : "#b3b5ba", "font-family": SANS, "paint-order": "stroke", stroke: "#05070a", "stroke-width": 3, "stroke-linejoin": "round" }, pg2); nm.textContent = nm0.length > 11 ? nm0.slice(0, 10) + "…" : nm0;
  });
  svg.setAttribute("viewBox", `0 0 ${W} ${py + Math.ceil(ppl.length / 4) * 84 + 14}`);   // balandlik odamlar soniga qarab
  return svg;
}

const GKESH = {};
let HOLAT = "", YANGILA = () => {}, YUK = 0;
// oxirgi yuklangan ma'lumot qurilmada saqlanadi: keyingi safar sahifa darrov to'liq ochiladi
const KESH = "shj_kesh2", TOPQO = [];
function keshOl() {
  try {
    const k = JSON.parse(localStorage.getItem(KESH) || "null"); if (!k || Date.now() - (k.t || 0) > 3 * 86400e3) return;   // 3 kundan eski kesh ishlatilmaydi
    BARCHA.forEach(t => t.orglar.forEach(o => { const d = o.tg && k.odam?.[o.tg]; if (d?.name) { o.n = d.name; if (d.photo) o.photo = d.photo; o.user = d.user } }));
    (k.top || []).forEach(x => { const t = x.zona ? ZONA.find(z => z.id === x.key) : ITT.find(i => i.n === x.key); if (t && !t.orglar.some(o => (x.org.tg && o.tg === x.org.tg) || o.n === x.org.n)) t.orglar.push(x.org) });
  } catch {}
}
function keshYoz() {
  try {
    const odam = {};
    BARCHA.forEach(t => t.orglar.forEach(o => { if (o.tg && o.n && !String(o.n).startsWith("ID ")) odam[o.tg] = { name: o.n, photo: o.photo && o.photo.length < 30000 ? o.photo : undefined, user: o.user } }));
    localStorage.setItem(KESH, JSON.stringify({ t: Date.now(), odam, top: TOPQO }));
  } catch {}
}
async function odamlarniYukla() {
  const ids = [...new Set(BARCHA.flatMap(t => t.orglar.map(o => o.tg).filter(Boolean)))];
  if (!ids.length) return;
  try {
    const r = { odamlar: {} };   // serverga bir so'rovda 20 tadan ko'p ID yuborib bo'lmaydi: bo'laklab so'raymiz
    for (let i = 0; i < ids.length; i += 15) { try { Object.assign(r.odamlar, (await api("/api/shajara?ids=" + ids.slice(i, i + 15).join(","))).odamlar || {}) } catch (e) { HOLAT = String(e?.message || e).slice(0, 80) } }
    BARCHA.forEach(t => t.orglar.forEach(o => { const d = o.tg && r.odamlar?.[o.tg]; if (d?.yashirin) { HOLAT = T("yashirin"); if (!String(o.n).startsWith("ID ")) { o.n = "ID " + o.tg; delete o.photo; delete o.user } } else if (r.odamlar && o.tg && !d) HOLAT = HOLAT || T("bazada topilmadi"); if (d && d.name) { o.n = d.name; if (d.photo) o.photo = d.photo; o.user = d.username } }));
  } catch (e) { HOLAT = String(e?.message || e).slice(0, 80) }
}

// TOP ro'yxatidan: toifasida ittifoq nomi va "org" bor odamlarni shu ittifoqning orglariga qo'shadi
const ATAMA = { kazino: "Kazino", camelot: "Camelot", padshax: "Padshax", azakaban: "Azakaban", azkaban: "Azakaban", xarvard: "Xarvard", harvard: "Xarvard", omon: "Omon" };
async function toifadanOrglar() {
  try {
    const r = await api("/api/shj_orglar");   // server toifalar jadvalidan to'liq ro'yxat (TOP'dagi 600 ta cheklovsiz)
    for (const x of r.orglar || []) {
      const tf = String(x.toifa || "").toLowerCase();
      const kalit = Object.keys(ATAMA).find(k => tf.includes(k));
      const zk = /almx|almex/.test(tf) ? "almex" : /\bpik\b/.test(tf) ? "pik" : null;
      const t = kalit ? ITT.find(i => i.n === ATAMA[kalit]) : zk ? ZONA.find(z => z.id === zk) : null;
      if (!t || t.orglar.some(o => o.tg === x.tg)) continue;
      const org = { tg: x.tg, n: x.name, photo: x.photo || undefined, user: x.username || undefined, joriy: true, rol: String(x.toifa).replace(/\borg\b/i, "Organizator").replace(/^almx/i, "Almex") };
      t.orglar.push(org); TOPQO.push({ zona: !kalit, key: t.id || t.n, org });
    }
    if (TOPQO.length) YANGILA();
  } catch {}
}

let SOC = {};
function mansabChiz(box, ochish) {
  const map = new Map();
  const qosh = (o, joy, c) => { const k = o.tg || o.n; let r = map.get(k); if (!r) map.set(k, r = { o, rol: [], joriy: false, c });
    if (o.photo && !r.o.photo) r.o = o; else if (o.user && !r.o.user) r.o = o; if (o.owner) r.o.owner = true; r.rol.push(joy + ": " + (o.rol || "")); if (o.joriy) r.joriy = true };
  FULL.forEach(o => qosh(o, "Imperiya", "#c4a468"));
  ZONA.forEach(z => z.orglar.forEach(o => qosh(o, z.n + " zonasi", ZCOL[z.id])));
  ITT.forEach(t => t.orglar.forEach(o => qosh(o, t.n, AKS[t.n])));
  const list = [...map.values()].sort((x, y) => (!!y.o.owner - !!x.o.owner) || (y.rol.length - x.rol.length) || (y.joriy - x.joriy));
  const ul = el("div", null);
  const qur = arr => ul.replaceChildren(...arr.slice(0, ul._lim || 50).map(r => {
    const nom = String(r.o.n || ""), yoq = nom.startsWith("ID ");
    const av = r.o.photo ? el("img", { src: r.o.photo, alt: "" }) : el("span", { className: "shj-av" }, yoq ? "?" : nom.slice(0, 1).toUpperCase());
    const row = el("button", { type: "button", className: "shj-lr" }, av,
      el("div", null, el("b", null, nom), el("small", null, [r.o.user ? "@" + r.o.user : (r.o.tg && !yoq ? "ID " + r.o.tg : ""), r.joriy ? T("HOZIRGI") : T("AVVALGI")].filter(Boolean).join(" · ")),
        el("small", null, r.rol.slice(0, 2).map(x => { const k = x.indexOf(": "); return nomT(x.slice(0, k)) + ": " + rolT(x.slice(k + 2)) }).join(" | ") + (r.rol.length > 2 ? ` | +${r.rol.length - 2}` : "")), el("div", { className: "shj-lgs" }, [...new Set(r.rol.map(x => x.split(":")[0].replace(" zonasi", "") === "Imperiya" ? "Imperiya" : x.split(":")[0]))].map(n => logoEl(n)).filter(Boolean))), el("span", { className: "shj-ch" }, "›"));
    const sc = el("span", { className: "shj-sc" }); sc.dataset.k = String(r.o.tg || "n_" + (String(r.o.n || "").toLowerCase().replace(/[^a-z0-9]+/g, "") || "old").slice(0, 30)); row.querySelector("div").append(sc);
    row.style.setProperty("--c", r.c); row.onclick = () => ochish(r.o, r.c); return row }), ...(arr.length > (ul._lim || 50) ? [el("button", { type: "button", className: "shj-more", onclick: () => { ul._lim = (ul._lim || 50) + 50; qur(arr); sanash() } }, T`Yana ${arr.length - (ul._lim || 50)} ta…`)] : []));
  const sanash = () => { if (!ul.isConnected && !box.isConnected) return; api("/api/shj_soc").then(x => { SOC = x; ul.querySelectorAll(".shj-sc").forEach(e => { const l = x.layk?.[e.dataset.k] || 0, z = x.izoh?.[e.dataset.k] || 0; e.textContent = (l ? "♥ " + l : "") + (l && z ? "  " : "") + (z ? "💬 " + z : "") }) }).catch(() => {}) };
  qur(list); sanash(); box.sanash = sanash;
  const qi = el("input", { className: "shj-gq", type: "search", placeholder: T("Ism, @username yoki ID…"), oninput: e => { ul._lim = 50; const q = e.target.value.trim().toLowerCase();
    qur(q ? list.filter(r => [r.o.n, r.o.user, r.o.tg, r.rol.join(" ")].join(" ").toLowerCase().includes(q)) : list); sanash() } });
  box.replaceChildren(el("div", { className: "shj-mh" }, el("img", { src: "img/mansab.jpg", alt: "" }), el("div", null, el("b", null, "Мансабпараслар"), el("small", null, T`${list.length} ta odam · bosib profilini va Telegramini oching`))), ul);
}
function tarixChiz(box) {
  const hamma = [...ITT.map(t => ({ t: TART_IT[t.n], n: t.n, tur: T("Ittifoq"), yil: t.yil, c: AKS[t.n], tarix: t.tarix || [] })), ...ZONA.map(z => ({ t: TART_Z[z.id], n: z.n + " zonasi", tur: z.id === "padshax" ? T("Family zona") : T("Turnir zonasi"), yil: "", c: ZCOL[z.id], tarix: [] }))].sort((a, b) => a.t - b.t);
  box.replaceChildren(el("p", { className: "shj-gm" }, T("Ochilish tartibi bo'yicha")), el("div", { className: "shj-tx" }, hamma.map(h => {
    const it = el("div", { className: "shj-ti" }, (() => { const w = el("span", { className: "shj-tw" }, logoEl(h.n, true), el("i", null, "#" + h.t)); return w })(), el("div", null, el("b", null, nomT(h.n)), el("small", null, [h.tur, h.yil ? T`${h.yil}-yil` : ""].filter(Boolean).join(" · ")),
      h.tarix.map(([d, m]) => el("p", null, el("strong", null, d), " " + T(m)))));
    it.style.setProperty("--c", h.c); return it })));
}

window.galaktikaEkran = async function () {
  const orq = ortga;
  document.body.classList.add("shj"); if (/Android/i.test(navigator.userAgent)) document.body.classList.add("and");
  keshOl();
  // yaqinlashtirish/kattalashtirishni o'chiradi (qo'sh bosish va ikki barmoq bilan cho'zish), chiqqanda qaytaradi
  const vp = document.querySelector('meta[name="viewport"]'), vpAsl = vp?.getAttribute("content");
  try { vp?.setAttribute("content", "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover") } catch {}
  const zoomYoq = e => { if (e.touches && e.touches.length > 1) e.preventDefault() }, gYoq = e => e.preventDefault();
  let oxirgiTap = 0; const ikkiTap = e => { const t = Date.now(); if (t - oxirgiTap < 350 && !/INPUT|TEXTAREA/.test(e.target?.tagName || "")) e.preventDefault(); oxirgiTap = t };
  document.addEventListener("touchmove", zoomYoq, { passive: false }); document.addEventListener("gesturestart", gYoq); document.addEventListener("gesturechange", gYoq); document.addEventListener("touchend", ikkiTap, { passive: false });
  const tozala = () => { if (location.hash !== "#/galaktika") { document.body.classList.remove("shj", "and"); removeEventListener("hashchange", tozala);
    try { if (vp && vpAsl) vp.setAttribute("content", vpAsl) } catch {}
    document.removeEventListener("touchmove", zoomYoq); document.removeEventListener("gesturestart", gYoq); document.removeEventListener("gesturechange", gYoq); document.removeEventListener("touchend", ikkiTap) } };
  addEventListener("hashchange", tozala);
  const dosye = el("div", { className: "shj-dosye", ariaLive: "polite", hidden: true });
  // organizatorning alohida profili (saytning o'zida)
  const profil = (o, ac) => {
    const key = x => x.tg || x;
    const roles = [];
    ITT.forEach(t => t.orglar.forEach(x => { if (key(x) === key(o)) roles.push({ n: t.n, rol: x.rol, joriy: !!x.joriy, c: AKS[t.n] }) }));
    ZONA.forEach(z => z.orglar.forEach(x => { if (key(x) === key(o)) roles.push({ n: z.n + " zonasi", rol: x.rol, joriy: !!x.joriy, c: ZCOL[z.id] }) }));
    FULL.forEach(x => { if (key(x) === key(o)) roles.push({ n: "Padshax imperiyasi", rol: x.rol, joriy: !!x.joriy, c: "#c4a468" }) });
    const yopish = () => { try { document.querySelector(".shj-pn:not([hidden])")?.firstChild; const lc = document.querySelector(".shj-pn:not([hidden])"); lc?.sanash?.() } catch {} bg.remove(); document.removeEventListener("keydown", esc) };
    const esc = e => { if (e.key === "Escape") yopish() };
    const nom = String(o.n || "");
    const av = o.photo ? el("img", { className: "shj-pf", src: o.photo, alt: "" }) : el("span", { className: "shj-pf" }, nom.startsWith("ID ") ? "?" : nom.slice(0, 1).toUpperCase());
    const tgb = o.tg ? el("button", { className: "shj-tgb" }, T("Telegramda ochish")) : null;
    // layk va izohlar
    const SK = String(o.tg || "n_" + (String(o.n || "").toLowerCase().replace(/[^a-z0-9]+/g, "") || "old").slice(0, 30));
    const lb = el("button", { type: "button", className: "shj-lk" }, "♡ 0");
    const ta = el("textarea", { className: "shj-ta", rows: 2, maxLength: 500, placeholder: T("Izoh yoki sharh yozing…") });
    const yb = el("button", { type: "button", className: "shj-yb" }, T("Yuborish"));
    const lst = el("div", { className: "shj-cl" }, el("p", { className: "shj-gm" }, T("Izohlar yuklanmoqda…")));
    const soc = el("div", { className: "shj-soc" }, el("small", null, T("SHARHLAR")), el("div", { className: "shj-lkr" }, lb), ta, yb, lst);
    api("/api/shj_soc").then(x => { if (x?.yoza === false) { ta.style.display = "none"; yb.style.display = "none" } }).catch(() => {});
    let liked = (SOC.men || []).includes(SK), ln = SOC.layk?.[SK] || 0;
    const lbYoz = () => { lb.textContent = (liked ? "♥ " : "♡ ") + ln; lb.classList.toggle("on", liked) };
    lbYoz();
    lb.onclick = async () => { try { TG?.HapticFeedback?.impactOccurred?.("light") } catch {} liked = !liked; ln += liked ? 1 : -1; lbYoz();
      try { const r = await api("/api/shj_layk", { k: SK }); liked = r.liked; ln = r.n; SOC.layk = { ...(SOC.layk || {}), [SK]: ln }; SOC.men = liked ? [...new Set([...(SOC.men || []), SK])] : (SOC.men || []).filter(x => x !== SK) } catch { liked = !liked; ln += liked ? 1 : -1 } lbYoz() };
    const vaqt = t => new Date(t).toLocaleString("uz-UZ", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
    const izRow = z => { const d = el("div", { className: "shj-ci" }, z.photo ? el("img", { src: z.photo, alt: "" }) : el("span", { className: "shj-ca" }, (z.name || "?").slice(0, 1).toUpperCase()),
        el("div", null, el("b", null, z.name || T("Mehmon"), el("small", null, " · " + vaqt(z.t))), el("p", null, z.text)));
      if (z.mine) { const x = el("button", { type: "button", className: "shj-cx", title: T("O'chirish") }, "✕"); x.onclick = async () => { try { await api("/api/shj_izoh_del", { id: z.id }); d.remove() } catch {} }; d.append(x) } return d };
    const yukla = async () => { try { const r = await api("/api/shj_izoh?k=" + SK); lst.replaceChildren(...(r.izohlar.length ? r.izohlar.map(izRow) : [el("p", { className: "shj-gm" }, T("Hali izoh yo'q. Birinchi bo'ling."))])) } catch { lst.replaceChildren(el("p", { className: "shj-gm" }, T("Server javob bermadi."))) } };
    yb.onclick = async () => { const t = ta.value.trim(); if (!t) return; yb.disabled = true;
      try { const r = await api("/api/shj_izoh", { k: SK, t }); ta.value = ""; if (lst.querySelector(".shj-gm")) lst.replaceChildren(); lst.prepend(izRow(r.izoh)); SOC.izoh = { ...(SOC.izoh || {}), [SK]: (SOC.izoh?.[SK] || 0) + 1 } } catch (e) { alert(e?.message || T("Yuborilmadi")) } yb.disabled = false };
    yukla();
    const bk = el("button", { className: "shj-bk" }, T("Orqaga"));
    const card = el("div", { className: "shj-pr" }, el("small", null, T("PROFIL")),
      el("div", { className: "shj-ph" }, av, el("div", null, el("h3", null, nom), o.user ? el("div", { className: "shj-un" }, "@" + o.user) : null, o.tg && !nom.startsWith("ID ") ? el("div", { className: "shj-id" }, "ID " + o.tg) : null)),
      el("small", null, T("LAVOZIMLARI")), roles.length ? roles.map(r => { const d = el("div", { className: "shj-ls" }, el("b", null, logoEl(r.n), nomT(r.n), el("span", { className: "shj-hl" }, r.joriy ? T("HOZIRGI") : T("AVVALGI"))), el("span", null, rolT(r.rol) || "")); d.style.setProperty("--c", r.c || "#b88a2e"); return d })
        : el("div", { className: "shj-ls" }, el("span", null, rolT(o.rol) || "")),
      o.izoh ? el("div", { className: "shj-ls" }, el("span", null, rolT(o.izoh))) : null,
      soc, el("div", { className: "shj-bt" }, tgb, bk));
    card.style.setProperty("--ac", ac || "#ffc27a");
    const bg = el("div", { className: "shj-pr-bg" }, card);
    bg.addEventListener("click", e => { if (e.target === bg) yopish() }); bk.onclick = yopish;
    if (tgb) tgb.onclick = () => { const u = o.user ? "https://t.me/" + o.user : "tg://user?id=" + o.tg;
      try { if (o.user && TG?.openTelegramLink) return TG.openTelegramLink(u); const a = document.createElement("a"); a.href = u; a.target = "_blank"; a.rel = "noopener"; document.body.append(a); a.click(); a.remove() } catch { try { location.href = u } catch {} } };
    document.addEventListener("keydown", esc); document.body.append(bg);
  };
  // ittifoqning guruhlari: ittifoq boti yozgan ro'yxat Dasturxon serveridan olinadi (faqat sayt egasiga)
  const guruhYoz = async (box, bot) => {
    if (!box) return;
    const chiz = r => {
      if (!box.isConnected) return;
      const list = r?.guruhlar;
      const sar = el("span", { className: "shj-h" }, list ? T("GURUHLAR") + " · " + list.length : T("GURUHLAR"));
      if (!list) { box.replaceChildren(sar, el("p", { className: "shj-gm" }, T("Ma'lumot hali kelmadi. Bot guruhlarni tekshirib yozadi: birinchi marta bir necha daqiqa, keyin har 3 soatda."))); return }
      if (!list.length) { box.replaceChildren(sar, el("p", { className: "shj-gm" }, T("Bu bot hali birorta guruhni ko'rmagan."))); return }
      const jami = list.reduce((a, g) => a + (g.members || 0), 0), adm = list.filter(g => g.admin).length;
      const vaqt = r.updated ? new Date(r.updated * 1000).toLocaleString("uz-UZ", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "";
      const logo = ITT.find(t => t.n.toLowerCase() === bot)?.photo || "";
      const ul = el("div", { className: "shj-gl" });
      const qur = list2 => ul.replaceChildren(...list2.slice(0, ul._lim || 60).map(g => {
        const ochiq = !!g.username;
        const row = el("div", { className: "shj-gr" },
          (g.photo && /^(https:|data:image)/.test(g.photo) ? g.photo : logo) ? el("img", { className: "shj-gl-i", src: (g.photo && /^(https:|data:image)/.test(g.photo) ? g.photo : logo), alt: "", loading: "lazy" }) : null,
          el("div", null, el("b", null, (g.admin ? "⭐ " : "") + (g.title || T("Nomsiz"))),
            el("small", null, [ochiq ? "@" + g.username : T("yopiq guruh"), g.owner ? T("egasi: ") + g.owner + (g.owner_user ? " @" + g.owner_user : "") : ""].filter(Boolean).join(" · "))),
          g.members != null ? el("span", { className: "shj-gn" }, "👥 " + g.members.toLocaleString("en-US")) : null);
        return row }), ...(list2.length > (ul._lim || 60) ? [el("button", { type: "button", className: "shj-more", onclick: () => { ul._lim = (ul._lim || 60) + 60; qur(list2) } }, T`Yana ${list2.length - (ul._lim || 60)} ta guruh…`)] : []));
      qur(list);
      const qi = list.length > 8 ? el("input", { className: "shj-gq", type: "search", placeholder: T("Guruh qidirish…"), oninput: e => { ul._lim = 60; ul.scrollTop = 0; const q = e.target.value.trim().toLowerCase(); qur(q ? list.filter(g => [g.title, g.username, g.owner].filter(Boolean).join(" ").toLowerCase().includes(q)) : list) } }) : null;
      box.replaceChildren(sar, el("p", { className: "shj-gm" }, T`Jami a'zo: ${jami.toLocaleString("en-US")} · bot admin: ${adm}` + (vaqt ? " · " + T`yangilangan: ${vaqt}` : "")), ul);
    };
    if (GKESH[bot]) chiz(GKESH[bot]); else box.replaceChildren(el("span", { className: "shj-h" }, T("GURUHLAR")), el("p", { className: "shj-gm shj-kut" }, T("Yuklanmoqda...")));
    // ro'yxat har safar yangidan olinadi; ochiq turganda har 60 soniyada (qidirayotgan bo'lsa tegilmaydi)
    const yangila = async (jim) => { const r = await api("/api/ittifoq_guruh?b=" + bot); if (r?.guruhlar) GKESH[bot] = r; if (box.isConnected && !(jim && box.querySelector(".shj-gq")?.value)) chiz(r) };
    const iv = setInterval(() => { if (!box.isConnected) return clearInterval(iv); if (!document.hidden) yangila(true).catch(() => {}) }, 60000);
    try { await yangila(false) }
    catch { if (box.isConnected) box.replaceChildren(el("span", { className: "shj-h" }, T("GURUHLAR")), el("p", { className: "shj-gm" }, T("Server javob bermadi. Keyinroq qayta bosing."))) }
  };
  const ORGLIM = {};
  const info = (i, stg) => {
    const L = ORGLIM[i.title] || 12, og = (i.orglar || []).slice(0, L);   // ko'p organizator bo'lsa dastlab 12 tasi chiziladi
    dosye.classList.toggle("shj-stg", !!stg && !TINCH);
    dosye.style.borderLeftColor = i.accent || "#c4a468"; dosye.hidden = false; dosye.classList.remove("yangi"); void dosye.offsetWidth; dosye.classList.add("yangi");
    dosye.replaceChildren(...[el("small", null, T("DOSYE")), i.belgi ? el("div", { className: "shj-t" }, el("b", null, logoEl(i.title), nomT(i.title)), egasi(i.belgi)) : el("b", null, logoEl(i.title), nomT(i.title)), i.rol,
      i.items.length ? el("div", null, i.items.map(t => el("i", null, t))) : null,
      i.orglar?.length ? [el("span", { className: "shj-h" }, T("ORGLAR")), og.map(o => el("div", { className: "shj-o" }, (o.photo ? el("img", { src: o.photo, alt: "" }) : el("span", { className: "shj-av" + (YUK > 0 && o.tg ? " shj-kut" : "") }, YUK > 0 && o.tg ? "" : "?")), el("div", null, el("strong", { className: YUK > 0 && String(o.n).startsWith("ID ") ? "shj-kut" : "" }, YUK > 0 && String(o.n).startsWith("ID ") ? T("Yuklanmoqda...") : o.n), o.user ? " @" + o.user : "", egasi(rolT(o.rol)), o.izoh ? el("span", { className: "shj-iz" }, rolT(o.izoh)) : null))), (i.orglar.length > og.length ? el("button", { type: "button", className: "shj-more", onclick: () => { ORGLIM[i.title] = L + 15; info(i, false) } }, T`Yana ${i.orglar.length - og.length} ta organizator…`) : null)] : null,
      i.guruhBot ? el("div", { className: "shj-gbox" }) : null,
      (YUK <= 0 && i.orglar?.some(o => o.tg && String(o.n).startsWith("ID ")) && HOLAT) ? el("small", null, "Server: " + HOLAT) : null,
      i.tarix?.length ? [el("span", { className: "shj-h" }, T("TARIX")), el("div", { className: "shj-tl" }, i.tarix.map(([d, m]) => el("p", null, el("strong", null, d), " " + T(m))))] : null].flat(Infinity).filter(x => x != null));
    if (i.guruhBot) guruhYoz(dosye.querySelector(".shj-gbox"), i.guruhBot);
    if (stg && !TINCH) dosye.querySelectorAll(".shj-o,.shj-tl p,div>i").forEach((e, k) => e.style.setProperty("--k", Math.min(k, 12)));
    dosye.querySelectorAll(".shj-o").forEach((r, k) => { const o = og[k]; if (!o) return; r.classList.add("shj-tap"); r.onclick = () => { try { TG?.HapticFeedback?.impactOccurred?.("light") } catch {} profil(o, i.accent) }; });
    try { dosye.scrollIntoView({ behavior: TINCH ? "auto" : "smooth", block: "nearest" }) } catch {}
  };
  let joriy = null; const infoK = i => { joriy = i; info(i, true) };
  const xarita = doska(infoK);
  const pMap = el("div", { className: "shj-pn" }, xarita, el("p", { className: "shj-hint" }, T("◦ Ittifoq ustiga bosib dosyeni oching")), dosye);
  const pList = el("div", { className: "shj-pn", hidden: true });
  const pImp = el("div", { className: "shj-pn", hidden: true });
  const impChiz = () => pImp.replaceChildren(imperiya(() => {}), el("p", { className: "shj-hint" }, T("◦ Kulrang halqa: avvalgi")));
  const pTarix = el("div", { className: "shj-pn", hidden: true });
  const tab = el("nav", { className: "shj-tabs" });
  const ICON = { map: "◈", imp: "⚑", list: "☻", tx: "◷" };
  const tabs = {};
  const kor = k => {
    [["map", pMap], ["imp", pImp], ["list", pList], ["tx", pTarix]].forEach(([kk, pn]) => { pn.hidden = kk !== k; tabs[kk]?.classList.toggle("on", kk === k) });
    if (k === "imp") impChiz();
    if (k === "tx") tarixChiz(pTarix);
    if (k === "list") mansabChiz(pList, (o, c) => profil(o, c));
    try { window.scrollTo({ top: 0, behavior: TINCH ? "auto" : "smooth" }) } catch {}
  };
  [["map", T("Shajara")], ["list", "Мансабпараслар"], ["imp", T("Xarita")]].forEach(([k, t]) => { tabs[k] = el("button", { type: "button", className: "shj-tb", onclick: () => kor(k) }, el("i", null, k === "list" ? el("img", { src: "img/mansab.jpg", alt: "", className: "shj-ti-img" }) : ICON[k]), el("span", null, t)); tab.append(tabs[k]) });
  tabs.map.classList.add("on");
  document.body.append(tab);
  const tozaTab = () => { if (location.hash !== "#/galaktika") { tab.remove(); removeEventListener("hashchange", tozaTab) } };
  addEventListener("hashchange", tozaTab);
  screen(el("div", { className: "shj-hd" }, el("h1", { className: "shj-h1" }, T("Padshax imperiyasi")),
      el("div", { className: "shj-hr" }, el("p", { className: "shj-sub" }, T("3 zona · 6 ittifoq")), el("button", { type: "button", className: "shj-hb", onclick: () => kor("tx") }, T("▷ Tarixni ko'rish")))),
    pMap, pImp, pList, pTarix, end(back(orq)));
  // sahifa darrov ochiladi; ma'lumot orqada yuklanadi va ochiq turgan dosye o'zi yangilanadi
  const tugat = () => {
    // ID bo'yicha topilmagan joy egalari o'rniga TOPdan topilgan orglar yetarli bo'lsa, ID qatorlarini olib tashlaydi (o'z joyida: dosye havolasi buzilmaydi)
    keshYoz();
    if (joriy && location.hash === "#/galaktika" && !dosye.hidden) info(joriy);
    try { xarita.ildiz() } catch {}
    if (!pImp.hidden && pImp.isConnected) impChiz();
  };
  YANGILA = tugat;
  // har manba tayyor bo'lishi bilan ekran yangilanadi (ikkalasini kutmaydi)
  YUK = 2; const bitdi = () => { YUK--; tugat() };
  odamlarniYukla().finally(bitdi); toifadanOrglar().finally(bitdi);
};
})();
