// Appli MapLab : le site marche même avec une mauvaise connexion,
// et prévient des nouvelles maps (quand le navigateur le permet).
const CACHE = 'maplab-v2';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'og.png', 'plus.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== 'maplab-meta').map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Toujours la version en ligne d'abord (le site change souvent), le cache seulement si pas de réseau.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && !url.pathname.endsWith('.json')) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('./'))));
});

// Vérifie les nouvelles maps en arrière-plan (Chrome / Android avec l'appli installée)
async function checkMaps() {
  const meta = await caches.open('maplab-meta');
  const old = await meta.match('maps-vues');
  const seen = old ? await old.json() : null;
  const r = await fetch('maps.json', { cache: 'no-store' });
  if (!r.ok) return;
  const maps = (await r.json()).maps || [];
  if (Array.isArray(seen)) {
    for (const m of maps.filter(m => !seen.includes(m.id))) {
      await self.registration.showNotification('MapLab', { body: 'Nouvelle map MapLab : ' + (m.titre || ''), icon: 'icons/icon-192.png', tag: 'map-' + m.id });
    }
  }
  await meta.put('maps-vues', new Response(JSON.stringify(maps.map(m => m.id))));
}
self.addEventListener('periodicsync', e => { if (e.tag === 'maps') e.waitUntil(checkMaps()); });
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.openWindow('./#maps'));
});
