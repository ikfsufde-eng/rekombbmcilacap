importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js');
importScripts('firebase-config.js?v=5');

if (!firebase.apps.length) {
  firebase.initializeApp(FIREBASE_CONFIG);
}

const messaging = firebase.messaging();

// Fungsi utama pemuncul pop-up notifikasi saat aplikasi/tab ditutup
messaging.onBackgroundMessage(function(payload) {
  const notif = payload.notification || {};
  const data = payload.data || {};
  const title = notif.title || data.title || 'Pesan Baru · Fuel Star W.A';

  return self.registration.showNotification(title, {
    body: notif.body || data.body || 'Ada pesan masuk baru.',
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    tag: data.room || 'fuelstar-chat',
    renotify: true,
    vibrate: [200, 100, 200]
  });
});

// Fungsi saat notifikasi diklik -> buka halaman dashboard-chat.html
self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(clientList) {
      for (let i = 0; i < clientList.length; i++) {
        const client = clientList[i];
        if (client.url.includes('dashboard-chat.html') && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow('dashboard-chat.html');
      }
    })
  );
});
