self.addEventListener("push", event => {
  let data = { title: "No title", body: "No body" };

  try {
    if (event.data) data = event.data.json();
  } catch (err) {
    console.error("Push data parse error:", err);
  }

  const options = {
    body: data.body,
    icon: data.icon || "/icon.png",
    badge: data.badge || "/icon.png",
    tag: "custom-push",
    renotify: true,
    vibrate: [200, 100, 200],
    data: { url: data.url || "/", payload: data },
    actions: [
      { action: "open", title: "Open" },
      { action: "dismiss", title: "Dismiss" },
    ],
  };

  event.waitUntil(
    (async () => {
      await self.registration.showNotification(data.title, options);
      const clientsList = await self.clients.matchAll({ includeUncontrolled: true });
      for (const client of clientsList) {
        client.postMessage({ type: "PUSH_NOTIFICATION", payload: data });
      }
    })()
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const { url } = event.notification.data || {};
  event.waitUntil(
    (async () => {
      const allClients = await self.clients.matchAll({ includeUncontrolled: true });
      if (event.action === "dismiss") return;
      if (allClients.length > 0) {
        const client = allClients[0];
        client.focus();
        client.navigate(url || "/");
      } else {
        await self.clients.openWindow(url || "/");
      }
    })()
  );
});
