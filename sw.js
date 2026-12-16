// Alemán: funciona sin conexión (menos los audios). Primero internet; si no hay, lo guardado.
const C = 'aleman-v10', F = ['./', 'base.js?v=10', 'teoria.js?v=10', 'ejercicios.js?v=10', 'traducciones.js?v=10', 'app.js?v=10', 'manifest.webmanifest', 'icono-192.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(F))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('aleman-') && k !== C).map((k) => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('.mp3')) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const cp = r.clone(); caches.open(C).then((c) => c.put(e.request, cp)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))); });
