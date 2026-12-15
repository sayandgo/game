{
const L=["en", "pt", "es", "id"],T={"en": "Say&Go for schools: Holiday English Challenge", "pt": "Say&Go para escolas: Desafio de Férias em Inglês", "es": "Say&Go para escuelas: Desafío de Inglés en Vacaciones", "id": "Say&Go untuk sekolah: Tantangan Bahasa Inggris Liburan"},NAV={"en": "Reserve places", "pt": "Reservar vagas", "es": "Reservar lugares", "id": "Pesan tempat"},CTA={"en": "Reserve", "pt": "Reservar", "es": "Reservar", "id": "Pesan"},WAB={"en": "Write on WhatsApp", "pt": "Escrever no WhatsApp", "es": "Escribir por WhatsApp", "id": "Tulis lewat WhatsApp"},WAU={"en": "https://wa.me/15053136274?text=Hi%21%20We%27d%20like%20to%20reserve%20places%20in%20the%20Holiday%20English%20Challenge%20for%20our%20school.%0ASchool%3A%0ACity%20and%20country%3A%0ANumber%20of%20children%20and%20their%20ages%3A%0AMy%20name%20and%20role%3A%0A", "pt": "https://wa.me/15053136274?text=Ol%C3%A1%21%20Gostar%C3%ADamos%20de%20reservar%20vagas%20no%20Desafio%20de%20F%C3%A9rias%20em%20Ingl%C3%AAs%20para%20a%20nossa%20escola.%0AEscola%3A%0ACidade%20e%20pa%C3%ADs%3A%0AN%C3%BAmero%20de%20crian%C3%A7as%20e%20idades%3A%0AMeu%20nome%20e%20cargo%3A%0A", "es": "https://wa.me/15053136274?text=%C2%A1Hola%21%20Nos%20gustar%C3%ADa%20reservar%20lugares%20en%20el%20Desaf%C3%ADo%20de%20Ingl%C3%A9s%20de%20Vacaciones%20para%20nuestra%20escuela.%0AEscuela%3A%0ACiudad%20y%20pa%C3%ADs%3A%0AN%C3%BAmero%20de%20ni%C3%B1os%20y%20edades%3A%0AMi%20nombre%20y%20cargo%3A%0A", "id": "https://wa.me/15053136274?text=Halo%21%20Kami%20ingin%20memesan%20tempat%20di%20Tantangan%20Bahasa%20Inggris%20Liburan%20untuk%20sekolah%20kami.%0ASekolah%3A%0AKota%20dan%20negara%3A%0AJumlah%20anak%20dan%20usia%3A%0ANama%20dan%20jabatan%20saya%3A%0A"},CTA2={"en": "Try the game first", "pt": "Experimentar o jogo", "es": "Probar el juego", "id": "Coba game-nya dulu"},TOP={"en": "Back to top", "pt": "Voltar ao topo", "es": "Volver arriba", "id": "Ke atas"};let cur='en';
const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
const upd=()=>{const d=document.querySelector('.lang[data-l="'+cur+'"]');if(!d)return;const h=d.querySelector('.hero');
 const past=(h&&h.getBoundingClientRect().bottom<0)||innerWidth<=640;const hide=vis(d.querySelector('.ticket'))||vis(d.querySelector('.end'));document.body.classList.toggle('atend',vis(d.querySelector('.end')));
 document.body.classList.toggle('mb',past&&!hide)};
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);
const bar=document.querySelector('.prog'),tt=document.getElementById('totop');let tk=false;
const sp=()=>{tk=false;const m=document.documentElement.scrollHeight-innerHeight,p=m>0?Math.min(1,scrollY/m):0;if(bar){bar.style.setProperty('--p',p.toFixed(4));bar.style.setProperty('--po',p>.01?1:0)}if(tt)tt.classList.toggle('show',scrollY>innerHeight*1.2)};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(sp)}},{passive:true});sp();
if(tt)tt.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));

const pick=()=>{const h=location.hash.slice(1);if(L.includes(h))return h;try{const s=localStorage.getItem('sg-lang');if(L.includes(s))return s}catch(e){}
 for(const x of navigator.languages||[navigator.language||'en']){const b=String(x).toLowerCase().slice(0,2);if(L.includes(b))return b}return 'en'};
const MK=["how", "fam", "offer", "faq"];const sn=document.getElementById('secnav');let mlast=-1;
const menu=l=>{sn.querySelectorAll('a').forEach(a=>{a.href='#m-'+a.dataset.k+'-'+l;a.textContent=a.getAttribute('data-'+l)});mlast=-1};
let mt=false;const mact=()=>{mt=false;const H=Math.max(sn.parentNode.offsetHeight+30,innerHeight*.3);let on=-1;MK.forEach((k,i)=>{const e=document.getElementById('m-'+k+'-'+cur);if(e&&e.getBoundingClientRect().top<=H)on=i});const en=document.getElementById('m-end-'+cur);if(en&&en.getBoundingClientRect().top<=H+80)on=-1;
sn.querySelectorAll('a').forEach((a,i)=>{const w=i===on;a.classList.toggle('on',w);if(w)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
if(on!==mlast){mlast=on;const a=sn.querySelectorAll('a')[on],c=sn.firstChild;if(a&&c&&c.scrollWidth>c.clientWidth)c.scrollTo({left:a.offsetLeft-c.clientWidth/2+a.clientWidth/2,behavior:'smooth'})}};
addEventListener('scroll',()=>{if(!mt){mt=true;requestAnimationFrame(mact)}},{passive:true});
const show=(l,save)=>{document.querySelectorAll('.lang').forEach(d=>d.style.display=d.dataset.l===l?'block':'none');
 document.documentElement.lang=l==='pt'?'pt-BR':l;document.title=T[l];
 document.querySelectorAll('[data-set]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.set===l));
 const n=document.getElementById('navc');n.textContent=NAV[l];n.href='#offer-'+l;
 const m=document.getElementById('mbara');m.textContent=CTA[l];m.href='#offer-'+l;const pf=document.getElementById('mplay');if(pf){pf.href='https://sayandgo.app/?ref=schools-'+l;pf.setAttribute('aria-label',CTA2[l])}cur=l;menu(l);upd();
 if(tt){tt.setAttribute('aria-label',TOP[l]);tt.title=TOP[l]}const wf=document.getElementById('wfab');if(wf){wf.href=WAU[l];wf.setAttribute('aria-label',WAB[l]);document.getElementById('wfabl').textContent=WAB[l];const mw=document.getElementById('mwa');if(mw){mw.href=WAU[l];mw.setAttribute('aria-label',WAB[l])}}
 if(save){try{localStorage.setItem('sg-lang',l)}catch(e){}}};
document.querySelectorAll('[data-set]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.set,true)));
document.querySelectorAll('[data-g]').forEach(b=>b.addEventListener('click',()=>document.getElementById('g-'+b.dataset.g).showModal()));
document.querySelectorAll('[data-x]').forEach(b=>b.addEventListener('click',()=>document.getElementById('g-'+b.dataset.x).close()));
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(L.includes(h))show(h,true)});
show(pick(),false);
}
(function(){if(location.hostname!=='sayandgo.app')return;
 var U='https://sayandgo.goatcounter.com/count';
 function hit(q){var u=U+'?'+q+'&rnd='+Math.random().toString(36).slice(2);
  try{if(window.fetch){fetch(u,{mode:'no-cors',keepalive:true,credentials:'omit'}).catch(function(){});return;}}catch(e){}
  var i=new Image();i.src=u;}
 hit('p='+encodeURIComponent(location.pathname));
 document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
  var h=a.getAttribute('href')||'';
  if(h.indexOf('https://sayandgo.app/?ref=schools-')===0)hit('p='+encodeURIComponent('play-from-schools-'+(document.documentElement.lang||'en').slice(0,2))+'&e=true');
  else if(h.indexOf('https://wa.me/')===0||h.indexOf('https://chat.whatsapp.com/')===0)hit('p='+encodeURIComponent('wa-from-schools')+'&e=true');
  else if(h.indexOf('mailto:')===0)hit('p='+encodeURIComponent('mail-from-schools')+'&e=true');},true);
})();
