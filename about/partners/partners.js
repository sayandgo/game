{
const L=["en", "pt", "es", "id"],T={"en": "Say&Go partner program", "pt": "Programa de parceiras Say&Go", "es": "Programa de aliadas Say&Go", "id": "Program mitra Say&Go"},N={"en": "Get my link", "pt": "Quero meu link", "es": "Quiero mi enlace", "id": "Minta tautan saya"},M={"en": "mailto:hello@sayandgo.app?subject=Say%26Go%20partner&body=Hi%21%20I%27d%20like%20to%20get%20my%20Say%26Go%20partner%20link.%0D%0AInstagram%20or%20TikTok%20%28link%20or%20%40name%29%3A%0D%0ACountry%3A%0D%0AFollowers%20%28roughly%29%3A%0D%0AName%3A%0D%0A", "pt": "mailto:hello@sayandgo.app?subject=Parceira%20Say%26Go&body=Ol%C3%A1%21%20Quero%20receber%20meu%20link%20de%20parceira%20do%20Say%26Go.%0D%0AInstagram%20ou%20TikTok%20%28link%20ou%20%40nome%29%3A%0D%0APa%C3%ADs%3A%0D%0ASeguidores%20%28aproximadamente%29%3A%0D%0ANome%3A%0D%0A", "es": "mailto:hello@sayandgo.app?subject=Aliada%20Say%26Go&body=%C2%A1Hola%21%20Quiero%20recibir%20mi%20enlace%20de%20aliada%20de%20Say%26Go.%0D%0AInstagram%20o%20TikTok%20%28enlace%20o%20%40nombre%29%3A%0D%0APa%C3%ADs%3A%0D%0ASeguidores%20%28aproximadamente%29%3A%0D%0ANombre%3A%0D%0A", "id": "mailto:hello@sayandgo.app?subject=Mitra%20Say%26Go&body=Halo%21%20Saya%20ingin%20mendapatkan%20tautan%20mitra%20Say%26Go.%0D%0AInstagram%20atau%20TikTok%20%28tautan%20atau%20%40nama%29%3A%0D%0ANegara%3A%0D%0APengikut%20%28kira-kira%29%3A%0D%0ANama%3A%0D%0A"},WB={"en": "Write on WhatsApp", "pt": "Escrever no WhatsApp", "es": "Escribir por WhatsApp", "id": "Tulis lewat WhatsApp"},WU={"en": "https://wa.me/15053136274?text=Hi%21%20I%27d%20like%20to%20get%20my%20Say%26Go%20partner%20link.%0AInstagram%20or%20TikTok%20%28link%20or%20%40name%29%3A%0ACountry%3A%0AFollowers%20%28roughly%29%3A%0AName%3A%0A", "pt": "https://wa.me/15053136274?text=Ol%C3%A1%21%20Quero%20receber%20meu%20link%20de%20parceira%20do%20Say%26Go.%0AInstagram%20ou%20TikTok%20%28link%20ou%20%40nome%29%3A%0APa%C3%ADs%3A%0ASeguidores%20%28aproximadamente%29%3A%0ANome%3A%0A", "es": "https://wa.me/15053136274?text=%C2%A1Hola%21%20Quiero%20recibir%20mi%20enlace%20de%20aliada%20de%20Say%26Go.%0AInstagram%20o%20TikTok%20%28enlace%20o%20%40nombre%29%3A%0APa%C3%ADs%3A%0ASeguidores%20%28aproximadamente%29%3A%0ANombre%3A%0A", "id": "https://wa.me/15053136274?text=Halo%21%20Saya%20ingin%20mendapatkan%20tautan%20mitra%20Say%26Go.%0AInstagram%20atau%20TikTok%20%28tautan%20atau%20%40nama%29%3A%0ANegara%3A%0APengikut%20%28kira-kira%29%3A%0ANama%3A%0A"},PL={"en": "Play the game", "pt": "Jogar", "es": "Jugar", "id": "Main game"},TP={"en": "Back to top", "pt": "Voltar ao topo", "es": "Volver arriba", "id": "Ke atas"};
let cur='en';
const pick=()=>{const h=location.hash.slice(1);if(L.includes(h))return h;try{const s=localStorage.getItem('sg-plang');if(L.includes(s))return s}catch(e){}
 for(const x of navigator.languages||[navigator.language||'en']){const b=String(x).toLowerCase().slice(0,2);if(L.includes(b))return b}return 'en'};
const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0};
const upd=()=>{const d=document.querySelector('.lang[data-l='+cur+']');if(!d)return;const h=d.querySelector('.hero .btns');const past=h&&h.getBoundingClientRect().bottom<0;
 document.body.classList.toggle('mb',(past||innerWidth<=640)&&!vis(d.querySelector('.cta')))};
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);
const bar=document.querySelector('.prog'),tt=document.getElementById('totop');let tk=false;
const sp=()=>{tk=false;const m=document.documentElement.scrollHeight-innerHeight,p=m>0?Math.min(1,scrollY/m):0;if(bar){bar.style.setProperty('--p',p.toFixed(4));bar.style.setProperty('--po',p>.01?1:0)}if(tt)tt.classList.toggle('show',scrollY>innerHeight*1.2)};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(sp)}},{passive:true});sp();
if(tt)tt.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));

const fmt=(v,lg)=>{const c=Math.round(v*100)%100!==0;return 'US$'+v.toLocaleString(lg==='es'?'es-MX':lg,{minimumFractionDigits:c?2:0,maximumFractionDigits:c?2:0})};
const calc=i=>{const n=+i.value,lg=i.dataset.lang,c=i.closest('[data-calc]');c.querySelector('.cn').textContent=n;i.style.setProperty('--p',((n-5)/195*100)+'%');
 c.querySelectorAll('.chips button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===n?'true':'false'));
 c.querySelector('.cm').textContent=fmt(Math.round(n*4.99/2*100)/100,lg);c.querySelector('.cy').textContent=fmt(Math.round(n*4.99/2*12*100)/100,lg)};
document.querySelectorAll('[data-calc] input').forEach(i=>{i.addEventListener('input',()=>calc(i));calc(i);
 i.closest('[data-calc]').querySelectorAll('.chips button').forEach(b=>b.addEventListener('click',()=>{i.value=b.dataset.n;calc(i)}))});
document.querySelectorAll('.copy').forEach(b=>{const t=b.innerHTML;b.addEventListener('click',()=>{const ok=()=>{b.textContent=b.dataset.done;setTimeout(()=>b.innerHTML=t,2000)};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(b.dataset.copy).then(ok,()=>{});else{const r=document.createRange();r.selectNodeContents(b);const sl=getSelection();sl.removeAllRanges();sl.addRange(r);}})});
const MK=["earn", "how", "ideas", "faq"];const sn=document.getElementById('secnav');let mlast=-1;
const menu=l=>{sn.querySelectorAll('a').forEach(a=>{a.href='#m-'+a.dataset.k+'-'+l;a.textContent=a.getAttribute('data-'+l)});mlast=-1};
let mt=false;const mact=()=>{mt=false;const H=Math.max(sn.parentNode.offsetHeight+30,innerHeight*.3);let on=-1;MK.forEach((k,i)=>{const e=document.getElementById('m-'+k+'-'+cur);if(e&&e.getBoundingClientRect().top<=H)on=i});const en=document.getElementById('m-end-'+cur);if(en&&en.getBoundingClientRect().top<=H+80)on=-1;
sn.querySelectorAll('a').forEach((a,i)=>{const w=i===on;a.classList.toggle('on',w);if(w)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
if(on!==mlast){mlast=on;const a=sn.querySelectorAll('a')[on],c=sn.firstChild;if(a&&c&&c.scrollWidth>c.clientWidth)c.scrollTo({left:a.offsetLeft-c.clientWidth/2+a.clientWidth/2,behavior:'smooth'})}};
addEventListener('scroll',()=>{if(!mt){mt=true;requestAnimationFrame(mact)}},{passive:true});
const show=(l,save)=>{document.documentElement.setAttribute('data-l',l);document.querySelectorAll('.lang').forEach(d=>d.style.display=d.dataset.l===l?'block':'none');
 document.documentElement.lang=l==='pt'?'pt-BR':l;document.title=T[l];cur=l;menu(l);
 document.querySelectorAll('[data-set]').forEach(b=>b.dataset.set===l?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 const pf=document.getElementById('mplay');if(pf){pf.href='https://sayandgo.app/?ref='+(window.__sgFrom||('partners-'+l));pf.setAttribute('aria-label',PL[l])}
 if(tt){tt.setAttribute('aria-label',TP[l]);tt.title=TP[l]}const wf=document.getElementById('wfab');if(wf){wf.href=window.__sgFrom?WU[l].replace('text=','text='+encodeURIComponent('Code: '+window.__sgFrom+'\n')):WU[l];wf.setAttribute('aria-label',WB[l]);document.getElementById('wfabl').textContent=WB[l];const mw=document.getElementById('mwa');if(mw){mw.href=wf.href;mw.setAttribute('aria-label',WB[l])}}
 for(const id of ['navc','mbara']){const a=document.getElementById(id);a.textContent=N[l];a.href=window.__sgFrom?WU[l].replace('text=','text='+encodeURIComponent('Code: '+window.__sgFrom+'\n')):WU[l]}upd();
 if(save){try{localStorage.setItem('sg-plang',l)}catch(e){}}};
document.querySelectorAll('[data-set]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();history.replaceState(null,'','#'+b.dataset.set);show(b.dataset.set,true);scrollTo(0,0)}));
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(L.includes(h))show(h,true)});
show(pick(),false);if(L.includes(location.hash.slice(1)))scrollTo(0,0);
const vids=()=>[...document.querySelectorAll('video.hv')];
const stopAll=(keep)=>vids().forEach(v=>{if(v!==keep)v.pause()});
const sync=v=>{const ph=v.parentElement,b=ph.querySelector('.snd');ph.classList.toggle('playing',!v.paused);if(b){const on=!v.muted;b.setAttribute('aria-pressed',on?'true':'false');b.setAttribute('aria-label',on?b.dataset.off:b.dataset.on)}};
vids().forEach(v=>{['play','pause','volumechange'].forEach(e=>v.addEventListener(e,()=>sync(v)));v.addEventListener('click',()=>{if(!v.paused)v.pause()})});
document.querySelectorAll('.vplay').forEach(b=>b.addEventListener('click',()=>{const v=b.parentElement.querySelector('video');stopAll(v);v.muted=false;v.volume=1;v.play().catch(()=>{})}));
document.querySelectorAll('.snd').forEach(b=>b.addEventListener('click',()=>{const v=b.parentElement.querySelector('video');v.muted=!v.muted}));
const quiet=()=>setTimeout(()=>{stopAll();vids().forEach(v=>{v.muted=true;sync(v)})},0);
document.querySelectorAll('[data-set]').forEach(b=>b.addEventListener('click',quiet));addEventListener('hashchange',quiet);
}
(function(){
 var code=null;try{var u=new URL(location.href),f=(u.searchParams.get('from')||'').toLowerCase();
  if(/^[a-z0-9-]{1,24}$/.test(f))code=f;
  if(u.searchParams.has('from')){u.searchParams.delete('from');history.replaceState(null,'',u.pathname+u.search+u.hash);}}catch(e){}
 if(!code){try{var k=sessionStorage.getItem('sg-from');if(k&&/^[a-z0-9-]{1,24}$/.test(k))code=k;}catch(e){}}
 if(code){try{sessionStorage.setItem('sg-from',code);}catch(e){}
  document.querySelectorAll('a[href^="https://sayandgo.app/?ref=partners-"]').forEach(function(a){a.href='https://sayandgo.app/?ref='+code;});
  document.querySelectorAll('a[href^="mailto:"]').forEach(function(a){var h=a.getAttribute('href');if(h.indexOf('body=')>0&&h.indexOf('Code%3A')<0)a.setAttribute('href',h.replace('body=','body='+encodeURIComponent('Code: '+code+'\r\n')));});}
 if(code){document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function(a){var h=a.getAttribute('href');if(h.indexOf('text=')>0&&h.indexOf('Code%3A')<0)a.setAttribute('href',h.replace('text=','text='+encodeURIComponent('Code: '+code+'\n')));});}
 window.__sgFrom=code;
 if(location.hostname!=='sayandgo.app')return;
 var U='https://sayandgo.goatcounter.com/count';
 function hit(q){var u=U+'?'+q+'&rnd='+Math.random().toString(36).slice(2);
  try{if(window.fetch){fetch(u,{mode:'no-cors',keepalive:true,credentials:'omit'}).catch(function(){});return;}}catch(e){}
  var i=new Image();i.src=u;}
 hit('p='+encodeURIComponent(location.pathname));
 if(code){var seen=null;try{seen=localStorage.getItem('sg-from-seen-'+code);}catch(e){}
  if(!seen){hit('p='+encodeURIComponent('partners-from-'+code)+'&e=true');try{localStorage.setItem('sg-from-seen-'+code,'1');}catch(e){}}}
 document.addEventListener('click',function(e){var vb=e.target.closest&&e.target.closest('.vplay');if(vb)hit('p='+encodeURIComponent(code?'partners-video-play-'+code:'partners-video-play')+'&e=true');var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
  var h=a.getAttribute('href')||'';
  if(h.indexOf('https://sayandgo.app/?ref=')===0)hit('p='+encodeURIComponent(code?'play-from-partners-'+code:'play-from-partners-'+(document.documentElement.lang||'en').slice(0,2))+'&e=true');
  else if(h.indexOf('https://chat.whatsapp.com/')===0||h.indexOf('https://wa.me/')===0)hit('p='+encodeURIComponent(code?'wa-from-partners-'+code:'wa-from-partners')+'&e=true');
  else if(h.indexOf('mailto:')===0)hit('p='+encodeURIComponent(code?'mail-from-partners-'+code:'mail-from-partners')+'&e=true');},true);
})();
