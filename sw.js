const CACHE_NAME = 'koperasiku-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Selalu utamakan data jaringan agar sinkronisasi Firebase tetap real-time
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
