const V='sayandgo-v10-8',CORE=['privacy.html','manifest.webmanifest','icon4-192.png'],WAIT=3500;
/* the page is fetched once and kept under both of its names; the large icons are the phone's business, not the cache's.
   'no-cache' asks the server whether anything changed instead of downloading it all again */
const fresh=u=>new Request(u,{cache:'no-cache'});
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>fetch(fresh('./')).then(res=>{if(!res.ok)throw new Error('no page');
  return Promise.all([c.put('index.html',res.clone()),c.put('./',res),c.addAll(CORE.map(fresh))]);})).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
/* the network first, so a new version arrives at once; the saved copy when there is no network, when it is too slow
   to wait for, or when the server answers with an error */
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const page=r.mode==='navigate';
  const saved=()=>caches.match(r,{cacheName:V,ignoreSearch:page}).then(m=>m||(page?caches.match('index.html',{cacheName:V}):undefined)).catch(()=>undefined);
  let put=Promise.resolve();
  const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();
    /* a worker that has been replaced must not bring its old cache back */
    put=caches.has(V).then(y=>y&&caches.open(V).then(c=>c.put(r,cp))).catch(()=>{});}return res;});
  e.waitUntil(net.then(()=>put,()=>{}));
  e.respondWith(new Promise((done,fail)=>{
    const slow=setTimeout(()=>saved().then(m=>{if(m)done(m);}),WAIT);
    net.then(res=>{clearTimeout(slow);if(res.ok)done(res);else saved().then(m=>done(m||res));},
      err=>{clearTimeout(slow);saved().then(m=>m?done(m):fail(err));});
  }));
});
