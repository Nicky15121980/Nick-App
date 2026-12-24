// Macht die Nick-App offline nutzbar: erst Netz, sonst gespeicherte Version.
const CACHE = 'nick-app-v1';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'index.html', 'icon.png'])));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const kopie = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, kopie))); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
