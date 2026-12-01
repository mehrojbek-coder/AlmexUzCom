/* ❄️ Almex — qish: qor, girlyanda, yangi yilgacha hisoblagich */
(function(){
  try{
    // girlyanda
    var h=document.querySelector('header');
    if(h){
      var g=document.createElement('div'); g.className='garland'; g.setAttribute('aria-hidden','true');
      var cols=['#ff4d5c','#ffd27a','#6ee7b7','#7dd3fc','#c4b5fd'], n=Math.ceil(window.innerWidth/34);
      for(var i=0;i<n;i++){
        var b=document.createElement('b');
        b.style.left=(i*34+8)+'px';
        b.style.setProperty('--c',cols[i%cols.length]);
        b.style.setProperty('--d',((i*0.37)%2).toFixed(2)+'s');
        b.style.top=(8+Math.round(5*Math.sin(i*0.9)))+'px';
        g.appendChild(b);
      }
      h.parentNode.insertBefore(g,h.nextSibling);
    }
    // yangi yilgacha
    var hero=document.querySelector('.hero');
    if(hero){
      var chip=document.createElement('div'); chip.className='ny';
      var end=Date.UTC(2026,11,31,19,0,0); // 1-yanvar 00:00 (Toshkent, UTC+5)
      var upd=function(){
        var d=end-Date.now();
        if(d<=0){ chip.innerHTML='🎉 <b>Yangi yil muborak!</b>'; return; }
        var dd=Math.floor(d/864e5), hh=Math.floor(d%864e5/36e5), mm=Math.floor(d%36e5/6e4);
        chip.innerHTML='❄️ Yangi yilgacha <b>'+dd+'</b> kun <b>'+hh+'</b> soat <b>'+mm+'</b> daqiqa';
      };
      upd(); setInterval(upd,30000);
      hero.insertBefore(chip,hero.firstChild);
    }
    // qor
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var c=document.createElement('canvas'); c.id='snow'; document.body.appendChild(c);
    var x=c.getContext('2d'), W,H,dpr=Math.min(window.devicePixelRatio||1,2), fl=[];
    function rs(){ W=innerWidth; H=innerHeight; c.width=W*dpr; c.height=H*dpr; x.setTransform(dpr,0,0,dpr,0,0); }
    rs(); addEventListener('resize',rs);
    var N=Math.min(110,Math.round(W/9));
    for(var i=0;i<N;i++) fl.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.6+0.8,s:Math.random()*0.9+0.35,d:Math.random()*Math.PI*2,w:Math.random()*0.6+0.2,o:Math.random()*0.5+0.4});
    var t=0, run=true;
    document.addEventListener('visibilitychange',function(){ run=!document.hidden; if(run) loop(); });
    function loop(){
      if(!run) return;
      x.clearRect(0,0,W,H); t+=0.01;
      for(var i=0;i<fl.length;i++){
        var f=fl[i];
        f.y+=f.s*(1+f.r*0.18); f.x+=Math.sin(t*f.w+f.d)*0.5+0.12;
        if(f.y>H+6){ f.y=-6; f.x=Math.random()*W; }
        if(f.x>W+6) f.x=-6; if(f.x<-6) f.x=W+6;
        x.beginPath(); x.arc(f.x,f.y,f.r,0,6.2832);
        x.fillStyle='rgba(235,246,255,'+f.o+')'; x.shadowColor='rgba(143,216,255,.9)'; x.shadowBlur=f.r*3; x.fill();
      }
      requestAnimationFrame(loop);
    }
    loop();
  }catch(e){}
})();
