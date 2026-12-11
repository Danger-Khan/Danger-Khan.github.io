// Author::ImaadUllahKhanYameen
// MarbleCheck offline cache. Only this site's own files are kept; server calls always go to the network.
const CACHE = 'marblecheck-0de56fde20';
const FILES = ["./", "apple-touch-icon.png", "assets/html2canvas-CCeIF9_a.js", "assets/index-C5uHHmpF.css", "assets/index-DwhtOaIy.js", "assets/index.es-CLOT6ynd.js", "assets/purify.es-B_dfWLHp.js", "assets/web-CVybYy-5.js", "assets/web-QDG7DwUZ.js", "assets/web-eaSsOJdu.js", "assets/web-g0jWItSp.js", "icon-192.png", "icon-512.png", "icon-maskable.png", "index.html", "manifest.webmanifest"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((names) => Promise.all(names.filter((n) => n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});
