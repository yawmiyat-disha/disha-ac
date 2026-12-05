const P="disha-ac-", C=P+"v6";
self.addEventListener("install",e=>{self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.indexOf(P)===0&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const req=e.request;
 if(req.method!=="GET")return;
 if(new URL(req.url).origin!==self.location.origin)return;
 const isDoc=req.mode==="navigate"||(req.headers.get("accept")||"").indexOf("text/html")>=0;
 if(isDoc){
   e.respondWith(fetch(req,{cache:"no-store"}).then(res=>{if(res&&res.ok){const cl=res.clone();caches.open(C).then(c=>c.put("./index.html",cl)).catch(()=>{})}return res}).catch(()=>caches.open(C).then(c=>c.match("./index.html")).then(r=>r||caches.open(C).then(c2=>c2.match("./")))));
   return;
 }
 e.respondWith(caches.open(C).then(c=>c.match(req).then(r=>r||fetch(req).then(res=>{if(res&&res.ok&&res.status===200){const cl=res.clone();c.put(req,cl).catch(()=>{})}return res}))));
});
