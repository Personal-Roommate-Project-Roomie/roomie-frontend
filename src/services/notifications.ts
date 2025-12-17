/**
 * Notifications Service
 * Handles push notifications & local alerts
 */

export interface Notification {
  id: string;
  title: string;
  body: string;
  type: 'info' | 'warning' | 'error' | 'success';
  timestamp: number;
  data?: Record<string, any>;
}

class NotificationsService {
  private notificationHandlers: Set<(notification: Notification) => void> =
    new Set();
  private notificationQueue: Notification[] = [];

  /**
   * Subscribe to notification events
   */
  subscribe(handler: (notification: Notification) => void): () => void {
    this.notificationHandlers.add(handler);

    // Return unsubscribe function
    return () => {
      this.notificationHandlers.delete(handler);
    };
  }

  /**
   * Send a notification
   */
  send(notification: Omit<Notification, 'id' | 'timestamp'>): void {
    const fullNotification: Notification = {
      ...notification,
      id: `notif_${Date.now()}_${Math.random()}`,
      timestamp: Date.now(),
    };

    this.notificationQueue.push(fullNotification);
    this.broadcastNotification(fullNotification);
  }

  /**
   * Request notification permissions
   */
  async requestPermissions(): Promise<boolean> {
    try {
      // Placeholder for native implementation
      // In real app, use expo-notifications
      return true;
    } catch (error) {
      console.error('[Notifications] Permission request failed:', error);
      return false;
    }
  }

  /**
   * Schedule a notification
   */
  async scheduleNotification(
    notification: Omit<Notification, 'id' | 'timestamp'>,
    delayMs: number
  ): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        this.send(notification);
        resolve();
      }, delayMs);
    });
  }

  /**
   * Get recent notifications
   */
  getRecent(count: number = 10): Notification[] {
    return this.notificationQueue.slice(-count);
  }

  /**
   * Clear notifications
   */
  clear(): void {
    this.notificationQueue = [];
  }

  /**
   * Broadcast notification to all subscribers
   */
  private broadcastNotification(notification: Notification): void {
    this.notificationHandlers.forEach((handler) => {
      try {
        handler(notification);
      } catch (error) {
        console.error('[Notifications] Handler error:', error);
      }
    });
  }
}

export const notificationsService = new NotificationsService();
