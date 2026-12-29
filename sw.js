const CACHE = 'canavstudy-v2.2';
const ASSETS = [
  './',
  './index.html',
  './lessons.js',
  './media/row-1.png',
  './media/row-2.png',
  './media/row-3.png',
  './media/row-4.png',
  './media/sig-1.png',
  './media/sig-2.png',
  './media/sig-3.png',
  './media/sig-4.png',
  './manifest.webmanifest',
  './data/tracks.json',
  './data/pstar.json',
  './data/private-pack.enc.json'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(e.request))
  );
});
