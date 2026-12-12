/* İndirme düğmeleri (veri.js) ve güncelleme yazıları (posts/1.txt, 2.txt ...) */
(()=>{const S=window.SITE||{},q=s=>document.querySelectorAll(s);
const indir=(S.indir||'').trim();
q('[data-indir]').forEach(a=>{
  if(indir){a.href=indir;if(/^https?:/i.test(indir))a.rel='noopener'}
  else{/* indirme adresi yoksa düğme "Yakında" olur */
    a.removeAttribute('href');a.setAttribute('aria-disabled','true');const s=a.querySelector('[data-surum]');if(s)s.remove();
    [...a.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim()).forEach((n,i)=>n.textContent=i?'':'Yakında')}});
q('[data-boyut]').forEach(e=>{if(S.boyut){e.textContent=' · '+S.boyut;e.hidden=false}});
const vt=S.virustotal||(/^[a-f0-9]{64}$/i.test(S.sha256||'')?'https://www.virustotal.com/gui/file/'+S.sha256.toLowerCase():'');
q('[data-vt]').forEach(a=>{if(vt){a.href=vt;a.target='_blank';a.rel='noopener noreferrer'}else a.hidden=true});
q('[data-yil]').forEach(e=>e.textContent=new Date().getFullYear());
const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
/* **kalın** ve [bağlantı](adres) desteği; metin her zaman textContent ile eklenir */
const inl=(el,s)=>s.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).forEach(p=>{
  const b=p.match(/^\*\*([^*]+)\*\*$/),l=p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
  if(b)el.append(mk('strong','',b[1]));
  else if(l&&/^(https?:\/\/|\.{0,2}\/|#)/.test(l[2])){const a=mk('a','',l[1]);a.href=l[2];el.append(a)}
  else if(p)el.append(p)});
const ayir=t=>{const L=t.replace(/\r/g,'').replace(/^﻿/,'').split('\n'),f={};let i=0;
  for(;i<L.length;i++){const l=L[i].trim();if(l==='---')continue;if(!l){if(f.surum)break;continue}
    const m=l.match(/^(surum|tarih|baslik)\s*:\s*(.*)$/i);if(m)f[m[1].toLowerCase()]=m[2];else break}
  f.govde=L.slice(i).join('\n');return f.surum&&f.baslik?f:null};
const yukle=async()=>{const o=[];
  for(let s=1;s<200;s++){
    const t=await fetch('posts/'+s+'.txt',{cache:'no-cache'}).then(x=>x.ok?x.text():null).catch(()=>null);
    if(t===null)break;const f=ayir(t);if(f)o.push(f)}
  return o.reverse()};
const sur=s=>(/^\d{4}[.\-/]/.test(s)?'':'v')+s;
const goster=(el,f,hb)=>{const a=mk('article','t u'),h=mk('header'),dt=new Date(f.tarih);
  h.append(mk('span','v',sur(f.surum)),mk(hb,'',f.baslik));
  if(!isNaN(dt)){const d=mk('time','',dt.toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'}));d.dateTime=f.tarih;h.append(d)}
  a.append(h);let ul=null;
  (f.govde||'').split('\n').forEach(l=>{l=l.trim();
    if(!l){ul=null;return}
    if(/^[-*] /.test(l)){if(!ul){ul=mk('ul');a.append(ul)}const li=mk('li');inl(li,l.slice(2));ul.append(li)}
    else{ul=null;const p=mk('p');inl(p,l);a.append(p)}});
  el.append(a)};
const els=q('[data-liste]');
if(els.length)yukle().then(L=>{
  if(L[0])q('[data-surum]').forEach(e=>{e.textContent='· '+sur(L[0].surum);e.hidden=false});
  els.forEach(el=>{const hb=el.closest('#son')?'h3':'h2';
    L.slice(0,+el.dataset.liste||99).forEach(f=>goster(el,f,hb));
    if(!L.length)el.textContent=location.protocol==='file:'?'Yerel önizlemede yazılar görünmez, site yayınlanınca görünür.':'Henüz güncelleme yok.'})});
})();
