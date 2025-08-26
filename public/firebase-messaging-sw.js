importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBGgqptAPSiKUuYDco_jIdLJE6ubOX3Y54",
  authDomain: "pushnotifications-573fe.firebaseapp.com",
  projectId: "pushnotifications-573fe",
  storageBucket: "pushnotifications-573fe.firebasestorage.app",
  messagingSenderId: "912865843583",
  appId: "1:912865843583:web:ef48353112119f38dba24a",
  measurementId: "G-27T5HGSG76"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    console.log(
      '[firebase-messaging-sw.js] Received background message ',
      payload
    );

    const notificationTitle = payload.notification?.title || 'New Notification';
    const notificationOptions = {
        body: payload.notification?.body || 'You have a new message',
    };
  
    self.registration.showNotification(notificationTitle, notificationOptions);
  });