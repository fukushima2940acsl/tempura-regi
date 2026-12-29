// 一度開けばオフラインでも起動する。更新は裏で取得し、次に開いたとき反映
const C='tempura-regi',F=['./','index.html','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(C).then(async c=>{
  const hit=await c.match(e.request,{ignoreSearch:true});
  const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)return c.put(e.request,r.clone()).then(()=>r);return r});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}
  return net;
 }));
});
