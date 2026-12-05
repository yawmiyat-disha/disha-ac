const C="disha-ac-v5";
self.addEventListener("install",e=>{self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const req=e.request;
 if(req.method!=="GET")return;
 const isDoc=req.mode==="navigate"||(req.headers.get("accept")||"").indexOf("text/html")>=0;
 if(isDoc){
   e.respondWith(fetch(req,{cache:"no-store"}).then(res=>{if(res&&res.ok){const cl=res.clone();caches.open(C).then(c=>c.put("./index.html",cl)).catch(()=>{})}return res}).catch(()=>caches.match("./index.html").then(r=>r||caches.match("./"))));
   return;
 }
 e.respondWith(caches.match(req).then(r=>r||fetch(req).then(res=>{if(res&&res.ok&&res.status===200){const cl=res.clone();caches.open(C).then(c=>c.put(req,cl)).catch(()=>{})}return res})));
});
