const CACHE_NAME = 'your-place-pwa-v1';
const ASSETS_TO_CACHE = [
  '/YourPlace/',
  '/YourPlace/index.html',
  '/YourPlace/manifest.json',
  '/YourPlace/icons/icon-192.png',
  '/YourPlace/icons/icon-512.png',
  '/YourPlace/icons/apple-icon-180.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});