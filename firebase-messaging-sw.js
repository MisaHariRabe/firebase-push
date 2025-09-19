importScripts('https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js');

const firebaseConfig = {
  apiKey: "AIzaSyCTwn2MgbS-n7O2hxp0GRBxjPdZoMr3d4o",
  authDomain: "fir-push-misa.firebaseapp.com",
  projectId: "fir-push-misa",
  storageBucket: "fir-push-misa.firebasestorage.app",
  messagingSenderId: "203438438432",
  appId: "1:203438438432:web:bc542ddc65ad0ca0e62445"
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("Message reçu en arrière plan : ", payload);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: "images/icon-192x192.png"
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
