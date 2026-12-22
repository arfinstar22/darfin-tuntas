// Service worker Darfin Tuntas: cache-first untuk aset lokal agar aplikasi bisa dipakai offline.
const CACHE = 'darfin-tuntas-v11';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/base.css',
  './css/components.css',
  './css/pages.css',
  './js/app.js',
  './js/config.js',
  './js/quiz.js',
  './js/store.js',
  './js/ui.js',
  './js/sessions.js',
  './js/views/parts.js',
  './js/views/home.js',
  './js/views/study.js',
  './js/views/stats.js',
  './js/views/materials.js',
  './js/data/index.js',
  './js/data/utbk.js',
  './js/data/cpns.js',
  './js/data/tka.js',
  './js/data/smp.js',
  './js/data/materials.js',
  './js/data/extra.js',
  './js/data/catalog.js',
  './js/data/generators/engine.js',
  './js/data/generators/utbk.js',
  './js/data/generators/cpns.js',
  './js/data/generators/tka.js',
  './js/data/generators/smp.js',
  './js/data/generators/index.js',
  './assets/fonts/baloo2-latin.woff2',
  './assets/fonts/nunito-latin.woff2',
  './assets/fonts/nunito-italic-latin.woff2',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png',
  './assets/icons/favicon-64.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put('./index.html', copy));
          return response;
        })
        .catch(async () => (await caches.match('./index.html')) || (await caches.match('./')) || Response.error()),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    }),
  );
});
