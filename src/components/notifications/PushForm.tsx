import { useEffect, useState } from "react";
import { pushService } from "../../services/pushnotification/specificpushService";
import type { SubscriptionDto } from "../../types/notification";
import { useAuth } from "../../contexts/AuthContext";

const PushForm = () => {
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [notifications, setNotifications] = useState<{ title: string; body: string }[]>([]);
  const [vapidKey, setVapidKey] = useState("");

  // Fetch VAPID public key
  useEffect(() => {
    pushService
      .getVapidPublicKey()
      .then(setVapidKey)
      .catch(err => console.error("Failed to get VAPID key:", err));
  }, []);

  // Utility: Convert base64 key
  const urlBase64ToUint8Array = (base64String: string) => {
    const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
    const rawData = window.atob(base64);
    return Uint8Array.from([...rawData].map(ch => ch.charCodeAt(0)));
  };

  // Subscribe with cleanup for mismatched VAPID keys
  const registerPush = async (reg: ServiceWorkerRegistration) => {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      alert("Please allow notifications");
      return;
    }

    if (!vapidKey) return;
    if (!user?.id) {
      console.error("❌ User ID not available, cannot subscribe to push notifications");
      return;
    }

    // Unsubscribe old subscriptions to avoid "different applicationServerKey" error
    const existing = await reg.pushManager.getSubscription();
    if (existing) {
      console.log("🧹 Existing push subscription found — unsubscribing...");
      await existing.unsubscribe();
    }

    // Create new subscription
    const subscription = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(vapidKey),
    });

    // Convert to DTO for backend
    const subscriptionDto: SubscriptionDto = pushService.pushSubscriptionToDto(subscription);

    // Ensure user.id is string
    await pushService.subscribe(subscriptionDto, String(user.id));

    console.log("✅ Push subscribed:", subscriptionDto);
  };

  // Register Service Worker and subscribe
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    navigator.serviceWorker
      .register("/service-worker.js")
      .then(async reg => {
        console.log("✅ Service Worker registered:", reg.scope);
        await registerPush(reg);
      })
      .catch(err => console.error("SW registration failed:", err));

    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === "PUSH_NOTIFICATION") {
        const { title, body } = event.data.payload;
        setNotifications(prev => [...prev, { title, body }]);
      }
    };

    navigator.serviceWorker.addEventListener("message", handleMessage);
    return () => navigator.serviceWorker.removeEventListener("message", handleMessage);
  }, [vapidKey, user]);

  // Send notification to all
  const sendAll = async () => {
    try {
      await pushService.sendToAll({
        title: title || "Untitled",
        body: message || "No message entered",
      });
      alert("📨 Notification sent!");
      setTitle("");
      setMessage("");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to send notification");
    }
  };

  return (
    <div
      style={{
        margin: "2rem auto",
        maxWidth: "500px",
        border: "1px solid #ccc",
        padding: "1.5rem",
        borderRadius: "8px",
      }}
    >
      <h3>Send Push Notification</h3>
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Notification title"
        style={{ width: "100%", marginBottom: "0.5rem", padding: "0.5rem" }}
      />
      <textarea
        value={message}
        onChange={e => setMessage(e.target.value)}
        placeholder="Notification message"
        style={{ width: "100%", height: "80px", padding: "0.5rem" }}
      />
      <button onClick={sendAll} style={{ marginTop: "1rem" }}>
        Send Notification
      </button>

      {notifications.length > 0 && (
        <div style={{ marginTop: "1rem" }}>
          <h4>📬 Received Notifications:</h4>
          <ul>
            {notifications.map((n, i) => (
              <li key={i}>
                <strong>{n.title}</strong> — {n.body}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default PushForm;
