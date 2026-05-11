const CACHE_NAME = 'memory-trainer-v1';
const ASSETS_TO_CACHE = [
  'index.html',
  'manifest.json'
   如果你还有额外的 CSSJS图片文件，请一并加入列表
];

self.addEventListener('install', (event) = {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) = {
      console.log('缓存静态资源');
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

self.addEventListener('activate', (event) = {
  event.waitUntil(
    caches.keys().then((keys) = {
      return Promise.all(
        keys.filter(key = key !== CACHE_NAME).map(key = caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) = {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) = {
      return cachedResponse  fetch(event.request);
    })
  );
});