// Author::ImaadUllahKhanYameen
// Offline support for the web version. The page itself is always fetched fresh first (cache only
// when offline), so an update shows at once. Hashed files (assets/*) never change, so they are cache-first.
const CACHE_NAME = 'adswatcher-shell-v16';
// Relative paths: the web version lives in a sub-folder of the website.
const APP_SHELL = ['./', './index.html', './manifest.webmanifest', './icon.svg'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const old = keys.filter((key) => key !== CACHE_NAME);
    await Promise.all(old.map((key) => caches.delete(key)));
    await self.clients.claim();
    // Pages opened by an older version may show an old build: reload them once.
    if (old.length) (await self.clients.matchAll({ type: 'window' })).forEach((client) => client.navigate(client.url));
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  const page = request.mode === 'navigate' || request.destination === 'document' || url.pathname.endsWith('/') || url.pathname.endsWith('.html');
  if (page) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('./index.html'))),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    }),
  );
});
