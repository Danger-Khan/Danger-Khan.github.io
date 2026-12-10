// Author::ImaadUllahKhanYameen
// WatchNext offline cache. Only this site's own files are kept; server calls always go to the network.
const CACHE = 'watchnext-b0490499cc';
const FILES = ["./", "apple-touch-icon.png", "assets/blueprint-CvbbfbBg.png", "assets/city-XlmZGy4i.png", "assets/factory-B7ihekwE.png", "assets/index-BT5qJhRZ.js", "assets/index-plffrNd0.css", "assets/neuron-B7X91naP.png", "assets/pcb-Vml74vp5.png", "assets/river-X6Z0f_x5.png", "assets/space-DKohaCze.png", "assets/tree-BYQ_yMWo.png", "assets/under-construction-Bxucq6_n.png", "assets/web-Dj9pE7ib.js", "icon-192.png", "icon-512.png", "icon-maskable.png", "index.html", "manifest.webmanifest"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((names) => Promise.all(names.filter((n) => n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});
