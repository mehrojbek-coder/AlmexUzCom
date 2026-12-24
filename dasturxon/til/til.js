// Til: saytdagi o'zbekcha matnning o'zi kalit. Tarjimasi yo'q bo'lsa o'zbekcha qoladi.
// Yangi matn qo'shilsa: T("...") yoki T`...${x}` bilan yozib, til/ru.js, en.js, kk.js ga tarjimasini qo'shing.
const TILLAR = {uz:"O'zbekcha", ru:"Русский", en:"English", kk:"Қазақша"};
const TIL = (()=>{
  let t; try{ t = localStorage.getItem("til") }catch{}
  if(TILLAR[t]) return t;
  // ko'p o'zbeklarning Telegrami ruscha yoki inglizcha: tanlanmaguncha o'zbekcha, faqat qozoqchaga o'zi o'tadi
  return (window.Telegram?.WebApp?.initDataUnsafe?.user?.language_code || navigator.language || "").startsWith("kk") ? "kk" : "uz";
})();
function T(s, ...v){
  if(!Array.isArray(s)) return window.LUGAT?.[s] ?? s;
  const kalit = s.reduce((k, qism, i) => k + "{" + (i-1) + "}" + qism);
  return (window.LUGAT?.[kalit] ?? kalit).replace(/\{(\d+)\}/g, (_, i) => v[i]);
}
document.documentElement.lang = TIL;
if(TIL !== "uz") document.write(`<script src="til/${TIL}.js?v=17"><\/script>`);
