const C='ab-v26',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','logo.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))));
