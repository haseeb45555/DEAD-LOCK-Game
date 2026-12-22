// DEAD LOCK fast load: service worker DISABLED. Stale SW cache blocked
// startup on the user PC, so unregister any old worker and clear caches.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations()
    .then(rs => Promise.all(rs.map(r => r.unregister()))).catch(() => {});
}
if (window.caches) caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k)))).catch(() => {});
