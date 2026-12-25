const name='livecue-app-23',root=new URL('./',self.location).href
self.addEventListener('install',ev=>ev.waitUntil(caches.open(name).then(c=>c.addAll([root,'./manifest.webmanifest','./icon.svg'].map(f=>new Request(new URL(f,root),{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{for(const n of await caches.keys())if(n.startsWith('livecue-app-')&&n!==name)await caches.delete(n);await self.clients.claim()})()))
self.addEventListener('fetch',ev=>{
 // A theme probe must go to the network, never cache per-minute query URLs.
 if(new URL(ev.request.url).searchParams.has('theme'))return
 if(ev.request.headers.has('Range')||new URL(ev.request.url).pathname.endsWith('.bin')||!ev.request.url.startsWith(root)||ev.request.method!=='GET')return
 ev.respondWith((async()=>{
  const cache=await caches.open(name),key=ev.request.mode==='navigate'?root:ev.request
  try{const r=await fetch(ev.request);if(r.ok){await cache.put(key,r.clone());return r}}catch{}
  return await cache.match(key)||Response.error()
 })())
})
