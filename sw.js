// Caches the game so it opens offline after the first visit.
const CACHE = 'siya-tycoon-v1';
const FILES = [
  './', 'game/index.html', 'game/ludo.html', 'game/pool.html',
  'game/logo.webp', 'game/dice.webp', 'game/pool-assets/cue.png', 'game/pool-assets/cue2.png',
  'game/pool-assets/table-basecolor-512.jpg', 'game/pool-assets/table-felt-cc.jpg', 'game/pool-assets/table-wood-cc.jpg',
  'prototype/siya.webp', 'prototype/siya-roller.webp', 'prototype/roller.mp4',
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
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
