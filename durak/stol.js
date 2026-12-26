/* Kozyol stoli: ekran va botlar bilan o'yin. Qoidalar oyin.js ichida. */
(()=>{
if(!OCHIQ) return;
const K=Kozyol, $=id=>document.getElementById(id), T=window.Telegram&&window.Telegram.WebApp;
const MEN=0, SAQ="kozyol:1", BOT=["Sardor","Zafar","Jasur"];
const NOM={S:"qarg'a",C:"chillik",D:"g'isht",H:"toppon"}, QN={J:"valet",Q:"dama",K:"qirol",A:"tuz"};
const SHAKL={
  H:"M50 90C22 66 8 50 8 32 8 18 18 9 30 9c9 0 16 5 20 13 4-8 11-13 20-13 12 0 22 9 22 23 0 18-14 34-42 58z",
  D:"M50 5 85 50 50 95 15 50z",
  S:"M50 6C40 24 10 38 10 60c0 12 9 20 20 20 7 0 13-3 16-8-1 10-4 16-10 21h28c-6-5-9-11-10-21 3 5 9 8 16 8 11 0 20-8 20-20C90 38 60 24 50 6z",
  C:"M50 7c-12 0-21 9-21 21 0 6 2 11 6 14-3-1-5-1-7-1C16 41 7 50 7 61s9 20 21 20c8 0 14-4 18-10-1 10-4 17-10 22h28c-6-5-9-12-10-22 4 6 10 10 18 10 12 0 21-9 21-20s-9-20-21-20c-2 0-4 0-7 1 4-3 6-8 6-14C71 16 62 7 50 7z"};
const TOJ={K:"M4 44 0 12l14 12L30 2l16 22 14-12-4 32z", Q:"M6 44 2 16l12 12 7-20 9 18 9-18 7 20 12-12-4 28z", J:"M4 44V26c10 4 16-2 18-14 8 8 22 10 34 4-6 8-4 18 0 28z"};
const svg=(d,v="0 0 100 100")=>`<svg viewBox="${v}" aria-hidden="true"><path d="${d}"/></svg>`;
const ayt=k=>NOM[K.mast(k)]+" "+(QN[K.qiy(k)]||K.qiy(k));
const el=(t,c,m)=>{ const e=document.createElement(t); if(c) e.className=c; if(m!=null) e.textContent=m; return e; };
const saqla=()=>{ try{ o?localStorage.setItem(SAQ,JSON.stringify(o)):localStorage.removeItem(SAQ); }catch(e){} };
const tit=x=>{ try{ T.HapticFeedback.impactOccurred(x||"light"); }catch(e){} };

function karta(k,teg="div",kz){
  const e=el(teg,"karta");
  if(!k){ e.classList.add("orqa"); if(teg==="div") e.setAttribute("aria-label","yopiq karta"); return e; }
  const m=K.mast(k), q=K.qiy(k); if("DH".includes(m)) e.classList.add("rq");
  e.setAttribute("aria-label",ayt(k)+(kz===m?", kozir":"")); if(teg==="div") e.setAttribute("role","img");
  e.innerHTML=`<span class="bur">${q}${svg(SHAKL[m])}</span>`+
    (TOJ[q]?`<span class="surat">${svg(TOJ[q],"0 0 60 46")}${svg(SHAKL[m])}</span>`:`<span class="orta">${svg(SHAKL[m])}</span>`)+(kz===m?'<i class="kzb"></i>':"");
  return e;
}

let o=null, tan=[], soat=0, kutish=null, molVaqti=false;
const ism=p=>p===MEN?"Siz":BOT[p-1];
const JOY={2:["past","tepa"],3:["past","chap","ong"],4:["past","chap","tepa","ong"]};
const joy=p=>JOY[o.n][p];
const tarafNomi=t=>o.n===4?(t===0?"Biz":"Ular"):ism(t);
const keyin=(ms,f)=>{ clearTimeout(soat); soat=setTimeout(f,ms); };

/* chizish */
function chiz(yangi=-1){
  $("hisob").replaceChildren(...o.jarima.map((x,t)=>{ const d=el("div"); d.append(el("span","",tarafNomi(t))); const b=el("b","",x); b.append(el("small","","/12")); d.append(b); return d; }));
  const kol=$("koloda"); kol.replaceChildren();
  if(o.koloda.length){ kol.append(karta(o.kozirKarta)); if(o.koloda.length>1){ const y=karta(); y.append(el("i","",o.koloda.length)); y.setAttribute("aria-label","kolodada "+o.koloda.length+" ta karta"); kol.append(y); } }
  else { const z=el("div","kz","Kozir"); z.insertAdjacentHTML("beforeend",svg(SHAKL[o.kozir]).replace("<path",`<path class="${"DH".includes(o.kozir)?"rq":"rr"}"`)); z.setAttribute("aria-label","Kozir "+NOM[o.kozir]); kol.append(z); }
  $("joylar").replaceChildren(...[...Array(o.n).keys()].filter(p=>p!==MEN).map(p=>{
    const d=el("div","joy"+(o.navbat===p&&o.stol.length<o.n&&!o.tugadi?" navbat":"")); d.dataset.j=joy(p);
    d.append(el("div","rasm",ism(p)[0]),el("b","",ism(p)));
    d.append(el("span","",o.n===4&&p===2?"sherigingiz":"olgan: "+o.olgan[K.taraf(o,p)])); return d; }));
  const m=$("maydon"); m.className=""; delete m.dataset.g;
  m.replaceChildren(...o.stol.map((x,i)=>{ const d=el("div","tashlam"+(i===o.eng?" eng":"")+(i===yangi?" yangi":"")); d.dataset.j=joy(x.p); d.append(...x.k.map(k=>karta(x.urdi?k:null))); return d; }));
  chizQol();
}
const menda=()=>!o.tugadi&&o.stol.length<o.n&&o.navbat===MEN&&!molVaqti;
const engK=()=>o.stol[o.eng].k;
function tartib(a){ return [...a].sort((x,y)=>(K.mast(x)===o.kozir)-(K.mast(y)===o.kozir)||K.MAST.indexOf(K.mast(x))-K.MAST.indexOf(K.mast(y))||K.kuch(x)-K.kuch(y)); }
function chizQol(){
  const navb=menda(), kerak=navb&&o.stol.length?engK().length:0;
  const uradigan=kerak?new Set(K.toplam(o.qollar[MEN],kerak).filter(t=>K.juftla(t,engK(),o.kozir)).flat()):null;
  $("qol").replaceChildren(...tartib(o.qollar[MEN]).map(k=>{
    const b=karta(k,"button",o.kozir), t=tan.includes(k); b.type="button"; b.setAttribute("aria-pressed",t);
    if(t) b.classList.add("tan");
    else if(navb&&(!kerak?tan.length&&K.mast(tan[0])!==K.mast(k):!tan.length&&uradigan.size&&!uradigan.has(k))) b.classList.add("xira");
    b.onclick=()=>bos(k); return b; }));
  const a=$("amal"); a.replaceChildren(); let h="";
  const tugma=(m,f,yoq,asos)=>{ const b=el("button","btn"+(asos?" asosiy":""),m); b.disabled=yoq; b.onclick=f; a.append(b); };
  if(molVaqti){ h="4 ta bir xil mast! Navbatsiz yurasizmi?"; tugma("Molodka!",()=>{ molVaqti=false; molodka(MEN); },false,true); tugma("Yo'q",molYoq,false); }
  else if(navb&&!kerak){ h="Siz yurasiz: bir mastdan 1 yoki ko'proq karta"; tugma(tan.length>1?`Yurish (${tan.length} ta)`:"Yurish",()=>harakat(()=>K.yur(o,MEN,tan)),!tan.length,true); }
  else if(navb){
    const bor=tan.length===kerak, ur=bor&&!!K.juftla(tan,engK(),o.kozir), meniki=o.n===4&&K.taraf(o,o.stol[o.eng].p)===0;
    h=!uradigan.size?`Ura olmaysiz, ${kerak} ta karta tashlang`:meniki?`Sherigingiz oldinda. ${kerak} ta karta tanlang`:`${kerak} ta karta bilan uring yoki tashlang`;
    if(bor&&!ur&&uradigan.size) h="Bu karta bilan ura olmaysiz";
    tugma("Yopiq tashlash",()=>harakat(()=>K.javob(o,MEN,tan,false)),!bor,!uradigan.size);
    if(uradigan.size) tugma("Urish",()=>harakat(()=>K.javob(o,MEN,tan,true)),!ur,true);
  }
  else if(!o.tugadi) h=o.stol.length===o.n?o.stol[o.eng].p===MEN?"Siz oldingiz":ism(o.stol[o.eng].p)+" oldi":`${ism(o.navbat)} o'ylayapti`;
  $("holat").textContent=h;
}
function bos(k){
  if(!menda()) return; tit();
  if(tan.includes(k)) tan=tan.filter(x=>x!==k);
  else if(!o.stol.length) tan=tan.length&&K.mast(tan[0])!==K.mast(k)?[k]:[...tan,k];
  else { const s=engK().length; tan=s===1?[k]:tan.length<s?[...tan,k]:[...tan.slice(1),k]; }
  chizQol();
}
function harakat(f){ f(); tan=[]; tit("medium"); saqla(); chiz(o.stol.length-1); qadam(); }
function xabar(m){ const x=$("xabar"); x.textContent=m; x.classList.add("bor"); clearTimeout(kutish); kutish=setTimeout(()=>x.classList.remove("bor"),1300); }

/* o'yin yurishi */
let molRad=false;
function qadam(){
  if(!o) return;
  if(o.tugadi) return keyin(350,natija);
  if(o.stol.length===o.n) return keyin(1150,()=>{
    const m=$("maydon"); m.dataset.g=joy(o.stol[o.eng].p); m.className="ket";
    keyin(400,()=>{ K.yig(o); molRad=false; saqla(); chiz(); qadam(); }); });
  if(!o.stol.length&&!molRad){
    const p=K.molodka(o);
    if(p===MEN){ molVaqti=true; chizQol(); tit("heavy"); return keyin(8000,molYoq); }
    if(p>0) return keyin(700,()=>molodka(p));
  }
  if(o.navbat===MEN) return chizQol();
  keyin(o.stol.length?800:1000,()=>{ K.botYur(o,o.navbat); saqla(); chiz(o.stol.length-1); qadam(); });
}
function molYoq(){ molVaqti=false; molRad=true; chizQol(); qadam(); }
function molodka(p){ clearTimeout(soat); tan=[]; K.molodkaYur(o,p); xabar(ism(p)+": Molodka!"); saqla(); chiz(0); qadam(); }

/* oynalar */
function oyna(...ich){ $("oyna").replaceChildren(...ich); $("parda").hidden=false; $("oyna").focus(); }
const yop=()=>{ $("parda").hidden=true; };
const tugma=(m,f,asos)=>{ const b=el("button","btn"+(asos?" asosiy":""),m); b.onclick=f; return b; };
function natija(){
  const N=o.natija, koz=K.kozyollar(o), menT=K.taraf(o,MEN);
  let s,p;
  if(koz.length){ const men=koz.includes(menT);
    s=men?(o.n===4?"Siz tomon kozyol bo'ldi":"Siz kozyol bo'ldingiz"):o.n===4?"Ular kozyol!":koz.map(ism).join(", ")+" kozyol!"; p=`${o.qol} ta o'yin o'ynaldi.`; tit("heavy"); }
  else if(N.jarima.every(x=>!x)){ s="Teng"; p="Hech kimga jarima yozilmadi."; }
  else { const men=N.jarima[menT]; s=men?"Yutqazdingiz":o.n===3?"Omon qoldingiz":"Yutdingiz"; p=N.jarima.map((x,t)=>x?`${t===menT&&o.n!==4?"Sizga":tarafNomi(t)==="Biz"?"Bizga":tarafNomi(t)==="Ular"?"Ularga":tarafNomi(t)+"ga"} +${x}`:"").filter(Boolean).join(", "); }
  const t=el("table"), h=el("tr"); ["","Ochko","Jarima","Hisob"].forEach(x=>h.append(el("th","",x))); t.append(h);
  N.och.forEach((x,i)=>{ const r=el("tr"); r.append(el("td","",tarafNomi(i)),el("td","",x),el("td",N.jarima[i]?"j":"",N.jarima[i]?"+"+N.jarima[i]:"0"),el("td","",o.jarima[i]+"/12")); t.append(r); });
  const n=o.n;
  oyna(el("h2","",s),el("p","",p),t,
    koz.length?tugma("Yangi o'yin",()=>{ yop(); boshla(n); },true):tugma("Keyingi o'yin",()=>{ yop(); K.suz(o); molRad=false; saqla(); chiz(); qadam(); },true),
    tugma("← Orqaga",()=>{ if(koz.length){ o=null; saqla(); } menyu(); }));
}
function qoida(){
  const l=el("ol"); ["36 ta karta, har kimga 4 tadan suziladi. Kolodadan ochilgan kartaning masti kozir bo'ladi.",
    "Kuchi: 6, 7, 8, 9, valet, dama, qirol, 10, tuz. Kozir boshqa hamma mastni uradi.",
    "Bitta yoki bir mastdan bir nechta karta bilan yuriladi.",
    "Keyingi odam hammasini kattasi bilan uradi yoki shuncha kartani yopiq tashlaydi. Oxirgi urgan hammasini oladi.",
    "Olgan odam birinchi suzadi, hamma yana 4 taga to'ldiradi va olgan yuradi.",
    "Molodka: qo'lingizda 4 ta bir xil mast bo'lsa, navbatsiz yurasiz.",
    "Ochko: tuz 11, 10 lik 10, qirol 4, dama 3, valet 2. Jami 120. 60 dan kam yig'gan yutqazadi, 3 kishida esa eng kam yig'gan.",
    "Yutqazganga 2, 30 dan kam yig'sa 4, umuman ololmasa 6 yoziladi. 12 ga yetgan kozyol bo'ladi."].forEach(x=>l.append(el("li","",x)));
  oyna(el("h2","","Qoidalar"),l,tugma("← Orqaga",yop,true));
}
function menyu(){
  clearTimeout(soat); yop(); tan=[]; molVaqti=false; $("oyin").hidden=true; $("menyu").hidden=false;
  $("davom").hidden=!o; if(o) $("davom").textContent=`Davom ettirish (${o.n} kishi)`;
}
function ochStol(){ $("menyu").hidden=true; $("oyin").hidden=false; chiz(); qadam(); }
function boshla(n){ o=K.yangi(n); molRad=false; tan=[]; saqla(); ochStol(); }
function orqaga(){
  if(!$("parda").hidden&&$("oyin").hidden) return yop();
  if(!$("oyin").hidden){ if(o&&o.tugadi&&K.kozyollar(o).length){ o=null; saqla(); } return menyu(); }
  if(T&&T.initData) T.close(); else location.href="/";
}
document.querySelectorAll("[data-orqaga]").forEach(b=>b.onclick=orqaga);
document.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{ tit(); boshla(+b.dataset.n); });
$("davom").onclick=ochStol; $("qoidaOch").onclick=qoida;
if(T&&T.initData) try{ T.BackButton.show(); T.BackButton.onClick(orqaga); T.setHeaderColor("#0b1512"); T.setBackgroundColor("#0b1512"); }catch(e){}
$("yelpigich").append(...["SJ","H10","CK","DA"].map((k,i)=>{ const c=karta(k); c.style.transform=`rotate(${(i-1.5)*15}deg)`; return c; }));
try{ const x=JSON.parse(localStorage.getItem(SAQ)||"null"); if(x&&[2,3,4].includes(x.n)&&Array.isArray(x.qollar)) o=x; }catch(e){}
menyu();
})();
