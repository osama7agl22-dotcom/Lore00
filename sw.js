const V='793cd0c88a',C='lk-'+V;importScripts('key.js');
const SH=['./','key.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png'],base=new URL('./',self.location).pathname;
const T={html:'text/html;charset=utf-8',js:'text/javascript;charset=utf-8',json:'application/json;charset=utf-8',svg:'image/svg+xml;charset=utf-8'};
let memo;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(SH.map(u=>new Request(u,{cache:'reload'})));const r=await fetch('d.bin',{cache:'reload'});if(r.ok)await c.put('d.bin',r);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('lk-')&&k!==C&&k!=='lk-fonts')await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='reset'){memo=null;e.ports[0]?.postMessage(1)}});
const files=async()=>{if(memo)return memo;try{const k=await LoreKey.get(),r=k&&await(await caches.open(C)).match('d.bin');return r?memo=await LoreKey.unseal(k,await r.arrayBuffer()):null}catch{return null}};
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith((async()=>{const c=await caches.open('lk-fonts'),m=await c.match(e.request);if(m)return m;const r=await fetch(e.request);if(r.ok||r.type==='opaque')e.waitUntil(c.put(e.request,r.clone()));return r})());
if(u.origin!==location.origin||!u.pathname.startsWith(base))return;
let p=decodeURIComponent(u.pathname.slice(base.length));if(/(^|\/)sw\.js$|^(k\.json|d\.bin)$/.test(p))return;
if(!p||p.endsWith('/'))p+='index.html';
e.respondWith((async()=>{const f=u.searchParams.has('new')?null:await files();
if(f&&e.request.mode==='navigate'&&e.request.destination==='document'){if(p!=='index.html')return Response.redirect(base,302);p='shell.html'}
if(f&&p in f)return new Response(f[p],{headers:{'Content-Type':T[p.split('.').pop()]||'text/plain;charset=utf-8'}});
const nav=e.request.mode==='navigate',c=await caches.open(C),key=nav?'./':p;
if(nav&&p!=='index.html')return Response.redirect(base,302);
try{const r=await fetch(nav?new Request(e.request.url,{cache:'no-cache'}):e.request);if(r.ok)return r}catch{}
return await c.match(key)||Response.error()})())});
