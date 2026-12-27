// Offline support: every file is cached on install and served from the cache.
// VERSION and FILES are written by scripts/stamp-sw.mjs (npm run stamp): run it after
// changing any file, before deploying, so installed copies pick up the change.

const VERSION = '76f4f421e6';
const CACHE = `prayer-book-${VERSION}`;

const FILES = [
  './',
  './css/style.css',
  './fonts/AtkinsonHyperlegibleNext.woff2',
  './icons/apple-touch-icon.png',
  './icons/feasts/annunciation.jpg',
  './icons/feasts/ascension.jpg',
  './icons/feasts/dormition.jpg',
  './icons/feasts/exaltation.jpg',
  './icons/feasts/meeting.jpg',
  './icons/feasts/nativity-theotokos.jpg',
  './icons/feasts/nativity.jpg',
  './icons/feasts/palm-sunday.jpg',
  './icons/feasts/pascha.jpg',
  './icons/feasts/pentecost.jpg',
  './icons/feasts/theophany.jpg',
  './icons/feasts/transfiguration.jpg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/icon.svg',
  './index.html',
  './js/app.js',
  './js/calendar.js',
  './js/content/akathist.js',
  './js/content/childbirth.js',
  './js/content/communion.js',
  './js/content/confession-questions.js',
  './js/content/daily.js',
  './js/content/examination.js',
  './js/content/family.js',
  './js/content/hapgood.js',
  './js/content/healing.js',
  './js/content/index.js',
  './js/content/jump.js',
  './js/content/love.js',
  './js/content/occasions.js',
  './js/content/pascha.js',
  './js/content/podcast.js',
  './js/content/saints.js',
  './js/content/seasonal.js',
  './js/content/shared.js',
  './js/content/tones.js',
  './js/content/travel.js',
  './js/content/troparia.js',
  './js/icons.js',
  './js/orthocal.js',
  './js/render.js',
  './js/store.js',
  './manifest.webmanifest',
  './og.png',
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
