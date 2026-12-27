// Lets Daybook open instantly and offline. Your entries are not kept here.
const C='daybook-files';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add('./')).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const key=e.request.mode==='navigate'?new Request('./'):e.request;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(key);
    const net=fetch(e.request.mode==='navigate'?new Request('./',{cache:'no-cache'}):e.request).then(r=>{if(r.ok)c.put(key,r.clone());return r});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}
    return net;
  }));
});
