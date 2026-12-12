/* stickers below the first screen fly in when they are scrolled to; everything stays visible without this script */
(function(){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target);}});},{threshold:.2});
  var h=innerHeight;
  document.querySelectorAll('.peel').forEach(function(s){if(s.getBoundingClientRect().top>h){s.classList.add('armed');io.observe(s);}});
})();
/* pause the first-screen animations once it has scrolled away */
(function(){
  var hero=document.getElementById('hero');
  if(!hero||!('IntersectionObserver' in window))return;
  new IntersectionObserver(function(es){hero.classList.toggle('off',!es[0].isIntersecting);}).observe(hero);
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
/* section menu: highlight the section on screen and keep its pill in view */
(function(){var nav=document.querySelector('.secnav');if(!nav||!('IntersectionObserver' in window))return;
  var links=[].slice.call(nav.querySelectorAll('a')),map={},cur=null;
  links.forEach(function(a){var s=document.getElementById(a.getAttribute('data-s'));if(s)map[s.id]=a;});
  function set(id){if(id===cur)return;cur=id;links.forEach(function(a){a.classList.toggle('on',a.getAttribute('data-s')===id);});
    var a=map[id];if(a){var w=nav.querySelector('.wrap');var l=a.offsetLeft-w.clientWidth/2+a.clientWidth/2;w.scrollTo({left:l,behavior:'smooth'});}}
  var vis={};var io=new IntersectionObserver(function(es){es.forEach(function(e){vis[e.target.id]=e.isIntersecting?e.intersectionRect.height:0;});
    var best=null,bh=0;Object.keys(vis).forEach(function(k){if(vis[k]>bh){bh=vis[k];best=k;}});set(bh>0?best:null);},{rootMargin:'-120px 0px -35% 0px',threshold:[0,.1,.3,.6,1]});
  Object.keys(map).forEach(function(id){io.observe(document.getElementById(id));});
  var top=document.querySelector('.top');addEventListener('scroll',function(){top.classList.toggle('scrolled',scrollY>8);},{passive:true});
})();
/* back-to-top button appears after some scrolling */
(function(){var b=document.getElementById('totop');if(!b)return;var on=false;
  function chk(){var v=scrollY>innerHeight*1.2;if(v!==on){on=v;b.classList.toggle('show',v);}}
  addEventListener('scroll',chk,{passive:true});chk();
  b.addEventListener('click',function(ev){ev.preventDefault();scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});
})();
/* privacy policy opens in a window over the page; the link still works as a normal page without this script */
(function(){var re=/^\/about\/(?:privacy|pt-br\/privacidade|es\/privacidad|id\/privasi)\/$/;if(!window.fetch||!window.DOMParser)return;
  var dlg=null,body=null,last=null;
  function make(){dlg=document.createElement('dialog');dlg.className='pmodal';dlg.setAttribute('aria-label','Privacy policy');
    dlg.innerHTML='<button class="pm-x" type="button" aria-label="Close">✕</button><div class="pm-body" tabindex="-1"></div>';document.body.appendChild(dlg);body=dlg.querySelector('.pm-body');
    dlg.querySelector('.pm-x').addEventListener('click',function(){dlg.close();});
    dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();});
    dlg.addEventListener('close',function(){document.documentElement.classList.remove('pm-open');if(last)last.focus();});}
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a||a.origin!==location.origin||!re.test(a.pathname)||e.metaKey||e.ctrlKey||e.shiftKey)return;
    if(!('HTMLDialogElement' in window))return;e.preventDefault();last=a;if(!dlg)make();
    body.innerHTML='<p class="pm-load">…</p>';dlg.showModal();document.documentElement.classList.add('pm-open');
    fetch(a.pathname).then(function(r){return r.text();}).then(function(t){var d=new DOMParser().parseFromString(t,'text/html');var art=d.querySelector('article.priv');
      if(!art){location.href=a.href;return;}body.innerHTML=art.innerHTML;body.scrollTop=0;body.focus();}).catch(function(){location.href=a.href;});});
})();
/* collapsible lists (method, promises): show the first item, a button opens all (without JS everything stays open) */
document.querySelectorAll('.more-btn').forEach(function(b){var l=document.getElementById(b.getAttribute('aria-controls'));if(!l)return;
 function set(open){l.classList.toggle('clip',!open);b.setAttribute('aria-expanded',open);b.textContent=open?b.dataset.less:b.dataset.more;}
 b.hidden=false;set(false);b.addEventListener('click',function(){var o=l.classList.contains('clip');set(o);if(!o)l.scrollIntoView({block:'nearest'});});});

/* load the mission heading font only when the block is about to be seen (keeps it off the first screen) */
(function(){var m=document.querySelector('.mi-band');if(!m)return;if(!('IntersectionObserver' in window)){m.classList.add('fx');return;}
 var o=new IntersectionObserver(function(en){if(en[0].isIntersecting){m.classList.add('fx');o.disconnect();}},{rootMargin:'900px 0px'});o.observe(m);})();

/* changelog: version 1 loads into a frame only on tap */
(function(){var b=document.querySelector('.v1-play');if(!b)return;b.addEventListener('click',function(){var box=document.getElementById('v1frame'),f=document.createElement('iframe');
 f.src=b.dataset.src;f.title='Say&Go version 1';f.setAttribute('allow','microphone; fullscreen');f.setAttribute('loading','lazy');box.textContent='';box.classList.add('on');box.appendChild(f);
 /* version 1 was made for wider screens: on a narrow phone the frame is drawn 440 px wide and scaled down to fit */
 function fit(){var w=box.clientWidth,h=box.clientHeight,k=Math.min(1,w/440);f.style.width=(w/k)+'px';f.style.height=(h/k)+'px';f.style.transform=k<1?'scale('+k+')':'';}
 f.style.transformOrigin='0 0';fit();addEventListener('resize',fit);
 /* the old card let a word break between letters (CLI/MB): keep each word whole, a little smaller (same origin, CSSOM only) */
 f.addEventListener('load',function(){try{var sh=f.contentDocument.styleSheets[0];sh.insertRule('.card .word{overflow-wrap:normal!important;word-break:keep-all!important;font-size:clamp(1.6rem,7.4vw,4.2rem)!important}',sh.cssRules.length);}catch(e){}});
 f.focus();});})();
/* a video with a poster shows the poster again when it has played to the end (not a black last frame) */
document.querySelectorAll('video[poster]:not([loop])').forEach(function(v){v.addEventListener('ended',function(){if(document.fullscreenElement===v&&document.exitFullscreen)document.exitFullscreen();v.load();});});
/* language dropdown: closes on a click elsewhere or Escape */
(function(){var d=document.querySelector('details.langs');if(!d)return;
 document.addEventListener('click',function(e){if(d.open&&!d.contains(e.target))d.open=false;});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&d.open){d.open=false;d.querySelector('summary').focus();}});})();
