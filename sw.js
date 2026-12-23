const V='sayandgo-v17.1.0',CORE=['privacy.html','manifest.webmanifest','icon4-192.png','notify-192.png','notify-badge-96.png'],WAIT=3500,DEAD=30000,LAST=60000;
/* the page is fetched once and kept once, as index.html: both of its names are answered from that copy (it used to be kept twice, 3 MB
   for nothing); the large icons are the phone's business, not the cache's.
   'no-cache' asks the server whether anything changed instead of downloading it all again */
const HOME=new URL('./',self.location).pathname,GAME=[HOME,HOME+'index.html'];
const fresh=u=>new Request(u,{cache:'no-cache'});
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>fetch(fresh('./')).then(res=>{if(!res.ok)throw new Error('no page');
  return Promise.all([c.put('index.html',res),c.addAll(CORE.map(fresh))]);})).then(()=>self.skipWaiting()));});
/* word pictures (e/*.webp) live in a cache of their own that outlives versions: raise PICS when a picture changes */
const PICS='sayandgo-pics-1';
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==NOTE&&k!==PICS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
/* the network first, so a new version arrives at once; the saved copy when there is no network, when it is too slow
   to wait for, or when the server answers with an error */
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(/\/e\/[0-9a-f-]+\.webp$/.test(new URL(r.url).pathname)){const ac=new AbortController(),t=setTimeout(()=>ac.abort(),20000);e.respondWith(caches.open(PICS).then(c=>c.match(r).then(m=>m||fetch(r,{signal:ac.signal}).then(res=>{if(res.ok)c.put(r,res.clone()).catch(()=>{});return res;}))).finally(()=>clearTimeout(t)));return;}
  const page=r.mode==='navigate';
  /* only the game's own address: any other page of the site (/about/, a partner's short link) goes past this worker,
     otherwise it would be saved over the game's offline copy */
  const path=new URL(r.url).pathname;
  /* the policy keeps its own saved copy for the time without a network; this answer is never stored */
  if(page&&path===HOME+'privacy.html'){const ac=new AbortController(),t=setTimeout(()=>ac.abort(),20000);
    e.respondWith(fetch(r,{signal:ac.signal}).catch(()=>caches.match('privacy.html',{cacheName:V}).then(m=>m||Response.error())).finally(()=>clearTimeout(t)));return;}
  /* the version number is always asked from the site itself (the game compares it with its own) */
  if(path===HOME+'ver.txt')return;
  if(page&&!GAME.includes(path))return;
  /* a page: only the one saved copy, which every good load renews (a slow start must not show the copy from install time) */
  const saved=()=>(page?caches.match('index.html',{cacheName:V}):caches.match(r,{cacheName:V})).catch(()=>undefined);
  let put=Promise.resolve();
  /* every request has an end: a new version cannot take over while this worker still has one unfinished, and a request
     that hangs would hold the update back for minutes. With a saved copy to fall back on it is given up after DEAD,
     without one after LAST */
  const stop=new AbortController();
  let end=setTimeout(()=>saved().then(m=>{if(m)stop.abort();else end=setTimeout(()=>stop.abort(),LAST-DEAD);}),DEAD);
  /* the whole answer is taken in before it is passed on, so the page never gets half a file */
  /* the page is asked past the browser's own copy ('no-cache': the server says whether it changed), or a new version
     could hide behind a ten-minute-old answer */
  const net=fetch(page?fresh(r.url):r,{signal:stop.signal}).then(async res=>{
    if(res.type!=='basic')return res;
    const body=await res.arrayBuffer(),full=()=>new Response(body.byteLength?body:null,{status:res.status,statusText:res.statusText,headers:res.headers});
    if(res.ok){const cp=full();
      /* a worker that has been replaced must not bring its old cache back */
      put=caches.has(V).then(y=>y&&caches.open(V).then(c=>c.put(page?'index.html':r,cp))).catch(()=>{});}
    return full();});
  net.then(()=>clearTimeout(end),()=>clearTimeout(end));
  e.waitUntil(net.then(()=>put,()=>{}));
  e.respondWith(new Promise((done,fail)=>{
    const slow=setTimeout(()=>saved().then(m=>{if(m)done(m);}),WAIT);
    net.then(res=>{clearTimeout(slow);if(res.ok)done(res);else saved().then(m=>done(m||res));},
      err=>{clearTimeout(slow);saved().then(m=>m?done(m):fail(err));});
  }));
});
/* ===== reminders for the parents (web push). The service sends only which kind of reminder it is and a counter; the
   words come from the note the game keeps in the cache NOTE (the parents' language, the island, a friend's name), so
   nothing about the child leaves the phone. One reminder at a time (tag): a new one replaces the old ===== */
const NOTE='sayandgo-note',NIGHT=1140;
/* used only when the game's note is missing; no names, so Buddy stays a secret for children who have not met him */
const FALL={d1:['English time 🏝️','A few words today. Ready, steady, go!'],back:['English time 🏝️','Come back for 5 minutes. Everything is still there.'],pause:['Reminders paused','They start again when you play.'],test:['Say&Go','It works! 🔔']};
const note=()=>caches.open(NOTE).then(c=>c.match('push-note')).then(r=>r?r.json():null).catch(()=>null);
/* sent and opened this month, for the parents' Progress tab */
const tally=k=>caches.open(NOTE).then(async c=>{const m=new Date().toLocaleDateString('sv').slice(0,7),r=await c.match('push-stat');let j=r?await r.json().catch(()=>({})):{};
  if(j.m!==m)j={m,sent:0,open:0};j[k]=(j[k]|0)+1;await c.put('push-stat',new Response(JSON.stringify(j),{headers:{'content-type':'application/json'}}));}).catch(()=>{});
/* which line: evening times get the good-night lines; the streak line only while the streak is alive */
function pick(m,n){
  const t=n&&n.t||FALL,k=m.k||'daily',i=m.n|0,min=typeof m.m==='number'?m.m:n&&n.min||0;let keys=[];
  if(k==='daily'){
    if(min>=(n&&n.night||NIGHT))keys=['n1','n2'].filter(x=>t[x]);
    if(!keys.length){const y=new Date(Date.now()-864e5).toLocaleDateString('sv');keys=['d1','d2','d3','d4','d5','i1','i2'].filter(x=>t[x]&&(t[x][2]!=='streak'||n&&n.last===y));}
  }else if(t[k])keys=[k];
  if(!keys.length)keys=[t.d1?'d1':FALL[k]?k:'d1'];
  const key=keys[i%keys.length],line=t[key]||FALL[key]||FALL.d1;
  return {key,line,go:/^n/.test(key)?'night':/^i/.test(key)?'isle':'remind'};
}
/* a new island is out (the game writes t.nw and nwAt): said once, in place of a daily reminder, never at night */
async function nwPick(m,n){try{const min=typeof m.m==='number'?m.m:n&&n.min||0;if((m.k||'daily')!=='daily'||!n||!n.t||!n.t.nw||!n.nwAt||Date.now()<n.nwAt||min>=(n.night||NIGHT))return null;
  const c=await caches.open(NOTE),r=await c.match('push-nw');if(r&&await r.text()===String(n.nwAt))return null;await c.put('push-nw',new Response(String(n.nwAt)));return {key:'nw',line:n.t.nw,go:'remind'};}catch(_){return null;}}
self.addEventListener('push',e=>{
  let m={};try{m=e.data?e.data.json():{};}catch(_){m={};}
  e.waitUntil(note().then(async n=>{const p=await nwPick(m,n)||pick(m,n);
    return Promise.all([self.registration.showNotification(p.line[0],{body:p.line[1],icon:'notify-192.png',badge:'notify-badge-96.png',tag:'sayandgo',renotify:false,lang:n&&n.lang||'en',data:{go:p.go,test:m.k==='test'}}),m.k==='test'?0:tally('sent')]);}));
});
/* a tap opens the game, or brings back the copy that is already open (two copies would fight over the microphone) */
self.addEventListener('notificationclick',e=>{
  e.notification.close();const d=e.notification.data||{};
  e.waitUntil(Promise.all([d.test?0:tally('open'),openFrom(d)]));
});
function openFrom(d){const go=/^(night|isle)$/.test(d.go)?d.go:'remind';
  return clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
    const c=list.find(w=>new URL(w.url).origin===location.origin);
    if(c){c.postMessage({sayandgo:'remind',k:go});return c.focus().catch(()=>{});}
    return clients.openWindow('./#'+go);});}
/* the browser renewed the push address: tell the service, forget the old one (the game checks again when it opens) */
self.addEventListener('pushsubscriptionchange',e=>{
  e.waitUntil(note().then(async n=>{const c=n&&n.cfg;if(!c||!c.url)return;
    const old=e.oldSubscription,key=old&&old.options&&old.options.applicationServerKey;
    const sub=e.newSubscription||(key?await self.registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key}):null);if(!sub)return;
    const post=(p,b)=>fetch(c.url+p,{method:'POST',headers:{'content-type':'text/plain;charset=UTF-8'},body:JSON.stringify(b),credentials:'omit'});
    const r=await post('/subscribe',{sub:sub.toJSON(),min:c.min,tz:c.tz,off:c.off,lang:c.lang,date:new Date().toLocaleDateString('sv')});
    const j=r.ok?await r.json().catch(()=>({})):{};
    /* the same address keeps the same id: then there is nothing old to delete */
    if(r.ok&&c.id&&j.id&&j.id!==c.id)await post('/unsubscribe',{id:c.id});}).catch(()=>{}));
});
