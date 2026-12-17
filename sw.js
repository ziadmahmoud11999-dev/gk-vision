const C='gkv-5';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
if(/\/(splash(_land)?|login_bg)\.jpg$/.test(r.url)){e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}))));return}
if(r.url.indexOf('https://www.gstatic.com/firebasejs/')==0){e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}))));return}
if(r.mode!=='navigate')return;
e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(C).then(h=>h.put('./',c));return x}).catch(()=>caches.match('./')))});
