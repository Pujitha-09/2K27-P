const F=['./','index.html','extra.css','extra.js','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open('glow-v1').then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{if(new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{const x=r.clone();caches.open('glow-v1').then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request)))});
