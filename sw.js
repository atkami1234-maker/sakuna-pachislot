const CACHE_NAME="sakuna-pachislot-pwa-v21";
const ASSETS=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>Promise.all(ASSETS.map(u=>fetch(u,{cache:"reload"}).then(res=>{if(!res.ok)throw new Error("precache failed: "+u+" "+res.status);return c.put(u,res)})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME&&k.startsWith("sakuna-pachislot-")).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(res=>{
    if(res.ok&&new URL(e.request.url).origin===self.location.origin){
      const copy=res.clone();
      caches.open(CACHE_NAME).then(c=>c.put(e.request,copy));
    }
    return res;
  }).catch(()=>e.request.mode==="navigate"?caches.match("./index.html"):Response.error())));
});
