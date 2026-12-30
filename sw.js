const VERSION='3e0230b5f4b793ba62c5';
const CACHE='diesel-mobile-'+encodeURIComponent(self.registration.scope)+'-'+VERSION;
const marker='<meta name="diesel-build" content="'+VERSION+'">';
const SHELL=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const urlFor=p=>new URL(p,self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  // Only cache the expected app (never a redirected sign-in or error page).
  const page=await fetch(urlFor('index.html'),{cache:'no-store',credentials:'same-origin'});
  if(!page.ok||page.redirected||!(await page.clone().text()).includes(marker))throw Error('App not yet available');
  await c.put(urlFor('index.html'),page);
  for(const file of SHELL.slice(1)){
    const response=await fetch(urlFor(file),{cache:'no-store',credentials:'same-origin'});
    if(!response.ok||response.redirected)throw Error('App asset not available');
    await c.put(urlFor(file),response);
  }
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('diesel-mobile-'+encodeURIComponent(self.registration.scope)+'-')&&key!==CACHE)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET'||url.origin!==self.location.origin)return;
  // Always bypass the cache for version checks and live Google Sheet requests.
  if(url.pathname.endsWith('/version.json')||url.pathname.includes('/api/'))return;
  if(event.request.mode==='navigate'){
    event.respondWith((async()=>{
      try{
        const r=await fetch(event.request,{cache:'no-store'});
        if(r.ok&&!r.redirected&&/name="diesel-build" content="[a-f0-9]{20}"/.test(await r.clone().text())){
          const c=await caches.open(CACHE);await c.put(urlFor('index.html'),r.clone());
        }
        return r;
      }catch{return (await caches.match(urlFor('index.html')))||Response.error();}
    })());return;
  }
  if(SHELL.slice(1).some(x=>url.pathname===new URL(urlFor(x)).pathname))
    event.respondWith(fetch(event.request).catch(()=>caches.match(event.request)));
});
