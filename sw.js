const CACHE_NAME='neon-drift-v19';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png','engine.mp3','boost.mp3','crash.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('neon-drift-')&&n!==CACHE_NAME).map(n=>caches.delete(n)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
if(r.url.endsWith('.mp3')){e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE_NAME).then(x=>x.put(r.url,c));return res}return caches.match(r.url).then(h=>h||res)}).catch(()=>caches.match(r.url)));return}
if(r.headers.has('range'))return;
e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(CACHE_NAME).then(x=>x.put(r,c))}return res})))});
