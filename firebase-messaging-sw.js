importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js');
importScripts('firebase-config.js?v=5');

if (!firebase.apps.length) {
  firebase.initializeApp(FIREBASE_CONFIG);
}

// Jalur bawaan FCM (1 notifikasi terkuat langsung dari sistem operasi/browser)
const messaging = firebase.messaging();

// Buka atau fokus ke dashboard-chat.html saat notifikasi diklik
self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  const targetUrl = 'https://ikfsufde-eng.github.io/rekombbmcilacap/dashboard-chat.html';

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
