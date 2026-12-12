/* Animasyonlar ve canlı denemeler. Hiçbir veri bir yere gönderilmez. */
(()=>{
const az=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ince=matchMedia('(pointer:fine)').matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const bekle=ms=>new Promise(r=>setTimeout(r,ms));
const hex=n=>{const b=new Uint8Array(n);crypto.getRandomValues(b);return Array.from(b,x=>x.toString(16).padStart(2,'0')).join('')};
const KILIT='<svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';

/* 1) Arka plan: yavaşça süzülen, birbirine bağlanan noktalar */
const cv=$('#c');
if(cv&&!az){const cx=cv.getContext('2d');let W,H,P=[],dpr;
  const kur=()=>{dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
    const n=Math.round(Math.min(80,W*H/20000));P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,r:Math.random()*1.4+.4}))};
  let fx=-999,fy=-999;addEventListener('pointermove',e=>{fx=e.clientX;fy=e.clientY},{passive:true});
  const ciz=()=>{if(!document.hidden){cx.clearRect(0,0,W,H);
    for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}
    for(let i=0;i<P.length;i++){const a=P[i];
      for(let j=i+1;j<P.length;j++){const b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);
        if(d<130){cx.strokeStyle='rgba(150,124,255,'+(1-d/130)*.22+')';cx.lineWidth=1;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
      const fd=Math.hypot(a.x-fx,a.y-fy);
      if(fd<170){cx.strokeStyle='rgba(95,212,255,'+(1-fd/170)*.4+')';cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(fx,fy);cx.stroke()}
      cx.fillStyle='rgba(200,190,255,.6)';cx.beginPath();cx.arc(a.x,a.y,a.r,0,7);cx.fill()}}
    requestAnimationFrame(ciz)};
  kur();addEventListener('resize',kur);ciz()}

/* 2) Kaydırınca belirme (kartlar sırayla) */
const rv=$$('.rv');
if('IntersectionObserver' in window&&!az){
  rv.forEach(e=>{const k=[...e.parentElement.children].filter(x=>x.classList.contains('rv'));
    if(e.parentElement.classList.contains('g')||e.parentElement.classList.contains('adim'))e.style.transitionDelay=(k.indexOf(e)%4)*80+'ms'});
  const io=new IntersectionObserver(G=>G.forEach(g=>{if(g.isIntersecting){g.target.classList.add('gor');io.unobserve(g.target)}}),{rootMargin:'0px 0px -8% 0px'});
  rv.forEach(e=>io.observe(e))}else rv.forEach(e=>e.classList.add('gor'));

/* 3) Kartlarda fareyi izleyen ışık */
if(ince)$$('.t,.pn').forEach(el=>el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();
  el.style.setProperty('--x',e.clientX-r.left+'px');el.style.setProperty('--y',e.clientY-r.top+'px')}));

/* 4) Açılıştaki kasa penceresi: fareye göre eğilir */
const kasa=$('#kasa'),sahne=$('.sahne');
if(kasa&&ince&&!az){
  sahne.addEventListener('pointermove',e=>{const r=sahne.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    kasa.style.transform='rotateY('+(x*16)+'deg) rotateX('+(-y*12)+'deg)'});
  sahne.addEventListener('pointerleave',()=>kasa.style.transform='')}

/* 5) Açılıştaki galeri sırayla şifrelenip kilitlenir, sonra yeniden açılır */
const K=$$('#izg .k'),dur=$('#dur');
K.forEach(k=>{k.querySelector('.kl').innerHTML=KILIT});
const karistir=(k,n)=>{const h=k.querySelector('.h');let i=0;const iv=setInterval(()=>{h.textContent=hex(60);if(++i>=n)clearInterval(iv)},55)};
if(K.length&&!az)(async()=>{
  while(true){
    await bekle(1900);
    while(document.hidden)await bekle(500);
    dur.textContent='Şifreleniyor';dur.className='dur kilit';
    for(const k of [...K].sort(()=>Math.random()-.5)){karistir(k,9);k.classList.add('sif');await bekle(120)}
    await bekle(500);dur.textContent='Kilitli';
    await bekle(2600);
    dur.textContent='Açılıyor';
    for(const k of K){k.classList.remove('sif');await bekle(70)}
    await bekle(400);dur.textContent='Açık';dur.className='dur'}})();

/* 6) Deneme: dosyayı kasaya bırak */
const birak=$('#birak'),bos=$('#bos'),D=$$('#dosyalar .dos');
const ekle=d=>{if(d.classList.contains('gitti'))return;d.classList.add('gitti');if(bos)bos.hidden=true;
  if(!birak.querySelector('.bas')){const b=document.createElement('div');b.className='bas';b.innerHTML='<span>Siz görürsünüz</span><span>Diskte görünen</span>';birak.prepend(b)}
  const s=document.createElement('div');s.className='sat';
  const sol=document.createElement('div');sol.className='sol';
  const m=document.createElement('span');m.className='mk '+d.dataset.s;if(d.dataset.s==='s8')m.classList.add('vd');
  const ad=document.createElement('span');ad.textContent=d.dataset.ad+' · '+d.dataset.boy;sol.append(m,ad);
  const sag=document.createElement('div');sag.className='sag';
  const cub=document.createElement('div');cub.className='cub';cub.innerHTML='<i></i>';
  s.append(sol,sag,cub);birak.append(s);
  const son=hex(16)+'.gxf';
  if(az){sag.textContent=son;sag.classList.add('bitti');cub.firstChild.style.width='100%';return}
  let i=0;const iv=setInterval(()=>{sag.textContent=hex(16);if(++i>22){clearInterval(iv);sag.textContent=son;sag.classList.add('bitti')}},55);
  requestAnimationFrame(()=>requestAnimationFrame(()=>cub.firstChild.style.width='100%'))};
D.forEach((d,i)=>{d.addEventListener('click',()=>ekle(d));
  d.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain','gx'+i);e.dataTransfer.effectAllowed='move'})});
if(birak){
  birak.addEventListener('dragover',e=>{e.preventDefault();birak.classList.add('uzr')});
  birak.addEventListener('dragleave',()=>birak.classList.remove('uzr'));
  birak.addEventListener('drop',e=>{e.preventDefault();birak.classList.remove('uzr');
    const v=(e.dataTransfer.getData('text/plain')||'').match(/^gx(\d)$/);if(v&&D[+v[1]])ekle(D[+v[1]])})}
const sif=$('#sifirla');
if(sif)sif.addEventListener('click',()=>{birak.querySelectorAll('.sat,.bas').forEach(x=>x.remove());if(bos)bos.hidden=false;D.forEach(d=>d.classList.remove('gitti'))});

/* 7) Deneme: asıl parola / panik parolası */
const giris=$('#giris'),pbek=$('#pbek'),pdur=$('#pdur'),ekr=$('#ekr'),PB=$$('#panik [data-p]');
const GAL={asil:{s:['s1 fav','s8 vd','s6','s5 fav','s2','s3','s7 fav','s4'],b:'Gerçek galeriniz: favoriler, videolar, tüm anılarınız.'},
  sahte:{s:['s3','s4','s7'],b:'Sahte kasa: yalnızca birkaç sıradan manzara. Başlık ve görünüm aynı.'}};
let mesgul=false;
PB.forEach(b=>b.addEventListener('click',async()=>{if(mesgul)return;mesgul=true;
  PB.forEach(x=>{x.classList.toggle('sec',x===b);x.disabled=true});
  ekr.querySelectorAll('.mi,.bilgi').forEach(x=>x.remove());pbek.hidden=false;
  pdur.textContent='Kilitli';pdur.className='dur kilit';
  giris.textContent='';const im=document.createElement('span');im.className='im';giris.append(im);
  const n=b.dataset.p==='asil'?12:11;
  for(let i=0;i<n;i++){im.before('•');await bekle(az?0:55)}
  pbek.innerHTML='<div><i></i>Argon2id çalışıyor…<br>İki bölme de deneniyor</div>';
  await bekle(az?0:1300);
  pbek.hidden=true;pdur.textContent='Açık';pdur.className='dur';
  const g=GAL[b.dataset.p],mi=document.createElement('div');mi.className='mi';
  g.s.forEach((c,i)=>{const k=document.createElement('div');const p=c.split(' ');k.className='k '+p.slice(1).join(' ');
    k.style.animationDelay=i*60+'ms';const r=document.createElement('div');r.className='r '+p[0];k.append(r);mi.append(k)});
  const bi=document.createElement('div');bi.className='bilgi';bi.textContent=g.b;
  ekr.append(mi,bi);
  PB.forEach(x=>x.disabled=false);mesgul=false}));
})();
