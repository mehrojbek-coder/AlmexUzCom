/* Telegram Mini App ichida: tugmalar soat va Telegram tugmalari ostida qolmasin, barmoq bilan surganda ilova pastga tushib ketmasin */
(function(){
  var t=window.Telegram&&window.Telegram.WebApp;
  if(!t||(!t.initData&&(!t.platform||t.platform==="unknown"))) return;   // oddiy brauzer
  var d=document.documentElement;
  var s=document.createElement("style");
  s.textContent=":root{--tg-top:calc(var(--tg-safe-area-inset-top,0px) + var(--tg-content-safe-area-inset-top,0px))}"+
    "header{padding-top:var(--tg-top)}.tabs,.nums{top:calc(56px + var(--tg-top))!important}html,body{overscroll-behavior-y:none}";
  document.head.appendChild(s);
  try{ t.ready(); t.expand(); }catch(e){}
  try{ if(t.isVersionAtLeast("7.7")) t.disableVerticalSwipes(); }catch(e){}
  // to'liq ekranda Telegram o'lcham bermasa, joyni o'zimiz qoldiramiz
  function tekshir(){
    if(!t.isFullscreen){ d.style.removeProperty("--tg-top"); return; }
    var a=t.safeAreaInset||{}, b=t.contentSafeAreaInset||{};
    if((a.top||0)+(b.top||0)>0) d.style.removeProperty("--tg-top");
    else d.style.setProperty("--tg-top","calc(env(safe-area-inset-top,0px) + 48px)");
  }
  setTimeout(tekshir,700);
  try{ ["safeAreaChanged","contentSafeAreaChanged","fullscreenChanged"].forEach(function(e){ t.onEvent(e,tekshir); }); }catch(e){}
})();
