const name='livecue-app-08',root=new URL('./',self.location).href
self.addEventListener('install',ev=>ev.waitUntil(caches.open(name).then(c=>c.addAll([root,'./manifest.webmanifest','./icon.svg'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{for(const n of await caches.keys())if(n.startsWith('livecue-app-')&&n!==name)await caches.delete(n);await self.clients.claim()})()))
self.addEventListener('fetch',ev=>{
 if(ev.request.headers.has('Range')||new URL(ev.request.url).pathname.endsWith('.bin')||!ev.request.url.startsWith(root)||ev.request.method!=='GET')return
 ev.respondWith((async()=>{
  const cache=await caches.open(name),key=ev.request.mode==='navigate'?root:ev.request
  try{const r=await fetch(ev.request);if(r.ok){await cache.put(key,r.clone());return r}}catch{}
  return await cache.match(key)||Response.error()
 })())
})
