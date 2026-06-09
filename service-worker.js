const CACHE_NAME = 'meu-pwa-cache-v1';

const uristocache = [
  './',
  './login.html',
  '../css/reset.css',
  '../css/login.css',
  '../js/login.js',
  './images/logochampionsfinal.png',
  './images/icon-192.png',
  './images/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache aberto com sucesso!');
        return cache.addAll(uristocache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
  );
});