(function(){var d=document;d.documentElement.classList.add('js');
var sl=[].slice.call(d.querySelectorAll('.sl')),cur=0,dots=d.querySelector('.dots');
var mq=matchMedia('(max-width:700px)');
function fit(){var tall=mq.matches&&!d.body.classList.contains('present');sl.forEach(function(s){var sc=s.firstElementChild;var k=s.clientWidth/(tall?700:1920);sc.style.transform='scale('+k+')';s.style.height=tall?(sc.firstElementChild.offsetHeight*k)+'px':'';});}
if(mq.addEventListener)mq.addEventListener('change',fit);if(window.ResizeObserver){var ro=new ResizeObserver(function(){if(mq.matches)fit();});sl.forEach(function(s){ro.observe(s.firstElementChild.firstElementChild);});}if(d.fonts&&d.fonts.ready)d.fonts.ready.then(fit);addEventListener('load',fit);
addEventListener('resize',fit);fit();
sl.forEach(function(s,i){var a=d.createElement('a');a.href='#'+s.id;a.setAttribute('aria-label',(i+1)+'');dots.appendChild(a);});
var da=[].slice.call(dots.children);
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');if(x.intersectionRatio>.55){cur=sl.indexOf(x.target);da.forEach(function(a,j){a.classList.toggle('on',j===cur);});}}});},{threshold:[.2,.6]});
sl.forEach(function(s){io.observe(s);});
function go(i){cur=Math.max(0,Math.min(sl.length-1,i));if(d.body.classList.contains('present')){sl.forEach(function(s,j){s.classList.toggle('cur',j===cur);});sl[cur].classList.add('in');fit();}else sl[cur].scrollIntoView({behavior:'smooth',block:'center'});}
function present(on){d.body.classList.toggle('present',on);if(on){go(cur);var el=d.documentElement;if(el.requestFullscreen)el.requestFullscreen().then(function(){if(screen.orientation&&screen.orientation.lock&&mq.matches)screen.orientation.lock('landscape').catch(function(){});}).catch(function(){});}else{if(d.fullscreenElement)d.exitFullscreen();sl.forEach(function(s){s.classList.remove('cur');});fit();sl[cur].scrollIntoView({block:'center'});}}
d.getElementById('pres').addEventListener('click',function(){present(true);});
d.addEventListener('fullscreenchange',function(){if(!d.fullscreenElement&&d.body.classList.contains('present'))present(false);});
d.addEventListener('keydown',function(ev){var k=ev.key;if(k==='ArrowRight'||k==='PageDown'||k===' '){ev.preventDefault();go(cur+1);}else if(k==='ArrowLeft'||k==='PageUp'){ev.preventDefault();go(cur-1);}else if(k==='f'||k==='F'){present(!d.body.classList.contains('present'));}else if(k==='Escape'&&d.body.classList.contains('present'))present(false);});
var x0=null;d.addEventListener('touchstart',function(ev){if(d.body.classList.contains('present'))x0=ev.touches[0].clientX;},{passive:true});
d.addEventListener('touchend',function(ev){if(x0===null)return;var dx=ev.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40)go(cur+(dx<0?1:-1));});
d.addEventListener('click',function(ev){if(d.body.classList.contains('present')&&!ev.target.closest('a'))go(cur+(ev.clientX>innerWidth/3?1:-1));});
if(location.hash){var t=d.getElementById(location.hash.slice(1));if(t)cur=sl.indexOf(t);}
})();