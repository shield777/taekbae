// 항상 최신 화면을 먼저 받고, 인터넷이 안 될 때만 저장해 둔 화면을 쓴다.
const NAME='taekbae-1';
const FILES=['./','manifest.webmanifest','icon-192.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)))});
// 같은 주소(github.io)의 다른 앱 캐시는 건드리지 않는다.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('taekbae-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(NAME).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.open(NAME).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||Response.error())));
});
