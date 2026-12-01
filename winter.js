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
    var x=c.getContext('2d'), W,H,dpr=Math.min(window.devicePixelRatio||1,2);
    function rs(){ W=innerWidth; H=innerHeight; c.width=W*dpr; c.height=H*dpr; x.setTransform(dpr,0,0,dpr,0,0); }
    rs(); addEventListener('resize',rs);
    // qor parchasi (kristall) tasvirlari: 3 xil shakl, oldindan chizib qo'yiladi
    function sprite(kind){
      var S=128, o=document.createElement('canvas'); o.width=o.height=S; var g=o.getContext('2d');
      g.translate(S/2,S/2); g.lineCap='round'; g.strokeStyle='#eaf7ff'; g.shadowColor='rgba(143,216,255,.95)'; g.shadowBlur=7;
      var R=S/2-9;
      for(var a=0;a<6;a++){
        g.save(); g.rotate(a*Math.PI/3);
        g.lineWidth=kind===2?5:4; g.beginPath(); g.moveTo(0,0); g.lineTo(0,-R); g.stroke();
        g.lineWidth=3;
        var br= kind===0?[[.45,.28],[.72,.2]] : kind===1?[[.35,.22],[.6,.32],[.82,.14]] : [[.6,.34]];
        for(var k=0;k<br.length;k++){
          var p=br[k][0]*R, l=br[k][1]*R;
          g.beginPath(); g.moveTo(0,-p); g.lineTo(l*.8,-p-l*.6); g.moveTo(0,-p); g.lineTo(-l*.8,-p-l*.6); g.stroke();
        }
        if(kind===2){ g.beginPath(); g.arc(0,-R*.92,3.2,0,6.2832); g.fillStyle='#fff'; g.fill(); }
        g.restore();
      }
      g.beginPath(); g.arc(0,0,kind===1?6:4.5,0,6.2832); g.fillStyle='#fff'; g.fill();
      return o;
    }
    var SP=[sprite(0),sprite(1),sprite(2)], fl=[];
    var big=Math.min(26,Math.round(W/16)), small=Math.min(60,Math.round(W/8));
    for(var i=0;i<big;i++) fl.push({t:1,k:i%3,x:Math.random()*W,y:Math.random()*H,r:Math.random()*14+11,s:Math.random()*0.55+0.3,d:Math.random()*6.28,w:Math.random()*0.5+0.2,a:Math.random()*6.28,v:(Math.random()-.5)*0.012,o:Math.random()*0.3+0.65});
    for(var i=0;i<small;i++) fl.push({t:0,x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+0.7,s:Math.random()*0.8+0.4,d:Math.random()*6.28,w:Math.random()*0.6+0.2,o:Math.random()*0.4+0.35});
    var t=0, run=true;
    document.addEventListener('visibilitychange',function(){ run=!document.hidden; if(run) loop(); });
    function loop(){
      if(!run) return;
      x.clearRect(0,0,W,H); t+=0.01;
      for(var i=0;i<fl.length;i++){
        var f=fl[i];
        f.y+=f.s*(f.t?0.9+f.r*0.03:1+f.r*0.15); f.x+=Math.sin(t*f.w+f.d)*(f.t?0.7:0.45)+0.1;
        if(f.y>H+30){ f.y=-30; f.x=Math.random()*W; }
        if(f.x>W+30) f.x=-30; if(f.x<-30) f.x=W+30;
        if(f.t){
          f.a+=f.v; x.save(); x.globalAlpha=f.o; x.translate(f.x,f.y); x.rotate(f.a);
          var z=f.r*2; x.drawImage(SP[f.k],-z/2,-z/2,z,z); x.restore();
        }else{
          x.beginPath(); x.arc(f.x,f.y,f.r,0,6.2832);
          x.fillStyle='rgba(235,246,255,'+f.o+')'; x.fill();
        }
      }
      requestAnimationFrame(loop);
    }
    loop();
  }catch(e){}
})();
