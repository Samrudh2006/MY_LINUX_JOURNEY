const CACHE_NAME = 'samrudh-soc-offline-v14';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './data.js',
  './interview_data.js',
  './incident_labs_data.js',
  './visuals.js',
  './advanced_domains_data.js',
  './cheatsheet_data.js',
  './features.js',
  './soc-labs.js',
  './app.js',
  './logo.png',
  './favicon.svg',
  './icon-192.png',
  './icon-512.png',
  './splash_cyber_bg.png',
  './manifest.json',
  './assets/splash_intro.mp4',
  './assets/splash_intro_mobile.mp4'
];

self.addEventListener('install', (event) => { event.waitUntil(self.skipWaiting());
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request) || caches.match('./index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const fetchPromise = fetch(request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          caches.open(CACHE_NAME).then((cache) => cache.put(request, networkResponse.clone()));
        }
        return networkResponse;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
