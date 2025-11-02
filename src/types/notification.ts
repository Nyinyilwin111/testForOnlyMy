export interface SubscriptionDto {
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
}

export interface PushMessage {
  senderName: string;
  id?: string;
  message: string;
  dateTime: string;
  sentToAll: boolean;
  branch?: Branch;
  createdUserId?: string;
  recipientUser?: User;
}

export interface User {
  id: string;
  email: string;
  subscriptions: SubscriptionEntity[];
}

export interface Branch {
  id: string;
  name: string;
}

export interface SubscriptionEntity {
  endpoint: string;
  p256dh: string;
  auth: string;
}

export interface SendNotificationPayload {
  title: string;
  body: string;
  sentuserId?: string;
  branchId?: string;
}