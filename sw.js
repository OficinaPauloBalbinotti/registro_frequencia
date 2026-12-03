const CACHE='frequencia-shell-v1';
const SHELL=['./folha-frequencia.html','./pwa.js','./manifest.webmanifest','./logo-branca.png','./logopng.png','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png'];
const LIBS=['https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js','https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js','https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(SHELL);await Promise.allSettled(LIBS.map(u=>c.add(u)));})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('frequencia-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);const allowed=SHELL.map(p=>new URL(p,self.registration.scope).href);
 if(r.mode==='navigate'&&u.origin===self.location.origin&&u.href.startsWith(self.registration.scope)){e.respondWith(fetch(r).catch(()=>caches.match(new URL('./folha-frequencia.html',self.registration.scope).href)));return;}
 if(!allowed.includes(u.href)&&!LIBS.includes(u.href))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);try{const res=await fetch(r);if(res.ok||res.type==='opaque')await c.put(r,res.clone());return res;}catch{return (await c.match(r))||Response.error();}})());
});
