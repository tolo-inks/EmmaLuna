/* Permite jugar sin internet. Primero busca en la red (para recibir mejoras) y si falla usa la copia. */
const VOCES = 'emmaluna-voz-3'; // súbele el número si vuelves a grabar
const CACHE = 'emmaluna-v4';
const ARCHIVOS = ['./', 'index.html', 'css/estilos.css', 'js/voz.js', 'js/audio.js', 'js/dibujos.js', 'js/datos.js', 'js/juegos.js', 'js/app.js', 'manifest.webmanifest', 'img/logo.webp', 'img/favicon.png', 'img/icono-180.png', 'img/icono-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^(crecelandia|emmaluna)-/.test(k) && k !== CACHE && k !== VOCES).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.url.includes('/voz/')) { // los audios no cambian: primero la copia guardada
    return e.respondWith(caches.open(VOCES).then(c => c.match(e.request.url).then(r => r || fetch(e.request.url).then(n => { if (n.ok) c.put(e.request.url, n.clone()); return n; }))));
  }
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
