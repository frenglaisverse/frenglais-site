/* Frenglais · application installable.
   Règle d'or : les pages viennent TOUJOURS du réseau quand il est là (jamais de site figé) ;
   la copie locale ne sert que hors connexion. Rien de ce qui touche au paiement, au tableau de bord
   ou aux serveurs externes (Stripe, Cloudflare, GoatCounter) n'est mis en cache. */
const VERSION = 'frg-2026-12-07b', PAGES = 'frg-pages-' + VERSION, FICHIERS = 'frg-fichiers-' + VERSION;
const BASE = ['/', '/index.html', '/hors-ligne.html', '/style.css', '/typo.js', '/logo-nav.webp', '/icone-192.png'];
const JAMAIS = /^\/(tableau\/|paiement|paiement-merci|entrainer|desinscription|bon-cadeau)/;
self.addEventListener('install', e => { e.waitUntil(caches.open(PAGES).then(c => c.addAll(BASE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(K => Promise.all(K.filter(k => k.startsWith('frg-') && !k.endsWith(VERSION)).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || JAMAIS.test(u.pathname)) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(rep => { if (rep.ok) { const c = rep.clone(); caches.open(PAGES).then(x => x.put(r, c)); } return rep; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('/hors-ligne.html'))));
    return; }
  if (/\.(css|js|webp|png|jpg|jpeg|svg|woff2?|mp3|m4a|json)$/i.test(u.pathname)) {
    e.respondWith(caches.open(FICHIERS).then(c => c.match(r).then(m => { const net = fetch(r).then(rep => { if (rep.ok) c.put(r, rep.clone()); return rep; }).catch(() => m); return m || net; })));
  }
});
