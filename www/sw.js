/* Service Worker de "Clasificación de los peques" (PWA).
   - Precachea el "app shell" para que abra sin conexión.
   - CDN (Ionic, Supabase-js): cache-first (recursos versionados).
   - Supabase (datos y realtime): siempre red, nunca cache.
   Sube CACHE_VERSION cuando cambies estos archivos para forzar actualización. */
const CACHE_VERSION = 'peques-v1';
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }

  // Datos y tiempo real de Supabase: siempre a la red (no cachear).
  if (url.hostname.endsWith('supabase.co')) return;

  // Navegación: red primero; si no hay conexión, servimos el index cacheado.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((c) => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Librerías de CDN (Ionic, Supabase): cache-first (versionadas).
  if (url.hostname === 'cdn.jsdelivr.net') {
    event.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE_VERSION).then((c) => c.put(req, copy));
        return res;
      }))
    );
    return;
  }

  // Recursos propios: cache-first con respaldo de red.
  event.respondWith(caches.match(req).then((cached) => cached || fetch(req)));
});
