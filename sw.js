// Newest version when online, saved copy when offline.
const CACHE='guitar-lab-app';
const FILES=['./','firebase.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{
    if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(key,copy)))}
    return r;
  }).catch(()=>caches.open(CACHE).then(c=>c.match(key)).then(r=>r||Response.error())));
});
