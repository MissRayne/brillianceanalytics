const V='ba-v229';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)));await self.clients.claim();})());});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return;
  // Network-first: always try the live version, fall back to cache only when offline.
  e.respondWith(
    caches.open(V).then(c=>
      fetch(e.request).then(res=>{ if(res&&res.status===200) c.put(e.request,res.clone()); return res; })
        .catch(()=>c.match(e.request))
    )
  );
});
