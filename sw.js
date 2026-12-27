/* Keeps the game playable offline. Always tries the network first, so updates arrive straight away. */
const CACHE="craveblisss-23",FILES=["./","index.html","obby3d.js","obby3d-people.js","obby3d-world1.js","obby3d-asmr.js","obby3d-choco.js","obby3d-tower.js","obby3d-worlds.js","three.min.js","cafe-food.js","cafe-menu.js","cafe-sound.js","cafe-world.js","cafe-town.js","cafe-people.js","cafe3d.js","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("craveblisss-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==="navigate"?caches.match("index.html"):Response.error()))));
});
