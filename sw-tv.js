// Cache-first service worker. Pehli baar internet se cache banta hai, phir offline chalta hai.
const CACHE='cricket-tv-v1';
const CORE=['./tv-display-pwa.html','./manifest-tv.json','./icon-192.svg','./icon-512.svg',"https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js","https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.2/peerjs.min.js","https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cricket-tv')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||!(u.origin===location.origin||u.host==='cdnjs.cloudflare.com'))return; // PeerJS signaling ko mat chhedo
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{
    if(n&&(n.ok||n.type==='opaque')){const cp=n.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}
    return n;})));
});
