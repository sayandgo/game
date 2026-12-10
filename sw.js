const V='sayandgo-v14.2',CORE=['privacy.html','manifest.webmanifest','icon4-192.png'],WAIT=3500,DEAD=30000,LAST=60000;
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
  /* every request has an end: a new version cannot take over while this worker still has one unfinished, and a request
     that hangs would hold the update back for minutes. With a saved copy to fall back on it is given up after DEAD,
     without one after LAST */
  const stop=new AbortController();
  let end=setTimeout(()=>saved().then(m=>{if(m)stop.abort();else end=setTimeout(()=>stop.abort(),LAST-DEAD);}),DEAD);
  /* the whole answer is taken in before it is passed on, so the page never gets half a file */
  const net=fetch(r,{signal:stop.signal}).then(async res=>{
    if(res.type!=='basic')return res;
    const body=await res.arrayBuffer(),full=()=>new Response(body.byteLength?body:null,{status:res.status,statusText:res.statusText,headers:res.headers});
    if(res.ok){const cp=full();
      /* a worker that has been replaced must not bring its old cache back */
      put=caches.has(V).then(y=>y&&caches.open(V).then(c=>c.put(r,cp))).catch(()=>{});}
    return full();});
  net.then(()=>clearTimeout(end),()=>clearTimeout(end));
  e.waitUntil(net.then(()=>put,()=>{}));
  e.respondWith(new Promise((done,fail)=>{
    const slow=setTimeout(()=>saved().then(m=>{if(m)done(m);}),WAIT);
    net.then(res=>{clearTimeout(slow);if(res.ok)done(res);else saved().then(m=>done(m||res));},
      err=>{clearTimeout(slow);saved().then(m=>m?done(m):fail(err));});
  }));
});
