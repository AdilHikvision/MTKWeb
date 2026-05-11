importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDCV_dULNkIjX4LCb0AeVCi2hqu2ODds6A",
  authDomain: "eastpark-c2d15.firebaseapp.com",
  projectId: "eastpark-c2d15",
  storageBucket: "eastpark-c2d15.firebasestorage.app",
  messagingSenderId: "293465320386",
  appId: "1:293465320386:web:149286e3ec82eaba59445b"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const notification = payload.notification ?? {};
  const title = notification.title ?? "Bildiriş";
  const body = notification.body ?? "";
  self.registration.showNotification(title, {
    body,
    icon: "/icons/Icon-192.png",
  });
});
