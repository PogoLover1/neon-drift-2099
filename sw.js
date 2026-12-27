const CACHE_NAME='neon-drift-v6';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png','engine.mp3','boost.mp3','crash.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('neon-drift-')&&n!==CACHE_NAME).map(n=>caches.delete(n)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
if(r.url.endsWith('.mp3')){e.respondWith(caches.match(r.url).then(h=>h||fetch(r)));return}
if(r.headers.has('range'))return;
e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(CACHE_NAME).then(x=>x.put(r,c))}return res})))});
