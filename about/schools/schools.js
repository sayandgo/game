{
const L=["en", "pt", "es", "id"],T={"en": "Say&Go for schools", "pt": "Say&Go para escolas", "es": "Say&Go para escuelas", "id": "Say&Go untuk sekolah"},TRY={"en": "Try the game", "pt": "Experimentar o jogo", "es": "Probar el juego", "id": "Coba permainannya"};
const pick=()=>{const h=location.hash.slice(1);if(L.includes(h))return h;try{const s=localStorage.getItem('sg-lang');if(L.includes(s))return s}catch(e){}
 for(const x of navigator.languages||[navigator.language||'en']){const b=String(x).toLowerCase().slice(0,2);if(L.includes(b))return b}return 'en'};
const show=(l,save)=>{document.querySelectorAll('.lang').forEach(d=>d.style.display=d.dataset.l===l?'block':'none');
 document.documentElement.lang=l==='pt'?'pt-BR':l;document.title=T[l];
 document.querySelectorAll('[data-set]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.set===l));
 const t=document.getElementById('trytop');t.textContent=TRY[l];t.href='https://sayandgo.app/?ref=schools-'+l;
 if(save){try{localStorage.setItem('sg-lang',l)}catch(e){}}};
document.querySelectorAll('[data-set]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.set,true)));
document.querySelectorAll('[data-g]').forEach(b=>b.addEventListener('click',()=>{const d=document.getElementById('g-'+b.dataset.g);d.showModal()}));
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
  else if(h.indexOf('mailto:')===0)hit('p='+encodeURIComponent('mail-from-schools')+'&e=true');},true);
})();
