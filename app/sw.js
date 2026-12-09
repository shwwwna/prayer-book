// Offline support: every file is cached on install and served from the cache.
// After changing any file, bump VERSION so installed copies pick up the change.

const VERSION = '15';
const CACHE = `prayer-book-${VERSION}`;

const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/style.css',
  './js/app.js',
  './js/render.js',
  './js/store.js',
  './js/calendar.js',
  './js/orthocal.js',
  './js/content/index.js',
  './js/content/shared.js',
  './js/content/daily.js',
  './js/content/communion.js',
  './js/content/occasions.js',
  './js/content/saints.js',
  './js/content/jump.js',
  './js/content/hapgood.js',
  './js/content/podcast.js',
  './fonts/AtkinsonHyperlegibleNext.woff2',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('prayer-book-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const hit = await caches.match(request, { ignoreSearch: true });
    if (hit) return hit;
    if (request.mode === 'navigate') {
      const shell = await caches.match('./index.html');
      if (shell) return shell;
    }
    return fetch(request);
  })());
});
