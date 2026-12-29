/* 先用網路上的最新版；等 3 秒還沒來，就先開手機裡存的，網路那份到了再換掉存檔 */
var C='bible-study-shell',WAIT=3000;
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','manifest.json','icon-180.png','icon-192.png','icon-512.png'])}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
 var u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||/version\.txt$/.test(u.pathname))return;
 var key=e.request.mode==='navigate'?'./':e.request;
 var net=fetch(e.request,{cache:'no-cache'});
 var kept=net.then(function(r){if(!r.ok)return;var k=r.clone();return caches.open(C).then(function(c){return c.put(key,k)})}).catch(function(){});
 e.waitUntil(kept);
 e.respondWith(new Promise(function(ok,no){
  var t=setTimeout(function(){caches.match(key).then(function(r){if(r)ok(r)})},WAIT);
  net.then(function(r){clearTimeout(t);if(r.ok)return ok(r);caches.match(key).then(function(c){ok(c||r)})},
   function(x){clearTimeout(t);caches.match(key).then(function(c){if(c)ok(c);else no(x)})})}))});
