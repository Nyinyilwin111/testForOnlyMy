import { PushMessage, SendNotificationPayload, SubscriptionDto } from "../../types/notification";

const API_BASE_URL = 'http://localhost:8081/api/push';

class PushService {
  private getAuthHeader(): Record<string, string> {
    const token = localStorage.getItem("token");
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  // Convert browser PushSubscription to backend DTO
    pushSubscriptionToDto(subscription: PushSubscription): SubscriptionDto {
    const keyToBase64 = (key: ArrayBuffer | null) =>
        key ? btoa(String.fromCharCode(...new Uint8Array(key))) : "";

    return {
        endpoint: subscription.endpoint,
        keys: {
        p256dh: keyToBase64(subscription.getKey("p256dh")),
        auth: keyToBase64(subscription.getKey("auth")),
        },
    };
    }

  async getVapidPublicKey(): Promise<string> {
    const response = await fetch(`${API_BASE_URL}/vapidPublicKey`, {
      headers: { ...this.getAuthHeader(), 'Content-Type': 'application/json' },
    });
    if (!response.ok) throw new Error("Failed to fetch VAPID key");
    const data = await response.json();
    return data.publicKey;
  }

  async subscribe(subscription: SubscriptionDto, userId: string): Promise<string> {
    const response = await fetch(`${API_BASE_URL}/subscribe?userId=${userId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...this.getAuthHeader() },
      body: JSON.stringify(subscription),
    });
    if (!response.ok) throw new Error(`Subscription failed: ${response.statusText}`);
    return response.text();
  }

  async sendToAll(payload: SendNotificationPayload): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/sendAll`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...this.getAuthHeader() },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error(`Send failed: ${response.statusText}`);
    return response.json();
  }

  async sendToBranch(payload: SendNotificationPayload): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/sendBranch`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...this.getAuthHeader() },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error(`Send branch failed: ${response.statusText}`);
    return response.json();
  }

  async getUserMessages(userId: string): Promise<PushMessage[]> {
    const response = await fetch(`${API_BASE_URL}/user/${userId}`, {
      headers: { ...this.getAuthHeader(), 'Content-Type': 'application/json' },
    });
    if (!response.ok) throw new Error(`Failed to get messages: ${response.statusText}`);
    return response.json();
  }
}

export const pushService = new PushService();
