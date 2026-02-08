import { Notification, CreateNotificationDTO } from '../models/Notification';

export class NotificationService {
  private notifications: Notification[] = [
    {
      id: '1',
      userId: '1',
      type: 'info',
      title: 'Welcome!',
      message: 'Welcome to the demo app',
      read: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  async getNotificationsByUserId(userId: string): Promise<Notification[]> {
    return this.notifications.filter(n => n.userId === userId);
  }

  async getNotificationById(id: string): Promise<Notification | undefined> {
    return this.notifications.find(n => n.id === id);
  }

  async createNotification(data: CreateNotificationDTO): Promise<Notification> {
    const notification: Notification = {
      id: String(this.notifications.length + 1),
      ...data,
      read: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.notifications.push(notification);
    return notification;
  }

  async markAsRead(id: string): Promise<Notification | undefined> {
    const notification = this.notifications.find(n => n.id === id);
    if (!notification) return undefined;

    notification.read = true;
    notification.updatedAt = new Date();
    return notification;
  }

  async markAllAsRead(userId: string): Promise<number> {
    let count = 0;
    this.notifications.forEach(n => {
      if (n.userId === userId && !n.read) {
        n.read = true;
        n.updatedAt = new Date();
        count++;
      }
    });
    return count;
  }

  async deleteNotification(id: string): Promise<boolean> {
    const index = this.notifications.findIndex(n => n.id === id);
    if (index === -1) return false;

    this.notifications.splice(index, 1);
    return true;
  }

  async getUnreadCount(userId: string): Promise<number> {
    return this.notifications.filter(n => n.userId === userId && !n.read).length;
  }
}
