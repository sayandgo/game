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
