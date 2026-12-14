importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js');
importScripts('firebase-config.js?v=5');

if (!firebase.apps.length) {
  firebase.initializeApp(FIREBASE_CONFIG);
}

const messaging = firebase.messaging();

// Wajib untuk Android agar notifikasi tetap muncul saat Chrome ditutup/background
// Wajib untuk Android agar notifikasi tetap muncul saat Chrome ditutup/background
messaging.onBackgroundMessage(function(payload) {
  const n = payload.data || payload.notification || {};
  const title = n.title || 'Pesan Baru · Fuel Star W.A';
  const options = {
    body: n.body || 'Ada pesan masuk baru.',
    icon: 'https://ikfsufde-eng.github.io/rekombbmcilacap/icon-192.png',
    badge: 'https://ikfsufde-eng.github.io/rekombbmcilacap/icon-192.png',
    vibrate: [200, 100, 200],
    tag: 'fuelstar-chat',
    renotify: true,
    requireInteraction: true,
    data: {
      url: n.url || 'https://ikfsufde-eng.github.io/rekombbmcilacap/dashboard-chat.html'
    }
  };
  return self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url)
    || 'https://ikfsufde-eng.github.io/rekombbmcilacap/dashboard-chat.html';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(clientList) {
      for (let i = 0; i < clientList.length; i++) {
        const client = clientList[i];
        if (client.url.includes('dashboard-chat') && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
