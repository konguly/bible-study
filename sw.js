/* 先開手機裡存的，不等網路；同時在背景抓最新版，下次打開就是新的 */
var C='bible-study-shell';
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','manifest.json','icon-180.png','icon-192.png','icon-512.png'].map(function(u){return new Request(u,{cache:'reload'})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
 var u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||u.search||/version\.txt$/.test(u.pathname))return;
 var key=e.request.mode==='navigate'?'./':e.request;
 var net=fetch(e.request,{cache:'no-cache'}).then(function(r){if(!r.ok)return r;var k=r.clone();return caches.open(C).then(function(c){return c.put(key,k)}).then(function(){return r},function(){return r})});
 e.waitUntil(net.catch(function(){}));
 e.respondWith(caches.open(C).then(function(c){return c.match(key)}).then(function(r){return r||net},function(){return net}))});
