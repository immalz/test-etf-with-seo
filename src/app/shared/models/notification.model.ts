// notification.model.ts
export type NotificationType = 'success' | 'error' | 'info' | 'warning' | 'custom';

export interface AppNotification {
  id: number;
  message: string;
  type: NotificationType;
  duration?: number; // ms
  color?: string;    // para custom
}
