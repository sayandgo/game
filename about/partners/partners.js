{
const L=["en", "pt", "es", "id"],T={"en": "Say&Go partner program", "pt": "Programa de parceiras Say&Go", "es": "Programa de aliadas Say&Go", "id": "Program mitra Say&Go"},N={"en": "Get my link", "pt": "Quero meu link", "es": "Quiero mi enlace", "id": "Minta tautan saya"},M={"en": "mailto:hello@sayandgo.app?subject=Say%26Go%20partner&body=Instagram%20or%20TikTok%3A%0D%0ACountry%3A%0D%0AFollowers%3A%0D%0A", "pt": "mailto:hello@sayandgo.app?subject=Parceira%20Say%26Go&body=Instagram%20ou%20TikTok%3A%0D%0APa%C3%ADs%3A%0D%0ASeguidores%3A%0D%0A", "es": "mailto:hello@sayandgo.app?subject=Aliada%20Say%26Go&body=Instagram%20o%20TikTok%3A%0D%0APa%C3%ADs%3A%0D%0ASeguidores%3A%0D%0A", "id": "mailto:hello@sayandgo.app?subject=Mitra%20Say%26Go&body=Instagram%20atau%20TikTok%3A%0D%0ANegara%3A%0D%0APengikut%3A%0D%0A"},WB={"en": "Write on WhatsApp", "pt": "Escrever no WhatsApp", "es": "Escribir por WhatsApp", "id": "Tulis lewat WhatsApp"};
let cur='en';
const pick=()=>{const h=location.hash.slice(1);if(L.includes(h))return h;try{const s=localStorage.getItem('sg-plang');if(L.includes(s))return s}catch(e){}
 for(const x of navigator.languages||[navigator.language||'en']){const b=String(x).toLowerCase().slice(0,2);if(L.includes(b))return b}return 'en'};
const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0};
const upd=()=>{const d=document.querySelector('.lang[data-l='+cur+']');if(!d)return;const h=d.querySelector('.hero .btns');const past=h&&h.getBoundingClientRect().bottom<0;
 document.body.classList.toggle('mb',past&&!vis(d.querySelector('.cta')))};
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);
const fmt=(v,lg)=>{const c=Math.round(v*100)%100!==0;return 'US$'+v.toLocaleString(lg==='es'?'es-MX':lg,{minimumFractionDigits:c?2:0,maximumFractionDigits:c?2:0})};
const calc=i=>{const n=+i.value,lg=i.dataset.lang,c=i.closest('[data-calc]');c.querySelector('.cn').textContent=n;i.style.setProperty('--p',((n-5)/195*100)+'%');
 c.querySelectorAll('.chips button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===n?'true':'false'));
 c.querySelector('.cm').textContent=fmt(Math.round(n*4.99/2*100)/100,lg);c.querySelector('.cy').textContent=fmt(Math.round(n*4.99/2*12*100)/100,lg)};
document.querySelectorAll('[data-calc] input').forEach(i=>{i.addEventListener('input',()=>calc(i));calc(i);
 i.closest('[data-calc]').querySelectorAll('.chips button').forEach(b=>b.addEventListener('click',()=>{i.value=b.dataset.n;calc(i)}))});
document.querySelectorAll('.copy').forEach(b=>{const t=b.textContent;b.addEventListener('click',()=>{const ok=()=>{b.textContent=b.dataset.done;setTimeout(()=>b.textContent=t,2000)};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(b.dataset.copy).then(ok,()=>{});else{const r=document.createRange();r.selectNodeContents(b.previousElementSibling);const sl=getSelection();sl.removeAllRanges();sl.addRange(r);}})});
const show=(l,save)=>{document.documentElement.setAttribute('data-l',l);document.querySelectorAll('.lang').forEach(d=>d.style.display=d.dataset.l===l?'block':'none');
 document.documentElement.lang=l==='pt'?'pt-BR':l;document.title=T[l];cur=l;
 document.querySelectorAll('[data-set]').forEach(b=>b.dataset.set===l?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 const wf=document.getElementById('wfab');if(wf){wf.setAttribute('aria-label',WB[l]);document.getElementById('wfabl').textContent=WB[l]}
 for(const id of ['navc','mbara']){const a=document.getElementById(id);a.textContent=N[l];a.href=M[l]}upd();
 if(save){try{localStorage.setItem('sg-plang',l)}catch(e){}}};
document.querySelectorAll('[data-set]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();history.replaceState(null,'','#'+b.dataset.set);show(b.dataset.set,true);scrollTo(0,0)}));
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(L.includes(h))show(h,true)});
show(pick(),false);if(L.includes(location.hash.slice(1)))scrollTo(0,0);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches||(navigator.connection&&navigator.connection.saveData);
const playV=()=>{document.querySelectorAll('video.hv').forEach(v=>{const on=v.closest('.lang').style.display!=='none';if(on&&!calm){v.play().catch(()=>{})}else v.pause()})};
playV();document.querySelectorAll('[data-set]').forEach(b=>b.addEventListener('click',()=>setTimeout(playV,0)));addEventListener('hashchange',()=>setTimeout(playV,0));
}
(function(){if(location.hostname!=='sayandgo.app')return;
 var U='https://sayandgo.goatcounter.com/count';
 function hit(q){var u=U+'?'+q+'&rnd='+Math.random().toString(36).slice(2);
  try{if(window.fetch){fetch(u,{mode:'no-cors',keepalive:true,credentials:'omit'}).catch(function(){});return;}}catch(e){}
  var i=new Image();i.src=u;}
 hit('p='+encodeURIComponent(location.pathname));
 document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
  var h=a.getAttribute('href')||'';
  if(h.indexOf('https://sayandgo.app/?ref=partners-')===0)hit('p='+encodeURIComponent('play-from-partners-'+(document.documentElement.lang||'en').slice(0,2))+'&e=true');
  else if(h.indexOf('https://chat.whatsapp.com/')===0||h.indexOf('https://wa.me/')===0)hit('p='+encodeURIComponent('wa-from-partners')+'&e=true');
  else if(h.indexOf('mailto:')===0)hit('p='+encodeURIComponent('mail-from-partners')+'&e=true');},true);
})();
