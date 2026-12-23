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
const FULL = [{ tg: 7045637579, joriy: true, owner: true, rol: "Padshax Owner · eng tepada" }, { tg: 8421198122, joriy: true, rol: "Full organizator · Yordamchi organizator" }, { tg: 6380279876, joriy: true, rol: "Full organizator" }, { tg: 8769647744, joriy: true, rol: "Yordamchi organizator" }];
const ITT = [
  { n: "Kazino", photo: "img/kazino.jpg", yil: "2024", zona: "pik", orglar: [
    { tg: 8820654218, joriy: true, rol: "Kazino hozirgi organizator" }, OLD, KC1,
    { tg: 6380279876, rol: "Kazino 2-organizator" }, { tg: 8634466699, rol: "Kazino 3-organizator" }, { tg: 5153714924, rol: "Kazino 4-organizator" }], tarix: [
    ["03.12.2024", "Kazino ittifoqi ochildi."],
    ["12.10.2025", "Kazinoning 1-owneri Pazeek (@Pazeek) ittifoqni Padshax Owner Mehrojga sotdi. Mehroj sotib oldi va shundan beri egalik qiladi."]] },
  { n: "Camelot", photo: "img/camelot.jpg", yil: "2025", zona: "pik", orglar: [{ tg: 7582952871, joriy: true, rol: "Camelot hozirgi organizator" }, { tg: 5809547952, joriy: true, rol: "Camelot hozirgi organizator" }, OLD, KC1, { tg: 9293434813, rol: "Camelot reklama kapitani" }, { tg: 8726960590, rol: "Camelot organizator" }, { tg: 9291724037, rol: "Camelot organizator" }], tarix: [["15.11.2025", "Camelot ittifoqi ochildi."]] },
  { n: "Padshax", photo: "img/padshax.jpg", yil: "2026", zona: "padshax", orglar: [
    { tg: 1239540970, joriy: true, rol: "Padshax hozirgi organizator" }, { tg: 8334919786, joriy: true, rol: "Padshax hozirgi organizator" },
    { tg: 8997018392, rol: "Padshax 1-organizator" }, { tg: 8110374958, rol: "Padshax 1-organizator" },
    { tg: 6590670246, rol: "Padshax full reklama kapitani" }], tarix: [["12.01.2026", "Padshax ittifoqi ochildi."]] },
  { n: "Azakaban", photo: "img/azakaban.jpg", orglar: [{ tg: 1684346222, joriy: true, rol: "Azakaban Organizator" }], tarix: [] },
  { n: "Xarvard", photo: "img/xarvard.jpg", yil: "2026", orglar: [], tarix: [["13.08.2026", "Mehroj tomonidan sotib olingan."]] },
  { n: "Omon", photo: "img/omon.jpg", yil: "2026", orglar: [{ tg: 8997139393, joriy: true, rol: "Omon Organizator" }], tarix: [["08.09.2026", "Ittifoq Mehrojga sotildi, Mehroj sotib oldi."]] }];
const ZONA = [{ id: "pik", n: "PIK", orglar: [{ tg: 8899443067, joriy: true, rol: "PIK zonasi organizatori" }, { tg: 8557337301, joriy: true, rol: "PIK turnir hakam kontrol" }] }, { id: "padshax", n: "PADSHAX", orglar: [{ tg: 8232464824, joriy: true, rol: "Padshax Tournament 1-organizator" }, { tg: 8557337301, joriy: true, rol: "Padshax turnir hakam kontrol" }] }, { id: "almex", n: "ALMEX", orglar: [{ tg: 7582952871, joriy: true, rol: "Almex zonasi organizatori" }] }];
const TART_IT = { Kazino: 1, Camelot: 2, Padshax: 3, Azakaban: 4, Xarvard: 6, Omon: 8 }, TART_Z = { pik: 5, almex: 7, padshax: 9 };  // ochilish tartibi (ittifoq va zonalar birgalikda)
const ZCOL = { pik: "#ff7ab6", padshax: "#ffd24a", almex: "#5fe3a1" };
const odamAt = o => { if (o.tg && !o.n) o.n = "ID " + o.tg; return o };
ITT.forEach(t => t.orglar.forEach(odamAt)); ZONA.forEach(z => z.orglar.forEach(odamAt)); FULL.forEach(odamAt);
const BARCHA = [...ITT, ...ZONA, { orglar: FULL }];
const AKS = { Kazino: "#37c3f0", Camelot: "#e0364a", Padshax: "#f0c14b", Azakaban: "#8fa6c4", Xarvard: "#a566f0", Omon: "#ff7a1f" };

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
.shj-tb i img.shj-ti-img{width:24px!important;height:24px!important;max-width:none!important;border-radius:50%;object-fit:cover;display:block}.shj-tb.on .shj-ti-img{box-shadow:0 0 0 1.5px #e3c071}.shj-sc{display:block;margin-top:3px;color:#e3c071;font-size:12px}
.shj-soc{margin-top:14px;text-align:left}.shj-lkr{margin:8px 0}
.shj-lk{margin:0;padding:8px 16px;min-height:0;border-radius:99px;border:1px solid rgba(227,192,113,.5);background:rgba(227,192,113,.06);color:#e3c071;font:700 14px system-ui,sans-serif;box-shadow:none}.shj-lk.on{background:rgba(227,192,113,.2)}
.shj-ta{width:100%;box-sizing:border-box;margin:0 0 8px;padding:10px 12px;border-radius:12px;border:1px solid #2b3631;background:#0f1513;color:#f1e6c8;font:14px system-ui,sans-serif;resize:none}
.shj-yb{margin:0 0 10px;padding:9px 18px;min-height:0;border-radius:99px;border:0;background:#e3c071;color:#1d1708;font:700 13.5px system-ui,sans-serif;box-shadow:none}.shj-yb:disabled{opacity:.5}
.shj-cl{max-height:210px;overflow:auto}.shj-ci{display:flex;gap:10px;padding:9px 0;border-top:1px solid #1d2723;position:relative}
.shj-ci img,.shj-ca{width:34px;height:34px;border-radius:50%;object-fit:cover;flex:none;display:flex;align-items:center;justify-content:center;background:#1a221f;color:#e3c071;font:700 14px system-ui,sans-serif}
.shj-ci b{font:700 13px system-ui,sans-serif;color:#f1e6c8}.shj-ci b small{color:#7a8b84;font-weight:400}.shj-ci p{margin:2px 0 0;text-align:left;color:#cfc6ab;font-size:13px;word-break:break-word}
.shj-cx{position:absolute;right:0;top:6px;margin:0;padding:2px 6px;min-height:0;background:none;border:0;box-shadow:none;color:#7a8b84;font-size:13px}
.shj-mh{display:flex;align-items:center;gap:12px;margin:2px 0 12px;text-align:left}.shj-mh img{width:56px;height:56px;border-radius:50%;object-fit:cover;border:1.5px solid #e3c071}.shj-mh b{display:block;font:600 21px Lora,Georgia,serif;color:#f1e6c8}.shj-mh small{color:#8b9a93;font-size:12px}.shj-dosye .shj-av{width:30px;height:30px;border-radius:50%;border:2px solid #b88a2e;background:#2b2418;color:#FCE6AE;display:flex;align-items:center;justify-content:center;font:600 14px Lora,Georgia,serif;flex:none}.shj-dosye .shj-h{display:block;font-size:11px;letter-spacing:2px;color:#9a3b30;margin:10px 0 2px}`;
  document.head.append(st);
}

if (!document.getElementById("shj-css3")) {
  const st = document.createElement("style"); st.id = "shj-css3";
  st.textContent = `body.shj{--tun:#0b0f0e;--xira:#8b9a93;--chiroq:#e3c071;--chiroq2:#9ff6ff;--sut:#e8f6ff;--chiziq:#e3c07138;background:radial-gradient(90% 45% at 12% -5%,rgba(227,192,113,.16),transparent 70%) fixed,radial-gradient(80% 40% at 100% 105%,rgba(217,154,166,.14),transparent 70%) fixed,#0b0f0e}
.shj-h1{font:800 27px/1.2 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;letter-spacing:.5px;background:linear-gradient(90deg,#e3c071,#fff 45%,#d99aa6,#e3c071);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 10px rgba(227,192,113,.4))}
.shj-sub{text-transform:none;color:#9fb3aa;font:13px system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;letter-spacing:.3px}
.shj-dosye,.shj-pr{--m:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-family:var(--m);color:#f1e6c8;background:linear-gradient(180deg,rgba(22,29,26,.97),rgba(13,18,16,.98));border:1px solid rgba(227,192,113,.3);box-shadow:0 0 26px rgba(227,192,113,.12),inset 0 0 34px rgba(227,192,113,.045)}
.shj-dosye{border-left:4px solid #e3c071;border-radius:20px}
.shj-pr{border-radius:26px 26px 0 0;border-top:3px solid var(--ac,#e3c071)}
.shj-dosye small,.shj-pr small,.shj-dosye .shj-h{color:#e3c071;letter-spacing:2px;font-size:11px}
.shj-dosye .shj-h{margin-top:14px;padding-top:8px;border-top:1px dashed rgba(227,192,113,.25)}
.shj-dosye b,.shj-pr h3{font-family:var(--m);font-weight:800;color:#fff;letter-spacing:0;text-shadow:0 0 16px rgba(227,192,113,.3)}
.shj-dosye i{background:rgba(227,192,113,.1);border:1px solid rgba(227,192,113,.5);color:#f1e6c8;border-radius:99px;font-family:var(--m)}
.shj-dosye i.egasi{background:linear-gradient(135deg,#f0d896,#d9b08a);border:0;color:#2a2008;border-radius:99px;letter-spacing:.2px}
.shj-dosye .shj-iz{color:#8b9a93}
.shj-dosye .shj-av,.shj-pr .shj-pf{background:#101614;color:#e3c071;border-color:#e3c071;font-family:var(--m);box-shadow:0 0 12px rgba(227,192,113,.4)}
.shj-dosye .shj-o img{border-color:#e3c071;box-shadow:0 0 12px rgba(227,192,113,.4)}
.shj-dosye .shj-o span,.shj-dosye .shj-o div{color:#a9b7b0}.shj-dosye .shj-o strong{color:#fff}
.shj-av.shj-kut{background:#1a221f}.shj-kut{color:#e3c071}
.shj-tl{border-top-color:rgba(227,192,113,.3)}.shj-tl p{color:#f1e6c8}.shj-tl strong{color:#e8b4bd}
.shj-o.shj-tap:active{background:rgba(227,192,113,.16)}.shj-o.shj-tap strong{text-decoration-color:rgba(227,192,113,.7)}
.shj-pr-bg{background:rgba(5,8,7,.8)}
.shj-pr .shj-un{color:#e8b4bd}.shj-pr .shj-id{color:#7a8b84}
.shj-pr .shj-ls{background:rgba(227,192,113,.06);border-left-color:var(--c,#e3c071);border-radius:0 10px 10px 0}
.shj-pr .shj-ls b{font-family:var(--m);color:#fff}.shj-pr .shj-ls span{color:#a9b7b0}
.shj-pr .shj-hl{background:transparent;border:1px solid var(--c,#e3c071);color:var(--c,#e3c071);font-family:var(--m)}
.shj-pr button{font-family:var(--m);letter-spacing:.5px;border-radius:10px}
.shj-pr .shj-tgb{background:linear-gradient(135deg,#e3c071,#8fcfa0 60%,#d99aa6);color:#0b0f0e;box-shadow:0 0 18px rgba(227,192,113,.35)}
.shj-pr .shj-bk{background:transparent;color:#f1e6c8;border:1px solid rgba(227,192,113,.5)}
.shj-gm{margin:4px 0 6px;text-align:left;color:#8b9a93;font-size:12px}
.shj-gl{max-height:340px;overflow:auto;border-radius:10px;border:1px solid rgba(227,192,113,.18);scrollbar-width:thin;scrollbar-color:#e3c07144 transparent}
.shj-gq{width:100%;box-sizing:border-box;margin:2px 0 8px;padding:9px 12px;border-radius:10px;border:1px solid rgba(227,192,113,.4);background:rgba(227,192,113,.06);color:#fff;font:13px var(--m);outline:none}
.shj-gq:focus{border-color:#e3c071;box-shadow:0 0 12px rgba(227,192,113,.3)}
.shj-gr{display:flex;gap:8px;align-items:center;padding:8px 10px;border-bottom:1px solid rgba(227,192,113,.12)}.shj-gr:last-child{border-bottom:0}
.shj-gr.tap{cursor:pointer}.shj-gr.tap:active{background:rgba(227,192,113,.14)}
.shj-dosye .shj-gr b{font:700 13px/1.3 var(--m);margin:0;color:#fff;text-shadow:none}
.shj-dosye .shj-gr small{display:block;margin:1px 0 0;letter-spacing:0;font-size:11px;color:#8b9a93}
.shj-gn{margin-left:auto;flex:none;font:700 12px var(--m);color:#e3c071;white-space:nowrap}
.shj-stat div{border-color:rgba(227,192,113,.4);background:linear-gradient(180deg,rgba(227,192,113,.13),rgba(227,192,113,.02))}.shj-stat b{color:#fff;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}`;
  document.head.append(st);
}

if (!document.getElementById("shj-css4")) {
  const st = document.createElement("style"); st.id = "shj-css4";
  st.textContent = `body.shj{--tun:#0b0f0e;--xira:#8b9a93;--sut:#f1e6c8;--chiroq:#e3c071;background:radial-gradient(90% 40% at 50% -8%,rgba(60,92,74,.28),transparent 70%),#0b0f0e}
.shj-hd{padding:6px 2px 2px}
.shj-h1{margin:6px 0 4px;text-align:left;font:600 34px/1.1 Lora,Georgia,serif;letter-spacing:0;text-transform:none;background:none;-webkit-text-fill-color:#f1e6c8;color:#f1e6c8;filter:none;animation:none}
.shj-hr{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:2px 0 14px}
.shj-sub{margin:0;flex:1;white-space:nowrap;text-align:left;text-transform:none;color:#8fb8a8;font:13px system-ui,-apple-system,sans-serif;letter-spacing:.3px}
.shj-hb{flex:none;width:auto!important;max-width:none!important;white-space:nowrap;margin:0;padding:8px 14px;min-height:0;border-radius:99px;border:1px solid rgba(227,192,113,.5);background:rgba(227,192,113,.06);color:#e3c071;font:600 12.5px system-ui,sans-serif;box-shadow:none}
.shj-hint{margin:10px 0 12px;text-align:center;color:#8b9a93;font-size:12px}
.shj-tabs{position:fixed;left:0;right:0;bottom:0;z-index:3000;display:flex;justify-content:space-around;padding:8px 10px calc(8px + env(safe-area-inset-bottom));background:#0d1210;border-top:1px solid #232d29}
.shj-tb{flex:1;max-width:150px;font-size:11px!important;margin:0;padding:6px 4px;min-height:0;background:none;box-shadow:none;border:0;border-radius:12px;color:#7a8b84;display:flex;flex-direction:column;align-items:center;gap:2px;font:600 11.5px system-ui,sans-serif}
.shj-tb i{font-style:normal;font-size:20px;line-height:1}.shj-tb.on{color:#e3c071;background:rgba(227,192,113,.08)}
.shj-lr{display:flex;align-items:center;gap:12px;width:100%;margin:0 0 10px;padding:12px;min-height:0;text-align:left;border-radius:16px;border:1px solid #232d29;border-left:3px solid var(--c,#e3c071);background:#141a18;color:#f1e6c8;box-shadow:none}
.shj-av{width:54px;height:54px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;border:1.5px solid var(--c,#e3c071);color:var(--c,#e3c071);font:700 20px system-ui,sans-serif}.shj-lr img{width:54px;height:54px;border-radius:50%;object-fit:cover;flex:none}.shj-lr b{display:block;font:700 16px system-ui,sans-serif}
.shj-lr small{display:block;color:#8b9a93;font-size:12px;margin-top:2px}.shj-lr .shj-ch{margin-left:auto;color:#e3c071;font-size:22px}
.shj-tx{margin-top:6px}.shj-ti{display:flex;gap:12px;padding:12px 4px 14px;border-bottom:1px solid #1d2723;text-align:left}
.shj-tn{flex:none;width:34px;height:34px;border-radius:50%;border:1.5px solid var(--c,#e3c071);color:var(--c,#e3c071);display:flex;align-items:center;justify-content:center;font:700 12px system-ui,sans-serif}
.shj-ti b{display:block;font:700 16px system-ui,sans-serif;color:#f1e6c8}.shj-ti small{display:block;color:#8b9a93;font-size:12px;margin-bottom:4px}
.shj-ti p{margin:5px 0 0;text-align:left;color:#cfc6ab;font-size:13px}.shj-ti strong{color:var(--c,#e3c071)}
.shj-dosye{border-radius:18px;margin-top:12px}
body.shj main{padding-bottom:calc(150px + env(safe-area-inset-bottom))}`;
  document.head.append(st);
}

function doska(onPick) {
  const W = 380, CW = 106, CH = 122, GX = (W - 3 * CW) / 4;
  const OR = 34, Y_OWN = 30, Y_Z = 152, ZH = 58, Y_I1 = 254, Y_I2 = 390, H = Y_I2 + CH + 22;
  const GOLD = "#e3c071", CREAM = "#f1e6c8", PANEL = "#141a18", LINE = "#2b3631", INK = "#0b0f0e", MUTED = "#8b9a93";
  const SANS = "system-ui,-apple-system,'Segoe UI',Roboto,sans-serif", SERIF = "Lora,Georgia,serif";
  const ZC = { pik: "#d99aa6", padshax: "#e3c071", almex: "#8fcfa0" };
  const svg = mk("svg", { viewBox: `0 0 ${W} ${H}`, width: "100%", role: "img", "aria-label": "Ittifoq shajarasi" });
  svg.style.cssText = "display:block;border-radius:22px;border:1px solid #232d29";
  const D = mk("defs", {}, svg);
  const rad = (id, a, stops) => { const g = mk("radialGradient", { id, ...a }, D); stops.forEach(([o, c, op]) => mk("stop", { offset: o, "stop-color": c, "stop-opacity": op ?? 1 }, g)) };
  const lin = (id, a, stops) => { const g = mk("linearGradient", { id, ...a }, D); stops.forEach(([o, c, op]) => mk("stop", { offset: o, "stop-color": c, "stop-opacity": op ?? 1 }, g)) };
  lin("bgv", { x1: 0, y1: 0, x2: 0, y2: 1 }, [[0, "#121915"], [1, "#0b0f0e"]]);
  rad("halo", { cx: "50%", cy: "50%", r: "50%" }, [[0, GOLD, 0.28], [1, GOLD, 0]]);
  rad("glw", { cx: "50%", cy: "0%", r: "80%" }, [[0, "#2f4a3c", 0.35], [1, "#2f4a3c", 0]]);
  mk("rect", { width: W, height: H, fill: "url(#bgv)" }, svg);
  mk("rect", { width: W, height: H, fill: "url(#glw)" }, svg);
  // tinch to'lqinsimon chiziqlar (fon bezagi)
  [0.34, 0.52, 0.7].forEach((k, i) => mk("path", { d: `M0 ${H * k} Q${W * 0.3} ${H * k - 18} ${W * 0.55} ${H * k} T${W} ${H * k - 6}`, fill: "none", stroke: "#1d2723", "stroke-width": 1 }, svg));
  if (false) { let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    for (let k = 0; k < 14; k++) { const cx = 14 + rnd() * (W - 28), cy = 20 + rnd() * (H - 40), r = 0.6 + rnd() * 0.9;
      const c = mk("circle", { cx, cy, r, fill: GOLD, opacity: 0 }, svg); c.style.pointerEvents = "none";
      mk("animate", { attributeName: "cy", values: `${cy};${cy - 22 - rnd() * 22}`, dur: `${8 + rnd() * 6}s`, repeatCount: "indefinite", begin: `${rnd() * 6}s` }, c);
      mk("animate", { attributeName: "opacity", values: "0;0.5;0", dur: `${8 + rnd() * 6}s`, repeatCount: "indefinite", begin: `${rnd() * 6}s` }, c); } }

  const S = mk("g", {}, svg), C = mk("g", {}, svg);
  const me = (typeof TG !== "undefined" && TG?.initDataUnsafe?.user) || {};
  const colX = i => GX + i * (CW + GX) + CW / 2;
  const nodes = [];
  nodes.push({ id: "o", lv: "owner", x: W / 2, y: Y_OWN, w: OR * 2, h: OR * 2, accent: GOLD, info: { accent: GOLD, title: me.first_name || "Mehroj", belgi: "Padshax Owner", rol: (me.username ? "@" + me.username + " · " : "") + "Eng tepada", items: ZONA.map(z => z.n + " zonasi"), orglar: FULL } });
  ZONA.forEach((z, i) => nodes.push({ id: "z" + z.id, lv: "zona", n: z.n, x: colX(i), y: Y_Z, w: CW, h: ZH, p: "o", accent: ZC[z.id], tart: TART_Z[z.id],
    info: { accent: ZC[z.id], title: z.n + " zonasi", rol: (z.id === "padshax" ? "Yagona family zona: hamma ittifoqni birlashtirib turadi" : "Turnir zonasi") + " · " + TART_Z[z.id] + "-bo'lib ochilgan", items: z.id === "padshax" ? ITT.map(t => t.n) : ITT.filter(t => t.zona === z.id).map(t => t.n), orglar: z.orglar } }));
  ITT.forEach((t, i) => nodes.push({ id: "i" + i, lv: "it", n: t.n, photo: t.photo, yil: t.yil, zona: t.zona, x: colX(i % 3), y: i < 3 ? Y_I1 : Y_I2, w: CW, h: CH, p: t.zona ? "z" + t.zona : null, accent: AKS[t.n], tart: TART_IT[t.n],
    info: { accent: AKS[t.n], title: t.n, rol: (t.n === "Padshax" ? "Ham ittifoq, ham yagona family zona" : "Ittifoq") + (t.yil ? ` · ${t.yil}-yil` : "") + ` · ${TART_IT[t.n]}-bo'lib ochilgan`, items: [], orglar: t.orglar, tarix: t.tarix, guruhBot: t.n.toLowerCase() } }));
  const by = {}; nodes.forEach(n => by[n.id] = n);
  const lvOrder = { owner: 0, zona: 1, it: 2 };

  nodes.forEach((n, i) => {
    if (!n.p) return; const q = by[n.p], x1 = q.x, y1 = q.y + q.h / 2, x2 = n.x, y2 = n.y + 1, col = n.lv === "zona" ? n.accent : (by[n.p].accent || GOLD);
    n.col = col;
    const d = `M${x1} ${y1} C${x1} ${(y1 + y2) / 2 + 10} ${x2} ${(y1 + y2) / 2 - 10} ${x2} ${y2}`;
    n.sh = mk("path", { d, fill: "none", stroke: col, "stroke-width": 4, opacity: 0.06, "stroke-linecap": "round", pathLength: 1 }, S);
    n.s = mk("path", { d, fill: "none", stroke: col, "stroke-width": 1.1, opacity: 0.55, "stroke-linecap": "round", pathLength: 1 }, S);
    n.f = mk("path", { d, fill: "none", stroke: "#fff3d0", "stroke-width": 1.6, "stroke-linecap": "round", pathLength: 1, opacity: 0, "pointer-events": "none" }, S);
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
    const outer = mk("g", { tabindex: "0", role: "button", "aria-label": `${n.info.title}, ${n.info.rol}` }, C);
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
      const cr = mk("g", { transform: `translate(${n.x} ${y - 1})` }, g);
      mk("path", { d: "M-13 0 L-13 -10 L-6.5 -4.5 L0 -13 L6.5 -4.5 L13 -10 L13 0 Z", fill: "#1d1708", stroke: GOLD, "stroke-width": 1.4, "stroke-linejoin": "round" }, cr);
      if (!TINCH) [[-18, -14, 0], [10, -19, 1.1], [19, -9, 2.2]].forEach(([a, b, dl]) => { const sp = mk("path", { d: `M${a} ${b - 3.5} L${a + 1} ${b - 1} L${a + 3.5} ${b} L${a + 1} ${b + 1} L${a} ${b + 3.5} L${a - 1} ${b + 1} L${a - 3.5} ${b} L${a - 1} ${b - 1} Z`, fill: "#fff3d0", opacity: 0, "pointer-events": "none" }, cr);
        mk("animate", { attributeName: "opacity", values: "0;1;0;0", keyTimes: "0;0.15;0.4;1", dur: "3.6s", begin: `${dl}s`, repeatCount: "indefinite" }, sp); });
      const t = mk("text", { x: n.x, y: y + OR * 2 + 17, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: CREAM, "font-family": SANS }, g); t.textContent = "Padshax Owner";
    } else if (n.lv === "zona") {
      n.paper = mk("rect", { x, y, width: n.w, height: n.h, rx: 13, fill: PANEL, stroke: n.accent, "stroke-opacity": 0.5, "stroke-width": 1.2 }, g); n.sk = n.accent; n.sw = 1.2; n.paper.setAttribute("stroke-opacity", 0.5);
      const tt = mk("text", { x: n.x, y: y + 27, "text-anchor": "middle", "font-size": 14.5, "font-weight": 800, fill: n.accent, "font-family": SANS, "letter-spacing": 1.4 }, g); tt.textContent = n.n;
      const st = mk("text", { x: n.x, y: y + 45, "text-anchor": "middle", "font-size": 10.5, fill: MUTED, "font-family": SANS }, g); st.textContent = n.id === "zpadshax" ? "Family zonasi" : "Turnir zonasi";
      if (n.tart) chip(g, n, x + n.w - 25, y + 5);
    } else {
      n.paper = mk("rect", { x, y, width: n.w, height: n.h, rx: 15, fill: PANEL, stroke: LINE, "stroke-width": 1.1 }, g); n.sk = LINE; n.sw = 1.1;
      const ls = 74, lx = n.x - ls / 2, ly = y + 12;
      mk("rect", { x: lx, y: ly, width: ls, height: ls, rx: 15, fill: "#101614" }, g);
      const cp = mk("clipPath", { id: "cpi" + idx }, D); mk("rect", { x: lx, y: ly, width: ls, height: ls, rx: 15 }, cp);
      mk("image", { href: n.photo, x: lx, y: ly, width: ls, height: ls, preserveAspectRatio: "xMidYMid slice", "clip-path": `url(#cpi${idx})` }, g);
      mk("rect", { x: lx, y: ly, width: ls, height: ls, rx: 15, fill: "none", stroke: n.accent, "stroke-opacity": 0.4 }, g);
      const t = mk("text", { x: n.x, y: y + n.h - 24, "text-anchor": "middle", "font-size": 14, "font-weight": 700, fill: CREAM, "font-family": SANS }, g); t.textContent = n.n;
      const c = mk("text", { x: n.x, y: y + n.h - 9, "text-anchor": "middle", "font-size": 10.5, fill: MUTED, "font-family": SANS }, g); c.textContent = n.yil ? `${n.yil}-yil` : "ittifoq";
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
        o.paper.setAttribute("stroke", o === n ? (o.accent || GOLD) : o.sk); o.paper.setAttribute("stroke-width", o === n ? 2 : o.sw); o.paper.setAttribute("stroke-opacity", o === n ? 1 : (o.lv === "zona" ? 0.5 : 1));
      });
      onPick(n.info);
    };
    outer.addEventListener("click", pick);
    outer.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick() } });
  });
  svg.tanla = nom => { const n = nodes.find(o => o.n === nom && o.lv === "it"); if (n) n.pick() };
  return svg;
}

const GKESH = {};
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
    const r = { odamlar: {} };   // serverga bir so'rovda 20 tadan ko'p ID yuborib bo'lmaydi: bo'laklab so'raymiz
    for (let i = 0; i < ids.length; i += 15) Object.assign(r.odamlar, (await api("/api/shajara?ids=" + ids.slice(i, i + 15).join(","))).odamlar || {});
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

let SOC = {};
function mansabChiz(box, ochish) {
  const map = new Map();
  const qosh = (o, joy, c) => { const k = o.tg || o.n; let r = map.get(k); if (!r) map.set(k, r = { o, rol: [], joriy: false, c });
    if (o.photo && !r.o.photo) r.o = o; else if (o.user && !r.o.user) r.o = o; if (o.owner) r.o.owner = true; r.rol.push(joy + ": " + (o.rol || "")); if (o.joriy) r.joriy = true };
  FULL.forEach(o => qosh(o, "Imperiya", "#e3c071"));
  ZONA.forEach(z => z.orglar.forEach(o => qosh(o, z.n + " zonasi", ZCOL[z.id])));
  ITT.forEach(t => t.orglar.forEach(o => qosh(o, t.n, AKS[t.n])));
  const list = [...map.values()].sort((x, y) => (!!y.o.owner - !!x.o.owner) || (y.rol.length - x.rol.length) || (y.joriy - x.joriy));
  const ul = el("div", null);
  const qur = arr => ul.replaceChildren(...arr.map(r => {
    const nom = String(r.o.n || ""), yoq = nom.startsWith("ID ");
    const av = r.o.photo ? el("img", { src: r.o.photo, alt: "" }) : el("span", { className: "shj-av" }, yoq ? "?" : nom.slice(0, 1).toUpperCase());
    const row = el("button", { type: "button", className: "shj-lr" }, av,
      el("div", null, el("b", null, nom), el("small", null, [r.o.user ? "@" + r.o.user : (r.o.tg && !yoq ? "ID " + r.o.tg : ""), r.joriy ? "HOZIRGI" : "AVVALGI"].filter(Boolean).join(" · ")),
        el("small", null, r.rol.slice(0, 2).join(" | ") + (r.rol.length > 2 ? ` | +${r.rol.length - 2}` : ""))), el("span", { className: "shj-ch" }, "›"));
    const sc = el("span", { className: "shj-sc" }); sc.dataset.k = String(r.o.tg || "n_" + (String(r.o.n || "").toLowerCase().replace(/[^a-z0-9]+/g, "") || "old").slice(0, 30)); row.querySelector("div").append(sc);
    row.style.setProperty("--c", r.c); row.onclick = () => ochish(r.o, r.c); return row }));
  const sanash = () => { if (!ul.isConnected && !box.isConnected) return; api("/api/shj_soc").then(x => { SOC = x; ul.querySelectorAll(".shj-sc").forEach(e => { const l = x.layk?.[e.dataset.k] || 0, z = x.izoh?.[e.dataset.k] || 0; e.textContent = (l ? "♥ " + l : "") + (l && z ? "  " : "") + (z ? "💬 " + z : "") }) }).catch(() => {}) };
  qur(list); sanash(); box.sanash = sanash;
  const qi = el("input", { className: "shj-gq", type: "search", placeholder: "Ism, @username yoki ID…", oninput: e => { const q = e.target.value.trim().toLowerCase();
    qur(q ? list.filter(r => [r.o.n, r.o.user, r.o.tg, r.rol.join(" ")].join(" ").toLowerCase().includes(q)) : list); sanash() } });
  box.replaceChildren(el("div", { className: "shj-mh" }, el("img", { src: "img/mansab.jpg", alt: "" }), el("div", null, el("b", null, "Мансабпараслар"), el("small", null, `${list.length} ta odam · bosib profilini va Telegramini oching`))), qi, ul);
}
function tarixChiz(box) {
  const hamma = [...ITT.map(t => ({ t: TART_IT[t.n], n: t.n, tur: "Ittifoq", yil: t.yil, c: AKS[t.n], tarix: t.tarix || [] })), ...ZONA.map(z => ({ t: TART_Z[z.id], n: z.n + " zonasi", tur: z.id === "padshax" ? "Family zona" : "Turnir zonasi", yil: "", c: ZCOL[z.id], tarix: [] }))].sort((a, b) => a.t - b.t);
  box.replaceChildren(el("p", { className: "shj-gm" }, "Ochilish tartibi bo'yicha"), el("div", { className: "shj-tx" }, hamma.map(h => {
    const it = el("div", { className: "shj-ti" }, el("span", { className: "shj-tn" }, "#" + h.t), el("div", null, el("b", null, h.n), el("small", null, [h.tur, h.yil ? h.yil + "-yil" : ""].filter(Boolean).join(" · ")),
      h.tarix.map(([d, m]) => el("p", null, el("strong", null, d), " " + m))));
    it.style.setProperty("--c", h.c); return it })));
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
    ZONA.forEach(z => z.orglar.forEach(x => { if (key(x) === key(o)) roles.push({ n: z.n + " zonasi", rol: x.rol, joriy: !!x.joriy, c: ZCOL[z.id] }) }));
    FULL.forEach(x => { if (key(x) === key(o)) roles.push({ n: "Padshax imperiyasi", rol: x.rol, joriy: !!x.joriy, c: "#f0c14b" }) });
    const yopish = () => { try { document.querySelector(".shj-pn:not([hidden])")?.firstChild; const lc = document.querySelector(".shj-pn:not([hidden])"); lc?.sanash?.() } catch {} bg.remove(); document.removeEventListener("keydown", esc) };
    const esc = e => { if (e.key === "Escape") yopish() };
    const nom = String(o.n || "");
    const av = o.photo ? el("img", { className: "shj-pf", src: o.photo, alt: "" }) : el("span", { className: "shj-pf" }, nom.startsWith("ID ") ? "?" : nom.slice(0, 1).toUpperCase());
    const tgb = o.tg ? el("button", { className: "shj-tgb" }, "Telegramda ochish") : null;
    // layk va izohlar
    const SK = String(o.tg || "n_" + (String(o.n || "").toLowerCase().replace(/[^a-z0-9]+/g, "") || "old").slice(0, 30));
    const lb = el("button", { type: "button", className: "shj-lk" }, "♡ 0");
    const ta = el("textarea", { className: "shj-ta", rows: 2, maxLength: 500, placeholder: "Izoh yoki sharh yozing…" });
    const yb = el("button", { type: "button", className: "shj-yb" }, "Yuborish");
    const lst = el("div", { className: "shj-cl" }, el("p", { className: "shj-gm" }, "Izohlar yuklanmoqda…"));
    const soc = el("div", { className: "shj-soc" }, el("small", null, "SHARHLAR"), el("div", { className: "shj-lkr" }, lb), ta, yb, lst);
    let liked = (SOC.men || []).includes(SK), ln = SOC.layk?.[SK] || 0;
    const lbYoz = () => { lb.textContent = (liked ? "♥ " : "♡ ") + ln; lb.classList.toggle("on", liked) };
    lbYoz();
    lb.onclick = async () => { try { TG?.HapticFeedback?.impactOccurred?.("light") } catch {} liked = !liked; ln += liked ? 1 : -1; lbYoz();
      try { const r = await api("/api/shj_layk", { k: SK }); liked = r.liked; ln = r.n; SOC.layk = { ...(SOC.layk || {}), [SK]: ln }; SOC.men = liked ? [...new Set([...(SOC.men || []), SK])] : (SOC.men || []).filter(x => x !== SK) } catch { liked = !liked; ln += liked ? 1 : -1 } lbYoz() };
    const vaqt = t => new Date(t).toLocaleString("uz-UZ", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
    const izRow = z => { const d = el("div", { className: "shj-ci" }, z.photo ? el("img", { src: z.photo, alt: "" }) : el("span", { className: "shj-ca" }, (z.name || "?").slice(0, 1).toUpperCase()),
        el("div", null, el("b", null, z.name || "Mehmon", el("small", null, " · " + vaqt(z.t))), el("p", null, z.text)));
      if (z.mine) { const x = el("button", { type: "button", className: "shj-cx", title: "O'chirish" }, "✕"); x.onclick = async () => { try { await api("/api/shj_izoh_del", { id: z.id }); d.remove() } catch {} }; d.append(x) } return d };
    const yukla = async () => { try { const r = await api("/api/shj_izoh?k=" + SK); lst.replaceChildren(...(r.izohlar.length ? r.izohlar.map(izRow) : [el("p", { className: "shj-gm" }, "Hali izoh yo'q. Birinchi bo'ling.")])) } catch { lst.replaceChildren(el("p", { className: "shj-gm" }, "Server javob bermadi.")) } };
    yb.onclick = async () => { const t = ta.value.trim(); if (!t) return; yb.disabled = true;
      try { const r = await api("/api/shj_izoh", { k: SK, t }); ta.value = ""; if (lst.querySelector(".shj-gm")) lst.replaceChildren(); lst.prepend(izRow(r.izoh)); SOC.izoh = { ...(SOC.izoh || {}), [SK]: (SOC.izoh?.[SK] || 0) + 1 } } catch (e) { alert(e?.message || "Yuborilmadi") } yb.disabled = false };
    yukla();
    const bk = el("button", { className: "shj-bk" }, "Orqaga");
    const card = el("div", { className: "shj-pr" }, el("small", null, "PROFIL"),
      el("div", { className: "shj-ph" }, av, el("div", null, el("h3", null, nom), o.user ? el("div", { className: "shj-un" }, "@" + o.user) : null, o.tg && !nom.startsWith("ID ") ? el("div", { className: "shj-id" }, "ID " + o.tg) : null)),
      el("small", null, "LAVOZIMLARI"), roles.length ? roles.map(r => { const d = el("div", { className: "shj-ls" }, el("b", null, r.n, el("span", { className: "shj-hl" }, r.joriy ? "HOZIRGI" : "AVVALGI")), el("span", null, r.rol || "")); d.style.setProperty("--c", r.c || "#b88a2e"); return d })
        : el("div", { className: "shj-ls" }, el("span", null, o.rol || "")),
      o.izoh ? el("div", { className: "shj-ls" }, el("span", null, o.izoh)) : null,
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
      const sar = el("span", { className: "shj-h" }, list ? `GURUHLAR · ${list.length}` : "GURUHLAR");
      if (!list) { box.replaceChildren(sar, el("p", { className: "shj-gm" }, "Ma'lumot hali kelmadi. Bot guruhlarni tekshirib yozadi: birinchi marta bir necha daqiqa, keyin har 3 soatda.")); return }
      if (!list.length) { box.replaceChildren(sar, el("p", { className: "shj-gm" }, "Bu bot hali birorta guruhni ko'rmagan.")); return }
      const jami = list.reduce((a, g) => a + (g.members || 0), 0), adm = list.filter(g => g.admin).length;
      const vaqt = r.updated ? new Date(r.updated * 1000).toLocaleString("uz-UZ", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "";
      const ul = el("div", { className: "shj-gl" });
      const qur = list2 => ul.replaceChildren(...list2.map(g => {
        const ochiq = !!g.username;
        const row = el("div", { className: "shj-gr" + (ochiq ? " tap" : "") },
          el("div", null, el("b", null, (g.admin ? "⭐ " : "") + (g.title || "Nomsiz")),
            el("small", null, [ochiq ? "@" + g.username : "yopiq guruh", g.owner ? "egasi: " + g.owner + (g.owner_user ? " @" + g.owner_user : "") : ""].filter(Boolean).join(" · "))),
          g.members != null ? el("span", { className: "shj-gn" }, "👥 " + g.members.toLocaleString("en-US")) : null);
        if (ochiq) row.onclick = () => { try { TG?.HapticFeedback?.impactOccurred?.("light") } catch {} const u = "https://t.me/" + g.username;
          try { if (TG?.openTelegramLink) return TG.openTelegramLink(u); const a = document.createElement("a"); a.href = u; a.target = "_blank"; a.rel = "noopener"; document.body.append(a); a.click(); a.remove() } catch { try { location.href = u } catch {} } };
        return row }));
      qur(list);
      const qi = list.length > 8 ? el("input", { className: "shj-gq", type: "search", placeholder: "Guruh qidirish…", oninput: e => { const q = e.target.value.trim().toLowerCase(); qur(q ? list.filter(g => (g.title + " " + g.username + " " + g.owner).toLowerCase().includes(q)) : list) } }) : null;
      box.replaceChildren(sar, el("p", { className: "shj-gm" }, `Jami a'zo: ${jami.toLocaleString("en-US")} · bot admin: ${adm}` + (vaqt ? ` · yangilangan: ${vaqt}` : "")), qi, ul);
    };
    if (GKESH[bot]) return chiz(GKESH[bot]);
    box.replaceChildren(el("span", { className: "shj-h" }, "GURUHLAR"), el("p", { className: "shj-gm shj-kut" }, "Yuklanmoqda…"));
    try { const r = await api("/api/ittifoq_guruh?b=" + bot); if (r?.guruhlar) GKESH[bot] = r; chiz(r) }
    catch { if (box.isConnected) box.replaceChildren(el("span", { className: "shj-h" }, "GURUHLAR"), el("p", { className: "shj-gm" }, "Server javob bermadi. Keyinroq qayta bosing.")) }
  };
  const info = (i, stg) => {
    dosye.classList.toggle("shj-stg", !!stg && !TINCH);
    dosye.style.borderLeftColor = i.accent || "#e3c071"; dosye.hidden = false; dosye.classList.remove("yangi"); void dosye.offsetWidth; dosye.classList.add("yangi");
    dosye.replaceChildren(...[el("small", null, "DOSYE"), i.belgi ? el("div", { className: "shj-t" }, el("b", null, i.title), egasi(i.belgi)) : el("b", null, i.title), i.rol,
      i.items.length ? el("div", null, i.items.map(t => el("i", null, t))) : null,
      i.orglar?.length ? [el("span", { className: "shj-h" }, "ORGLAR"), i.orglar.map(o => el("div", { className: "shj-o" }, (o.photo ? el("img", { src: o.photo, alt: "" }) : el("span", { className: "shj-av" + (YUK > 0 && o.tg ? " shj-kut" : "") }, YUK > 0 && o.tg ? "" : "?")), el("div", null, el("strong", { className: YUK > 0 && String(o.n).startsWith("ID ") ? "shj-kut" : "" }, YUK > 0 && String(o.n).startsWith("ID ") ? "Yuklanmoqda…" : o.n), o.user ? " @" + o.user : "", egasi(o.rol), o.izoh ? el("span", { className: "shj-iz" }, o.izoh) : null)))] : null,
      i.guruhBot ? el("div", { className: "shj-gbox" }) : null,
      (YUK <= 0 && i.orglar?.some(o => o.tg && String(o.n).startsWith("ID ")) && HOLAT) ? el("small", null, "Server: " + HOLAT) : null,
      i.tarix?.length ? [el("span", { className: "shj-h" }, "TARIX"), el("div", { className: "shj-tl" }, i.tarix.map(([d, m]) => el("p", null, el("strong", null, d), " " + m)))] : null].flat(Infinity).filter(x => x != null));
    if (i.guruhBot) guruhYoz(dosye.querySelector(".shj-gbox"), i.guruhBot);
    if (stg && !TINCH) dosye.querySelectorAll(".shj-o,.shj-tl p,div>i").forEach((e, k) => e.style.setProperty("--k", Math.min(k, 12)));
    dosye.querySelectorAll(".shj-o").forEach((r, k) => { const o = i.orglar?.[k]; if (!o) return; r.classList.add("shj-tap"); r.onclick = () => { try { TG?.HapticFeedback?.impactOccurred?.("light") } catch {} profil(o, i.accent) }; });
    try { dosye.scrollIntoView({ behavior: TINCH ? "auto" : "smooth", block: "nearest" }) } catch {}
  };
  let joriy = null; const infoK = i => { joriy = i; info(i, true) };
  const xarita = doska(infoK);
  const pMap = el("div", { className: "shj-pn" }, xarita, el("p", { className: "shj-hint" }, "◦ Ittifoq ustiga bosib dosyeni oching"), dosye);
  const pList = el("div", { className: "shj-pn", hidden: true });
  const pTarix = el("div", { className: "shj-pn", hidden: true });
  const tab = el("nav", { className: "shj-tabs" });
  const ICON = { map: "◈", list: "☻", tx: "◷" };
  const tabs = {};
  const kor = k => {
    [["map", pMap], ["list", pList], ["tx", pTarix]].forEach(([kk, pn]) => { pn.hidden = kk !== k; tabs[kk].classList.toggle("on", kk === k) });
    if (k === "list") mansabChiz(pList, (o, c) => profil(o, c));
    if (k === "tx") tarixChiz(pTarix);
    try { window.scrollTo({ top: 0, behavior: TINCH ? "auto" : "smooth" }) } catch {}
  };
  [["map", "Shajara"], ["list", "Мансабпараслар"], ["tx", "Tarix"]].forEach(([k, t]) => { tabs[k] = el("button", { type: "button", className: "shj-tb", onclick: () => kor(k) }, el("i", null, k === "list" ? el("img", { src: "img/mansab.jpg", alt: "", className: "shj-ti-img" }) : ICON[k]), el("span", null, t)); tab.append(tabs[k]) });
  tabs.map.classList.add("on");
  document.body.append(tab);
  const tozaTab = () => { if (location.hash !== "#/galaktika") { tab.remove(); removeEventListener("hashchange", tozaTab) } };
  addEventListener("hashchange", tozaTab);
  screen(el("div", { className: "shj-hd" }, el("h1", { className: "shj-h1" }, "Padshax imperiyasi"),
      el("div", { className: "shj-hr" }, el("p", { className: "shj-sub" }, "3 zona · 6 ittifoq"), el("button", { type: "button", className: "shj-hb", onclick: () => kor("tx") }, "▷ Tarixni ko'rish"))),
    pMap, pList, pTarix, end(back(orq)));
  // yordamchilar uchun faqat odamlar ro'yxati (xarita, tarix va guruhlar yopiq)
  if (TG?.initDataUnsafe?.user?.id !== 7045637579) { tabs.map.style.display = "none"; tabs.tx.style.display = "none"; tabs.list.style.maxWidth = "none"; document.querySelector(".shj-hd")?.remove(); pMap.remove(); pTarix.remove(); kor("list") }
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
