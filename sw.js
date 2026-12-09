const CACHE = 'hse-dabaa-v32';
const CORE = ['./', 'index.html', 'manifest.webmanifest',
  'assets/logo-dark-PBSMFZYN.png', 'assets/logo-mark-VENZY6O4.png', 'assets/logo-white-2LZDOJWB.png', 'assets/logo-word-PJDNB6HT.png', 'assets/obs-logo.jpg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
  'file-37c258e0.docx', 'file-070c81b7.docx', 'file-b607335a.docx',
  'file-e5a93fe2.docx', 'file-4c4ac195.docx', 'file-6cad8f59.docx',
  'file-c13e3d97.docx', 'file-f8150df9.docx', 'file-ba7fbfce.docx',
  'file-47214759.docx', 'file-335c3fe7.docx', 'file-6bbc30c2.docx', 'file-ppe.docx'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  const shell = e.request.mode === 'navigate' || /\/(app\.js|app\.css|index\.html|sw\.js)$/.test(u.pathname) || u.pathname.endsWith('/');
  if (shell) {
    e.respondWith(fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(e.request).then((h) => h || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
    return res;
  }).catch(() => caches.match('index.html'))));
});
