{
const L=["en", "pt", "id"],T={"en": "Say&Go posters: let every child speak English", "pt": "Cartazes Say&Go: toda criança falando inglês", "id": "Poster Say&Go: ajak semua anak berbicara bahasa Inggris"},NAV={"en": "Get a poster", "pt": "Quero o cartaz", "id": "Dapatkan poster"},CTA={"en": "Get a poster", "pt": "Quero o cartaz", "id": "Dapatkan poster"},WAB={"en": "Write on WhatsApp", "pt": "Escrever no WhatsApp", "id": "Tulis lewat WhatsApp"},WAU={"en": "https://wa.me/15053136274?text=Hi%21%20We%27d%20like%20a%20free%20Say%26Go%20poster%20for%20our%20place.%0APlace%20%28clinic%2C%20school%2C%20camp%2C%20club...%29%3A%0ACity%20and%20country%3A%0ALanguage%20for%20the%20poster%3A%0AMy%20name%20and%20role%3A%0A", "pt": "https://wa.me/15053136274?text=Ol%C3%A1%21%20Queremos%20um%20cartaz%20gr%C3%A1tis%20do%20Say%26Go%20para%20o%20nosso%20espa%C3%A7o.%0AEspa%C3%A7o%20%28cl%C3%ADnica%2C%20escola%2C%20col%C3%B4nia%2C%20clube...%29%3A%0ACidade%20e%20pa%C3%ADs%3A%0AIdioma%20do%20cartaz%3A%0AMeu%20nome%20e%20cargo%3A%0A", "id": "https://wa.me/15053136274?text=Halo%21%20Kami%20ingin%20poster%20Say%26Go%20gratis%20untuk%20tempat%20kami.%0ATempat%20%28klinik%2C%20sekolah%2C%20kamp%2C%20klub...%29%3A%0AKota%20dan%20negara%3A%0ABahasa%20poster%3A%0ANama%20dan%20jabatan%20saya%3A%0A"},CTA2={"en": "Try the game first", "pt": "Experimente o jogo antes", "id": "Coba gamenya dulu"},TOP={"en": "Back to top", "pt": "Voltar ao topo", "id": "Ke atas"};let cur='en';
const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
const upd=()=>{const d=document.querySelector('.lang[data-l="'+cur+'"]');if(!d)return;const h=d.querySelector('.hero');
 const past=(h&&h.getBoundingClientRect().bottom<0)||innerWidth<=640;const hide=vis(d.querySelector('.end'));document.body.classList.toggle('atend',vis(d.querySelector('.end')));
 document.body.classList.toggle('mb',past&&!hide)};
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);
const bar=document.querySelector('.prog'),tt=document.getElementById('totop');let tk=false;
const sp=()=>{tk=false;const m=document.documentElement.scrollHeight-innerHeight,p=m>0?Math.min(1,scrollY/m):0;if(bar){bar.style.setProperty('--p',p.toFixed(4));bar.style.setProperty('--po',p>.01?1:0)}if(tt)tt.classList.toggle('show',scrollY>innerHeight*1.2)};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(sp)}},{passive:true});sp();
if(tt)tt.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));

const pick=()=>{const h=location.hash.slice(1);if(L.includes(h))return h;try{const s=localStorage.getItem('sg-lang');if(L.includes(s))return s}catch(e){}
 for(const x of navigator.languages||[navigator.language||'en']){const b=String(x).toLowerCase().slice(0,2);if(L.includes(b))return b}return 'en'};
const MK=["how", "get", "dl", "faq"];const sn=document.getElementById('secnav');let mlast=-1;
const menu=l=>{sn.querySelectorAll('a').forEach(a=>{a.href='#m-'+a.dataset.k+'-'+l;a.textContent=a.getAttribute('data-'+l)});mlast=-1};
let mt=false;const mact=()=>{mt=false;const H=Math.max(sn.parentNode.offsetHeight+30,innerHeight*.3);let on=-1;MK.forEach((k,i)=>{const e=document.getElementById('m-'+k+'-'+cur);if(e&&e.getBoundingClientRect().top<=H)on=i});const en=document.getElementById('m-end-'+cur);if(en&&en.getBoundingClientRect().top<=H+80)on=-1;
sn.querySelectorAll('a').forEach((a,i)=>{const w=i===on;a.classList.toggle('on',w);if(w)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
if(on!==mlast){mlast=on;const a=sn.querySelectorAll('a')[on],c=sn.firstChild;if(a&&c&&c.scrollWidth>c.clientWidth)c.scrollTo({left:a.offsetLeft-c.clientWidth/2+a.clientWidth/2,behavior:'smooth'})}};
addEventListener('scroll',()=>{if(!mt){mt=true;requestAnimationFrame(mact)}},{passive:true});
const show=(l,save)=>{document.querySelectorAll('.lang').forEach(d=>d.style.display=d.dataset.l===l?'block':'none');
 document.documentElement.lang=l==='pt'?'pt-BR':l;document.title=T[l];
 document.querySelectorAll('[data-set]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.set===l));
 const n=document.getElementById('navc');n.textContent=NAV[l];n.href='#m-dl-'+l;
 const m=document.getElementById('mbara');m.textContent=CTA[l];m.href='#m-dl-'+l;const pf=document.getElementById('mplay');if(pf){pf.href='https://sayandgo.app/?ref=clinics-'+l;pf.setAttribute('aria-label',CTA2[l])}cur=l;menu(l);upd();
 if(tt){tt.setAttribute('aria-label',TOP[l]);tt.title=TOP[l]}const wf=document.getElementById('wfab');if(wf){wf.href=WAU[l];wf.setAttribute('aria-label',WAB[l]);document.getElementById('wfabl').textContent=WAB[l];const mw=document.getElementById('mwa');if(mw){mw.href=WAU[l];mw.setAttribute('aria-label',WAB[l])}}
 if(save){try{localStorage.setItem('sg-lang',l)}catch(e){}}};
document.querySelectorAll('[data-set]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.set,true)));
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
  if(/\.pdf$/.test(h)){var m=h.match(/poster-(waiting-room|club)-(\w+)\.pdf/);if(m)hit('p='+encodeURIComponent('poster-download-'+m[1]+'-'+m[2])+'&e=true');}
  else if(h.indexOf('https://sayandgo.app/?ref=posters-')===0)hit('p='+encodeURIComponent('play-from-posters-'+(document.documentElement.lang||'en').slice(0,2))+'&e=true');
  else if(h.indexOf('https://wa.me/')===0||h.indexOf('https://chat.whatsapp.com/')===0)hit('p='+encodeURIComponent('wa-from-posters')+'&e=true');
  else if(h.indexOf('mailto:')===0)hit('p='+encodeURIComponent('mail-from-posters')+'&e=true');},true);
})();
