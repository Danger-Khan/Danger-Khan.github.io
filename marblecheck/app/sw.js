// Author::ImaadUllahKhanYameen
// MarbleCheck offline cache. Only this site's own files are kept; server calls always go to the network.
const CACHE = 'marblecheck-30eed9704b';
const FILES = ["./", "apple-touch-icon.png", "assets/html2canvas-BNeXCOad.js", "assets/index-C9XxDT9u.css", "assets/index-EAPA9VUi.js", "assets/index.es-CP1ucIlj.js", "assets/purify.es-B_dfWLHp.js", "assets/web-BU1BnSPM.js", "assets/web-Dpm6Ei4X.js", "assets/web-UU2xkvAE.js", "assets/web-sT7fNp0F.js", "icon-192.png", "icon-512.png", "icon-maskable.png", "index.html", "manifest.webmanifest"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((names) => Promise.all(names.filter((n) => n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});
