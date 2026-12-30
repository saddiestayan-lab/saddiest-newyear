const CACHE='saddiest-v1';
const ASSETS=['./index.html','./css/wishes.css','./js/wishes.js','./js/princess.js','./js/party3d.js','./js/particles.js','./js/admin.js'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))); });
self.addEventListener('fetch',e=>{
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(resp=>{ if(e.request.method==='GET') caches.open(CACHE).then(c=>c.put(e.request,resp.clone())); return resp; })));
});
