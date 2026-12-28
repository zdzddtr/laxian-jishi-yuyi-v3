const root=self.registration.scope
const prefix='gossamer-wings-v3|'+root+'|'
const version=prefix+'61e6183215442258'
const list=["./","media/poem.woff2","media/hand.woff2","media/petal.woff2","licenses.txt","media/apple.png","media/backdrop0.webp","media/backdrop1.webp","media/badge.png","media/charm0-0.webp","media/charm0-1.webp","media/charm1-0.webp","media/charm1-1.webp","media/charm2-0.webp","media/charm2-1.webp","media/charm3-0.webp","media/charm3-1.webp","media/charm4-0.webp","media/charm4-1.webp","media/charm5-0.webp","media/charm5-1.webp","media/charm6-0.webp","media/charm6-1.webp","media/charm7-0.webp","media/charm7-1.webp","media/corner0.webp","media/corner1.webp","media/dial.webp","media/icon.png","media/layers0.webp","media/layers1.webp","media/macro0.webp","media/macro1.webp","media/maskable.png","media/opening0.webp","media/opening1.webp","media/rise1-0.webp","media/rise1-1.webp","media/rise2-0.webp","media/rise2-1.webp","media/rise3-0.webp","media/rise3-1.webp","media/rise4-0.webp","media/rise4-1.webp","media/sheen.webp","media/sky0.webp","media/sky1.webp","media/spread0.webp","media/spread1.webp","media/valance.webp","media/wingwork.webp","paper.js","index.html","wing-3.html","ink.css","app.webmanifest"].map(path=>new URL(path,root).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(version)
 await c.addAll(list.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const id of await caches.keys())if(id.startsWith(prefix)&&id!==version)await caches.delete(id)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const url=new URL(e.request.url);url.search='';url.hash=''
 if(!list.includes(url.href))return
 e.respondWith((async()=>{
  const c=await caches.open(version)
  return (await c.match(url.href))||fetch(e.request)
 })())
})