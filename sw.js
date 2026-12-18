/* Service worker: l'app funziona offline dopo la prima apertura.
   Con internet cerca sempre la versione più recente; senza internet usa la copia salvata.
   Quando modifichi i file, cambia CACHE (es. v4) per ripulire le copie vecchie. */
const CACHE = 'dietro-la-macchina-v13';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  // cache:'reload' evita di salvare copie vecchie rimaste nella cache del browser
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(FILES.map(f => c.add(new Request(f, { cache: 'reload' })))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== 'dlm-stills').map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Rete prima (versione aggiornata), cache come riserva quando sei offline.
self.addEventListener('fetch', e => {
  const req = e.request;
  const u = new URL(req.url);
  // Fotogrammi di Wikimedia Commons: cache-first, salvati dopo la prima visualizzazione
  if (req.method === 'GET' && req.destination === 'image' && /(^|\.)wikimedia\.org$/.test(u.hostname)) {
    e.respondWith(caches.open('dlm-stills').then(c => c.match(req).then(hit => hit || fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone()); return res; }))));
    return;
  }
  if (req.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(
    fetch(req.url, { cache: 'no-cache' })
      .then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined))
      )
  );
});
