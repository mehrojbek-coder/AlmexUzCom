/* Kozyol (4 kartali): o'yin qoidalari. Ekranga bog'liq emas, keyin serverda ham shu fayl ishlaydi.
   Karta: mast + qiymat, masalan "H10", "SA". Mastlar: S qarg'a, C chillik, D g'isht, H toppon. */
(function(ildiz){
  const MAST=["S","C","D","H"], KUCH=["6","7","8","9","J","Q","K","10","A"];
  const OCHKO={J:2,Q:3,K:4,"10":10,A:11}, TOLA=4, CHEGARA=12;
  const mast=k=>k[0], qiy=k=>k.slice(1), kuch=k=>KUCH.indexOf(qiy(k)), ochko=k=>OCHKO[qiy(k)]||0;
  const jam=a=>a.reduce((s,k)=>s+ochko(k),0);
  const taraf=(o,p)=>o.n===4?p%2:p;
  const tarafSoni=n=>n===4?2:n;
  function aralash(a,r){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
  const uradi=(a,b,kz)=>mast(a)===mast(b)?kuch(a)>kuch(b):mast(a)===kz;

  // "mening" kartalarim "stol"dagilarning har birini ura oladimi; ura olsa stol tartibida qaytaradi
  function juftla(mening,stol,kz){
    if(mening.length!==stol.length) return null;
    const band=new Set(), nat=[];
    return (function q(i){
      if(i===stol.length) return true;
      for(const k of mening) if(!band.has(k)&&uradi(k,stol[i],kz)){ band.add(k); nat[i]=k; if(q(i+1)) return true; band.delete(k); }
      return false;
    })(0)?nat:null;
  }
  function toplam(a,k){ // k tadan barcha tanlovlar
    const n=[]; (function q(i,t){ if(t.length===k){ n.push(t); return; } for(let j=i;j<a.length;j++) q(j+1,[...t,a[j]]); })(0,[]); return n;
  }
  const birMast=a=>a.length>0&&a.every(k=>mast(k)===mast(a[0]));

  function yangi(n,r=Math.random){
    if(![2,3,4].includes(n)) throw Error("2-4 kishi");
    const o={n,jarima:Array(tarafSoni(n)).fill(0),qol:0,boshlovchi:Math.floor(r()*n)};
    return suz(o,r);
  }
  function suz(o,r=Math.random){
    const k=aralash(MAST.flatMap(m=>KUCH.map(q=>m+q)),r);
    o.qol++; o.qollar=Array.from({length:o.n},()=>[]);
    for(let i=0;i<TOLA;i++) for(let p=0;p<o.n;p++) o.qollar[p].push(k.pop());
    o.koloda=k; o.kozirKarta=k[0]; o.kozir=mast(k[0]);          // ochilgan karta koloda tagida, oxirida olinadi
    o.navbat=o.yuruvchi=o.boshlovchi; o.stol=[]; o.eng=-1;
    o.yigilgan=Array.from({length:tarafSoni(o.n)},()=>[]); o.olgan=Array(tarafSoni(o.n)).fill(0);
    o.korilgan=[]; o.natija=null; o.tugadi=false;
    return o;
  }
  function chiqar(o,p,k){
    const q=o.qollar[p]; if(new Set(k).size!==k.length||!k.every(x=>q.includes(x))) throw Error("bunday karta yo'q");
    o.qollar[p]=q.filter(x=>!k.includes(x));
  }
  function yur(o,p,k){
    if(o.tugadi||o.stol.length||p!==o.navbat) throw Error("navbat emas");
    if(!birMast(k)) throw Error("bir mastdan bo'lsin");
    chiqar(o,p,k); o.stol=[{p,k:[...k],urdi:true}]; o.eng=0; o.korilgan.push(...k); o.navbat=(p+1)%o.n;
  }
  function javob(o,p,k,ur){
    if(o.tugadi||!o.stol.length||o.stol.length>=o.n||p!==o.navbat) throw Error("navbat emas");
    const e=o.stol[o.eng].k; if(k.length!==e.length) throw Error("karta soni mos emas");
    let t=[...k];
    if(ur){ t=juftla(k,e,o.kozir); if(!t) throw Error("ura olmaydi"); }
    chiqar(o,p,k); o.stol.push({p,k:t,urdi:!!ur}); if(ur){ o.eng=o.stol.length-1; o.korilgan.push(...t); }
    o.navbat=(p+1)%o.n;
  }
  function yig(o){
    if(o.stol.length!==o.n) throw Error("hali tugamagan");
    const g=o.stol[o.eng].p, t=taraf(o,g);
    o.yigilgan[t].push(...o.stol.flatMap(x=>x.k)); o.olgan[t]++; o.stol=[]; o.eng=-1;
    while(o.koloda.length&&o.qollar[g].length<TOLA) for(let i=0;i<o.n&&o.koloda.length;i++) o.qollar[(g+i)%o.n].push(o.koloda.pop());
    o.navbat=o.yuruvchi=g;
    if(o.qollar.every(q=>!q.length)) hisobla(o,g);
    return g;
  }
  // yutqazganga: 30 va undan ko'p 2, 30 dan kam 4, umuman ololmasa 6
  const jarima=(och,olgan)=>olgan===0?6:och<30?4:2;
  function hisobla(o,oxirgi){
    const och=o.yigilgan.map(jam), eng=Math.min(...och), teng=och.every(x=>x===och[0]);
    const j=och.map((x,t)=>!teng&&x===eng?jarima(x,o.olgan[t]):0);
    j.forEach((x,t)=>o.jarima[t]+=x);
    o.natija={och,jarima:j}; o.tugadi=true; o.boshlovchi=oxirgi;
  }
  const kozyollar=o=>o.jarima.map((x,t)=>x>=CHEGARA?t:-1).filter(t=>t>=0);

  // molodka: qo'lida 4 ta bir xil mast bor odam navbatsiz yuradi; yuruvchiga yaqini birinchi
  function molodka(o){
    if(o.tugadi||o.stol.length) return -1;
    const bor=p=>o.qollar[p].length===TOLA&&birMast(o.qollar[p]);
    if(bor(o.navbat)) return -1;
    for(let i=1;i<o.n;i++){ const p=(o.navbat+i)%o.n; if(bor(p)) return p; }
    return -1;
  }
  function molodkaYur(o,p){ if(molodka(o)!==p) throw Error("molodka emas"); o.navbat=o.yuruvchi=p; yur(o,p,[...o.qollar[p]]); }

  /* Bot: faqat o'z qo'lini va ochiq tushgan kartalarni biladi. Boshqalarning qo'lini taxminiy suzib ko'radi. */
  function bot(o,p,r=Math.random){
    const meniki=o.qollar[p], kz=o.kozir, T=taraf(o,p);
    const bil=new Set([...meniki,...o.korilgan]), nomalum=MAST.flatMap(m=>KUCH.map(q=>m+q)).filter(k=>!bil.has(k));
    const saqla=k=>(mast(k)===kz?3.5+kuch(k)*.55:kuch(k)>=7?2.2:kuch(k)*.12);   // kartani qo'lda ushlab turish qadri
    const ushlaydi=(k,kimlar)=>{                                                   // shu kartalar oxirigacha turib berishi ehtimoli
      const raqib=kimlar.filter(x=>taraf(o,x)!==T); if(!raqib.length) return 1;
      let ok=0; const N=36;
      for(let i=0;i<N;i++){
        const h=aralash([...nomalum],r); let j=0;
        if(!raqib.some(x=>{ const q=h.slice(j,j+=o.qollar[x].length); return toplam(q,k.length).some(t=>juftla(t,k,kz)); })) ok++;
      }
      return ok/N;
    };
    const keyin=[]; for(let i=1;i<o.n-o.stol.length;i++) keyin.push((p+i)%o.n);
    let eng=null; const sina=(b,x)=>{ b+=r()*.4; if(!eng||b>eng.b) eng={b,...x}; };
    if(!o.stol.length){
      for(const m of MAST){ const q=meniki.filter(k=>mast(k)===m);
        for(let s=1;s<=q.length;s++) for(const k of toplam(q,s)){
          const e=ushlaydi(k,keyin), tik=jam(k)+2.6*s*(o.n-1);
          sina((2*e-1)*tik-k.reduce((a,x)=>a+saqla(x),0),{k});
        } }
      return {tur:"yur",k:eng.k};
    }
    const e=o.stol[o.eng], s=e.k.length, tik=o.stol.reduce((a,x)=>a+(x.urdi?jam(x.k):1.5*s),0)+2*s*keyin.length;
    const bizniki=taraf(o,e.p)===T, tur=bizniki?ushlaydi(e.k,keyin):0;
    for(const k of toplam(meniki,s)){
      const q=k.reduce((a,x)=>a+saqla(x),0), jm=tik+jam(k);
      const yut=bizniki?tur:keyin.some(x=>taraf(o,x)===T)?.3:0;
      sina((2*yut-1)*jm-q,{k,ur:false});
      if(juftla(k,e.k,kz)) sina((2*ushlaydi(k,keyin)-1)*jm-q,{k,ur:true});
    }
    return {tur:"javob",k:eng.k,ur:eng.ur};
  }
  function botYur(o,p,r){ const b=bot(o,p,r); b.tur==="yur"?yur(o,p,b.k):javob(o,p,b.k,b.ur); return b; }

  const api={MAST,KUCH,CHEGARA,mast,qiy,kuch,ochko,jam,taraf,uradi,juftla,toplam,birMast,yangi,suz,yur,javob,yig,jarima,hisobla,kozyollar,molodka,molodkaYur,bot,botYur};
  if(typeof module!=="undefined"&&module.exports) module.exports=api; else ildiz.Kozyol=api;
})(typeof self!=="undefined"?self:this);
