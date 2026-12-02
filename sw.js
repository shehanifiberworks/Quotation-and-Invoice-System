/* SFW Quotation and Invoice System — PWA offline shell v33 */
'use strict';
const APP_VERSION = 'sfw-pwa-v33-20261202';
const ASSET_CACHE = 'sfw-static-' + APP_VERSION;
const PAGE_CACHE = 'sfw-pages-' + APP_VERSION;
const ORIGIN = self.location.origin;
const BASE = new URL('./', self.location.href);
const PATHS = [
 './index.html', './documents.html', './site.webmanifest',
 './favicon.ico', './favicon-16x16.png', './favicon-32x32.png',
 './apple-touch-icon.png', './icon-192.png', './icon-512.png',
 './icon-192-maskable.png', './icon-512-maskable.png',
 './cloud/cloud-client.js',
 './image/Logo01.png', './image/Logo02.png', './image/Delivery Sheet.jpg',
 './image/sign.png', './image/0123 copy.png', './image/favicon.ico',
 './image/html2pdf.bundle.min.js', './image/tailwind.min.js',
 './image/qrcode-offline.js'
];
const assetURLs = new Set(PATHS.map(p => new URL(p,BASE).href));
function withinApp(url) {
  return url.origin===ORIGIN && url.pathname.startsWith(BASE.pathname);
}
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const pages=await caches.open(PAGE_CACHE);
    // Core shell must cache successfully or offline mode cannot be guaranteed.
    await pages.add(new Request(new URL('./index.html',BASE), {cache:'reload'}));
    await Promise.allSettled([ './documents.html' ].map(async p => {
      await pages.add(new Request(new URL(p,BASE), {cache:'reload'}));
    }));
    const assets=await caches.open(ASSET_CACHE);
    await Promise.allSettled(PATHS.filter(p=>p!=='./index.html'&&p!=='./documents.html').map(async p => {
      await assets.add(new Request(new URL(p,BASE), {cache:'reload'}));
    }));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names=await caches.keys();
    await Promise.all(names.filter(name=>name.startsWith('sfw-')&&! [ASSET_CACHE,PAGE_CACHE].includes(name)).map(name=>caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  // Never intercept Google Apps Script calls, credentials, downloads or remote APIs.
  if(!withinApp(url))return;
  if(req.mode==='navigate'){
    event.respondWith((async()=>{
      const cache=await caches.open(PAGE_CACHE);
      try{
        const response=await fetch(req);
        if(response.ok && response.type==='basic' && (url.pathname.endsWith('/') || url.pathname.endsWith('.html'))){
          const pageURL=url.pathname.endsWith('/')?new URL('./index.html',BASE):new URL(url.pathname,url.origin);
          await cache.put(pageURL.href,response.clone());
        }
        return response;
      }catch(err){
        const key=url.pathname.endsWith('/')?new URL('./index.html',BASE).href:new URL(url.pathname,url.origin).href;
        return (await cache.match(key))||(await cache.match(new URL('./index.html',BASE).href))||Response.error();
      }
    })());
    return;
  }
  const absoluteURL=new URL(url.pathname,url.origin).href;
  if(!assetURLs.has(absoluteURL))return;
  event.respondWith((async()=>{
    const cache=await caches.open(ASSET_CACHE);
    const cached=await cache.match(absoluteURL);
    if(cached)return cached;
    try{
      const response=await fetch(req);
      if(response.ok && response.type==='basic')await cache.put(absoluteURL,response.clone());
      return response;
    }catch(err){return Response.error();}
  })());
});
