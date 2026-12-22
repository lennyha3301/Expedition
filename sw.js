const C='expedition-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Erst das Netz (immer neueste Version), ohne Netz der Zwischenspeicher
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,copy)))}return r}).catch(()=>caches.match(key).then(r=>r||Response.error())));
});
