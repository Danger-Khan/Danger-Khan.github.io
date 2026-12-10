// Author::ImaadUllahKhanYameen
// MarbleCheck offline cache. Only this site's own files are kept; server calls always go to the network.
const CACHE = 'marblecheck-dbf54f72e9';
const FILES = ["./", "apple-touch-icon.png", "assets/html2canvas-DF_l1Y4D.js", "assets/index-BD4WhJB9.js", "assets/index-C5uHHmpF.css", "assets/index.es-DbMsq6JH.js", "assets/purify.es-B_dfWLHp.js", "assets/web-BCr5bXvJ.js", "assets/web-CHU4wTr4.js", "assets/web-CkF1YjgY.js", "assets/web-DkJxslj2.js", "icon-192.png", "icon-512.png", "icon-maskable.png", "index.html", "manifest.webmanifest"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((names) => Promise.all(names.filter((n) => n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});
