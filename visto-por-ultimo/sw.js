const C="vpu-202612251854",A=["index.html","estilo.css","reais.js","vozes.js","voz.json","fotos.js","dados.js","motor.js","sistema.js","inter.woff2","icone-192.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>fetch(new Request(u,{cache:"reload"})).then(r=>r.ok&&c.put(u,r)).catch(()=>{})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("vpu-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* internet primeiro; sem internet, usa a cópia guardada */
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin||/versao\.json$/.test(u.pathname))return;
 e.respondWith(caches.open(C).then(async c=>{const g=()=>c.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==="navigate"?c.match("index.html"):undefined));if(/voz\.json$|\.woff2$|\/fotos\//.test(u.pathname)){const m=await g();if(m)return m}
  try{const x=await fetch(r.url,{cache:"no-cache"});if(x.ok&&r.mode!=="navigate")c.put(u.pathname,x.clone());return x}catch(_){return(await g())||Response.error()}}))});
