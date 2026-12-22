// Offline support for the installed web app.
// Pages and images come from the network first (so updates show up), with the cache as a fallback.
// Videos always go straight to the network: iOS needs real streaming responses to play them.
const CACHE = 'siya-tycoon-v2';
const FILES = [
  './', 'game/index.html', 'game/ludo.html', 'game/pool.html',
  'game/logo.webp', 'game/dice.webp', 'game/pool-assets/cue.png', 'game/pool-assets/cue2.png',
  'game/pool-assets/table-basecolor-512.jpg', 'game/pool-assets/table-felt-cc.jpg', 'game/pool-assets/table-wood-cc.jpg',
  'prototype/siya.webp', 'prototype/siya-roller.webp',
  'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.pathname.endsWith('.mp4') || e.request.headers.has('range')) return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match(e.request))
  );
});
