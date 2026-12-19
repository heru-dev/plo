'use strict';
const CACHE_PREFIX='plo-shell-';
const CACHE_NAME=CACHE_PREFIX+'2.0.0-beta.10-pwa.1-50da2c5efe0d4f22';
const APP_VERSION='2.0.0-beta.10-pwa.1';
const ROOT_URL=new URL('./',self.registration.scope);
const ASSETS=[
  ['index.html','html'],['app.js','js'],['manifest.webmanifest','manifest'],
  ['icon-192.png','png'],['icon-512.png','png'],['apple-touch-icon.png','png']
];
function assetURL(path){return new URL(path,ROOT_URL).href;}
// Static hosting canonicalizes index.html to the scope root. Fetch that exact
// document directly; the stable cache key remains index.html for both entries.
function networkURL(path){return path==='index.html'?ROOT_URL.href:assetURL(path);}
async function validProgramResponse(response,path,kind){
  if(!response||response.status!==200||response.redirected||response.type==='opaque')return false;
  if(response.url){const actual=new URL(response.url),expected=new URL(networkURL(path));if(actual.origin!==expected.origin||actual.pathname!==expected.pathname)return false;}
  const type=(response.headers.get('Content-Type')||'').split(';')[0].trim().toLowerCase();
  if(kind==='html')return type==='text/html'&&(await response.clone().text()).includes('name="plo-shell" content="PLO-PWA-'+APP_VERSION+'"');
  if(kind==='js')return ['text/javascript','application/javascript'].includes(type)&&(await response.clone().text()).startsWith('/* PLO-PWA '+APP_VERSION+' */');
  if(kind==='manifest'){
    if(!['application/manifest+json','application/json'].includes(type))return false;
    try{const doc=await response.clone().json();return doc.name==='PLO'&&doc.plo_build===APP_VERSION;}catch(_){return false;}
  }
  return kind==='png'&&type==='image/png';
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE_NAME);
  try{
    for(const [path,kind] of ASSETS){
      const response=await fetch(new Request(networkURL(path),{cache:'reload',credentials:'same-origin',redirect:'error'}));
      if(!(await validProgramResponse(response,path,kind)))throw new Error('Not a verified PLO program resource: '+path);
      await cache.put(assetURL(path),response);
    }
  }catch(error){await caches.delete(CACHE_NAME);throw error;}
})()));
// Deliberately no skipWaiting or clients.claim. Existing input is never reloaded.
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(CACHE_PREFIX)&&name!==CACHE_NAME)await caches.delete(name);
})()));
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==ROOT_URL.origin)return;
  const isEntry=request.mode==='navigate'&&(url.pathname===ROOT_URL.pathname||url.pathname===new URL('index.html',ROOT_URL).pathname);
  const asset=ASSETS.find(([path])=>url.pathname===new URL(path,ROOT_URL).pathname);
  if(!isEntry&&!asset)return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE_NAME),path=isEntry?'index.html':asset[0],kind=isEntry?'html':asset[1];
    const stored=await cache.match(assetURL(path));
    if(stored)return stored;
    const response=await fetch(new Request(networkURL(path),{cache:'reload',credentials:'same-origin',redirect:'error'}));
    if(!(await validProgramResponse(response,path,kind)))throw new Error('Unverified program response');
    await cache.put(assetURL(path),response.clone());return response;
  })());
});
self.addEventListener('message',event=>{
  if(event.data?.type!=='VERIFY_OFFLINE'||!event.ports?.[0])return;
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE_NAME);let ready=true;
    for(const [path] of ASSETS)if(!(await cache.match(assetURL(path))))ready=false;
    event.ports[0].postMessage({ready,version:APP_VERSION,cache:CACHE_NAME});
  })());
});
