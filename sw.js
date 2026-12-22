// Офлайн-кэш. Версия и список файлов подставляются при сборке.
const V = 'mlf-f7f4662eb7', FILES = ["./","style.css","app.js","manifest.webmanifest","assets/fonts/sofia-sans-condensed-cyrillic-600-normal.woff2","assets/fonts/sofia-sans-condensed-latin-600-normal.woff2","assets/fonts/sofia-sans-condensed-cyrillic-700-normal.woff2","assets/fonts/sofia-sans-condensed-latin-700-normal.woff2","assets/fonts/sofia-sans-condensed-cyrillic-800-normal.woff2","assets/fonts/sofia-sans-condensed-latin-800-normal.woff2","assets/fonts/sofia-sans-cyrillic-500-normal.woff2","assets/fonts/sofia-sans-latin-500-normal.woff2","assets/fonts/sofia-sans-cyrillic-600-normal.woff2","assets/fonts/sofia-sans-latin-600-normal.woff2","assets/icons/icon.svg","assets/icons/icon-192.png","assets/icons/icon-512.png","assets/icons/icon-maskable-512.png","assets/icons/apple-touch-icon.png"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('mlf-') && n !== V).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(V).then(async (c) => (await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
