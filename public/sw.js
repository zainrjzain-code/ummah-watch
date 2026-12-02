/* UMMAH WATCH Service Worker — Reliable Desktop & Mobile Push Notifications */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || 'https://ummah-watch.vercel.app';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const c of clients) {
        if (c.url && c.url.includes('ummah-watch') && 'focus' in c) {
          if (targetUrl.startsWith('#') || targetUrl.includes('#admin')) {
            c.navigate(targetUrl).catch(() => {});
          }
          return c.focus();
        }
      }
      return self.clients.openWindow(targetUrl);
    })
  );
});
