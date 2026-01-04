// notification.service.ts
import { Injectable, signal } from '@angular/core';
import { AppNotification, NotificationType } from '../models/notification.model';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private _notifications = signal<AppNotification[]>([]);
  readonly notifications = this._notifications.asReadonly();

  private counter = 0;

  show(
    message: string,
    options?: { type?: NotificationType; duration?: number; color?: string }
  ) {
    const id = ++this.counter;
    const type = options?.type ?? 'info';
    const duration = options?.duration ?? 3000;
  
    const notification: AppNotification = {
      id,
      message,
      type,
      duration,
      color: options?.color,
    };
  
    this._notifications.update(list => [...list, notification]);
  
    if (duration && duration > 0) {
      // Si hay varias activas, escalona la salida
      const offset = Math.min(this._notifications().length * 100, 300);
      setTimeout(() => this.fadeOutAndDismiss(id, offset), duration);
    }
  }

  success(message: string, duration = 2500) {
    this.show(message, { type: 'success', duration });
  }

  error(message: string, duration = 3000) {
    this.show(message, { type: 'error', duration });
  }

  info(message: string, duration = 2500) {
    this.show(message, { type: 'info', duration });
  }

  warning(message: string, duration = 3000) {
    this.show(message, { type: 'warning', duration });
  }

  custom(message: string, color: string, duration = 2500) {
    this.show(message, { type: 'custom', color, duration });
  }

  dismiss(id: number) {
    this._notifications.update(list => list.filter(n => n.id !== id));
  }

  clearAll() {
    this._notifications.set([]);
  }

  fadeOutAndDismiss(id: number, delay = 0) {
    const toast = document.querySelector(`.toast[data-id="${id}"]`);
    if (toast) {
      setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => {
          this._notifications.update(list => list.filter(n => n.id !== id));
        }, 400); // duración del fadeOut
      }, delay);
    } else {
      this._notifications.update(list => list.filter(n => n.id !== id));
    }
  }
  
  
}
