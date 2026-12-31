const CACHE='mf-shell-v140';self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./manifest.json','./icon.png?v=61','./meal-photos108.png','./honda.png','./subaru.png'])).then(()=>self.skipWaiting())));self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mf-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(fetch(e.request,e.request.mode==='navigate'?{cache:'no-cache'}:undefined).catch(()=>caches.match(e.request).then(r=>r|| (e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))))});

// V126: every push is user-visible, as required by iOS Web Push.
function today126(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Toronto',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day}
self.addEventListener('push',e=>{
 let p={};try{p=e.data?.json()||{}}catch{}
 if(!p||typeof p!=='object')p={};
 const title=typeof p.title==='string'?p.title.slice(0,150):'Ma journée';
 const body=typeof p.body==='string'?p.body:'Ouvre Mon organisation pour consulter ta journée.';
 const tag=typeof p.tag==='string'?p.tag.slice(0,160):'agenda126';
 const isDeals=p.kind==='deals139';
 const url=new URL(isDeals?'./?aubaines139=1':'./?agenda126=1',self.registration.scope).href;
 e.waitUntil((async()=>{
  await self.registration.showNotification(title,{body,tag,icon:new URL('./icon.png',self.registration.scope).href,data:{url,kind:isDeals?'deals139':'agenda126'}});
  try{if(!isDeals&&p.day===today126()&&Number.isSafeInteger(p.count)&&p.count>=0){if(p.count===0&&self.navigator.clearAppBadge)await self.navigator.clearAppBadge();else if(self.navigator.setAppBadge)await self.navigator.setAppBadge(p.count)}}catch{}
  try{for(const c of await self.clients.matchAll({type:'window'}))c.postMessage({type:isDeals?'MO_DEALS_REFRESH139':'MO_AGENDA_REFRESH126'})}catch{}
 })());
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 const isDeals=e.notification.data?.kind==='deals139';
 const url=new URL(isDeals?'./?aubaines139=1':'./?agenda126=1',self.registration.scope).href;
 e.waitUntil((async()=>{
  const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  const app=clients.find(c=>c.url.startsWith(self.registration.scope));
  if(app){await app.focus();app.postMessage({type:isDeals?'MO_DEALS_OPEN139':'MO_AGENDA_OPEN126'});return;}
  await self.clients.openWindow(url);
 })());
});
