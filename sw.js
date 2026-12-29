const C='cotuong-62ee2a6a',F=["./", "index.html", "three.min.js", "peerjs.min.js", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('cotuong-')&&n!==C).map(n=>caches.delete(n))))));
self.addEventListener('fetch',e=>{if(new URL(e.request.url).origin===location.origin)e.respondWith((e.request.mode==='navigate'?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
