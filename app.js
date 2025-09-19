document.addEventListener("DOMContentLoaded", () => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/service-worker.js')
      .then(registration => {
        console.log("Service worker registered with scope: ", registration.scope);
      })
      .catch(error => {
        console.log("Service worker registration failed: ", error)
      });
  }

  const notifyBtn = document.getElementById("notify-btn");
  notifyBtn.addEventListener("click", () => {
    Notification.requestPermission().then(permission => {
      if (permission === "granted") {
        navigator.serviceWorker.ready.then(registration => {
          registration.showNotification('Notification granted', {
            body: "You will now receive notifications from us.",
            icon: "images/icon-192x192.png"
          });
        });
      }
    });
  });

  const statusSpan = document.getElementById("status");
  const updateOnlineStatus = () => {
    statusSpan.textContent = navigator.onLine ? 'Online' : 'Offline';
  };

  window.addEventListener("online", updateOnlineStatus);
  window.addEventListener("offline", updateOnlineStatus);
  updateOnlineStatus();
});
