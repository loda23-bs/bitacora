/* Slaris Lector: abre al instante y funciona sin internet una vez descargado */
const V="slaris-lector-v5";
const SHELL=["./","index.html","piper.js","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable.png"];
const CDN=/^https:\/\/(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("slaris-lector-")&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET")return;
  const url=new URL(req.url);
  if(req.mode==="navigate"&&url.origin===location.origin){
    e.respondWith(fetch(req).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put("index.html",cp));return r}).catch(()=>caches.match("index.html")));return;
  }
  if(url.origin===location.origin&&url.pathname.startsWith(new URL("./",self.registration.scope).pathname)){
    e.respondWith(caches.match(req).then(hit=>{const net=fetch(req).then(r=>{if(r.ok){const cp=r.clone();caches.open(V).then(c=>c.put(req,cp))}return r}).catch(()=>hit);return hit||net}));return;
  }
  if(CDN.test(req.url)){
    e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{if(r.ok||r.type==="opaque"){const cp=r.clone();caches.open(V).then(c=>c.put(req,cp))}return r})));
  }
});
