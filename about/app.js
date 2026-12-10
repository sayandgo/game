/* stickers below the first screen fly in when they are scrolled to; everything stays visible without this script */
(function(){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target);}});},{threshold:.2});
  var h=innerHeight;
  document.querySelectorAll('.peel').forEach(function(s){if(s.getBoundingClientRect().top>h){s.classList.add('armed');io.observe(s);}});
})();
/* the "Play free" bar on phones shows up once the first screen has scrolled away */
(function(){
  var bar=document.getElementById('sticky'),hero=document.getElementById('hero');
  if(!bar||!hero||!('IntersectionObserver' in window))return;
  new IntersectionObserver(function(es){var on=es[0].isIntersecting;bar.classList.toggle('show',!on);hero.classList.toggle('off',!on);}).observe(hero);
})();
/* gameplay video: a big play button over the poster; the file loads only after the tap */
(function(){var f=document.querySelector('.vid-frame');if(!f)return;var v=f.querySelector('video'),b=f.querySelector('.vplay');
v.addEventListener('play',function(){f.classList.add('playing');});
b.addEventListener('click',function(){f.classList.add('playing');var p=v.play();if(p&&p.catch)p.catch(function(){f.classList.remove('playing');});});})();
/* first screen: a 10-second clip of the game, muted and looping (browsers allow only muted autoplay). It starts after the
   page has loaded, stops when the first screen is scrolled away or with "reduce motion", and the sound button turns the
   game's music and narrator on, from the start of the clip */
(function(){
  var v=document.querySelector('.hv'),b=document.querySelector('.snd'),hero=document.getElementById('hero');if(!v||!b)return;
  var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,seen=true,started=false;
  function go(){if(!seen)return;var p=v.play();if(p&&p.catch)p.catch(function(){});}
  v.addEventListener('playing',function(){v.classList.add('ready');});
  function start(){if(started)return;started=true;b.hidden=false;if(!calm)go();}
  if(document.readyState==='complete')setTimeout(start,300);else addEventListener('load',function(){setTimeout(start,300);});
  if('IntersectionObserver' in window&&hero)new IntersectionObserver(function(es){seen=es[0].isIntersecting;if(!started)return;if(seen){if(!calm||!v.muted)go();}else v.pause();}).observe(hero);
  b.addEventListener('click',function(){var on=v.muted;v.muted=!on;b.setAttribute('aria-pressed',on?'true':'false');if(on){v.currentTime=0;go();}});
})();
/* motion layer: reveal groups one after another, count the real numbers up, scroll progress, pause the ribbon off screen */
(function(){
  var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!('IntersectionObserver' in window)||calm)return;
  var h=innerHeight,groups=['.pillars>*','.steps li','.stats li','.sec-head','.vid-text','.page>div:not(.sticker)','.method article','.dash-list li','.facts li','.promise li','.part article','.faq details','.fin>*','.mission>*','#partners>.kick,#partners>h2,#partners>.lead,.mailbox','.promise h2','.off-list li','.off-head','.ci-list li','.city>div','.big-quote','.story-card','.tl li','.journey h3','.mi-num','.ages-list li','.ages-big','.sci-list li','.sci>.kick,.sci>h2,.sci>.lead'];
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);if(e.target.querySelector&&e.target.querySelector('b[data-n]'))count(e.target.querySelector('b[data-n]'));}});},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  groups.forEach(function(sel){var n=0,last=null;document.querySelectorAll(sel).forEach(function(el){if(el.getBoundingClientRect().top<h*.9)return;if(el.parentNode!==last){n=0;last=el.parentNode;}el.style.setProperty('--d',Math.min(n++,6)*0.08+'s');el.classList.add('rv');io.observe(el);});});
  function count(b){var to=+b.getAttribute('data-n');if(!to||to<10)return;var t0=null;b.textContent='0';function f(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/1100);b.textContent=Math.round(to*(1-Math.pow(1-k,3))).toLocaleString(document.documentElement.lang||'en')+(b.getAttribute('data-suf')||'');if(k<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
  var bar=document.querySelector('.prog'),de=document.documentElement,tick=false;
  function upd(){tick=false;var m=de.scrollHeight-innerHeight,p=m>0?Math.min(1,scrollY/m):0;bar.style.setProperty('--p',p.toFixed(4));bar.style.setProperty('--po',p>.01?1:0);}
  if(bar){addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd);}},{passive:true});upd();}
  var say=document.querySelector('.say');if(say)new IntersectionObserver(function(es){say.classList.toggle('off',!es[0].isIntersecting);}).observe(say);
})();
/*COUNTER-START*/
/* visit counter (GoatCounter, the same counter as the game, code "sayandgo"): one bare request per page view with the page
   path only, and one when someone taps a Play link. No cookies, no name, no device number, no referrer. Only on the real site. */
(function(){
  if(location.hostname!=='sayandgo.app')return;
  var U='https://sayandgo.goatcounter.com/count';
  function hit(q){var u=U+'?'+q+'&rnd='+Math.random().toString(36).slice(2);
    try{if(window.fetch){fetch(u,{mode:'no-cors',keepalive:true,credentials:'omit'}).catch(function(){});return;}}catch(e){}
    var i=new Image();i.src=u;}
  hit('p='+encodeURIComponent(location.pathname));
  var lang=(document.documentElement.lang||'en').toLowerCase();
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
    var h=a.getAttribute('href');if(h==='https://sayandgo.app/'||h==='/'&&!a.closest('.crumbs')){hit('p='+encodeURIComponent('play-from-'+lang)+'&e=true');}},true);
})();
/*COUNTER-END*/
