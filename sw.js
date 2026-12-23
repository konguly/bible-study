var C='bible-study-shell';
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','manifest.json','icon-180.png','icon-192.png','icon-512.png'])}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/version\.txt$/.test(u.pathname))return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(function(r){if(r.ok){var k=r.clone();caches.open(C).then(function(c){c.put(e.request.mode==='navigate'?'./':e.request,k)})}return r}).catch(function(){return caches.match(e.request.mode==='navigate'?'./':e.request)}))});
