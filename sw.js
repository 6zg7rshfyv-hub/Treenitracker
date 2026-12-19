const ROOT=self.registration.scope;
const CACHE='treeni-sali-31.0-'+ROOT;
const files=['./','./index.html','./manifest.webmanifest','./treeni.svg'].map(s=>new URL(s,ROOT).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(files.map(u=>new Request(u,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const n of await caches.keys())if(n!==CACHE&&n.startsWith('treeni-sali-')&&n.endsWith('-'+ROOT))await caches.delete(n);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);u.search='';u.hash='';
 if(req.method!=='GET'||!files.includes(u.href))return;
 event.respondWith((async()=>{
 const c=await caches.open(CACHE);
 try{const r=await fetch(req);if(r.ok&&r.type==='basic'&&!r.redirected){await c.put(u.href,r.clone());return r}return await c.match(u.href)||r}
 catch{return await c.match(u.href)||await c.match(files[1])||Response.error()}
 })());
});
