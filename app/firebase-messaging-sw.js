// Firebase Cloud Messaging service worker. The web SDK looks for
// this file at the app's root by default. Without it, calling
// `getToken()` throws `firebase_messaging/failed-service-worker-
// registration` and the app's boot path errors out.
//
// Minimal valid SW: import the compat SDKs, initialize with the same
// FirebaseOptions the app uses (mirrors lib/firebase_options.dart →
// `web`), wire `firebase.messaging()`. No custom onBackgroundMessage
// handler — FCM's default behavior is fine; we render foreground
// notifications via flutter_local_notifications.

importScripts(
  'https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js'
);
importScripts(
  'https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js'
);

firebase.initializeApp({
  apiKey: 'AIzaSyBuylN01dB_wNn_73ZgsXtWel2X_1mkam0',
  appId: '1:921934777517:web:82c7a15dd4bbd139644a24',
  messagingSenderId: '921934777517',
  projectId: 'stayrai-app',
  authDomain: 'stayrai-app.firebaseapp.com',
  storageBucket: 'stayrai-app.appspot.com',
});

const messaging = firebase.messaging();
