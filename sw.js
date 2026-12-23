/* Guarda só a "casca" (tela de abertura e ícones). Os dados e o app vêm sempre do servidor. */
const CACHE = 'admoper-casca-v5';
const ARQS = ['./', './index.html', './config.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/logo.png', './diario/', './diario/index.html', './diario/manifest.webmanifest', './icons/diario-192.png', './icons/diario-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  /* rede primeiro (pega casca nova), cache se estiver sem internet */
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match(u.pathname.indexOf('/diario/') >= 0 ? './diario/index.html' : './index.html'))));
});
