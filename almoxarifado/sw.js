/* TERMINAL ADMOPER ALMOXARIFADO 1CIA PMA (extensão do ADMOPER GESTÃO) — guarda só a casca (abertura, ícones e config). O terminal vem sempre do servidor. */
const CACHE = 'almox-casca-v1.9g';
const ARQS = ['./', './index.html', './manifest.webmanifest', '../config.js', '../icons/icon-192.png', '../icons/icon-512.png', '../icons/favicon-48.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(ARQS.map(a => c.add(a).catch(() => null)))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf('almox-casca-') === 0 && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  /* rede primeiro, sem o cache do navegador (pega a casca nova na hora); sem internet, usa a guardada */
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
