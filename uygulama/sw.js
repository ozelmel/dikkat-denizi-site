const AD="dd-906255c1ad";
self.addEventListener("install",e=>{e.waitUntil(caches.open(AD).then(c=>c.addAll(["./","uygulama.js","uygulama.css","yazi/baloo-2-latin-ext.woff2","yazi/baloo-2-latin.woff2","yazi/figtree-latin-ext.woff2","yazi/figtree-latin.woff2"])));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(a=>a.startsWith("dd-")&&a!==AD).map(a=>caches.delete(a)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(AD).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
