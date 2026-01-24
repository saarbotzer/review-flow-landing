import { apiService } from './apiService';

export interface ServerNotification {
  id: string;
  userId: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
}

export class NotificationService {
  async getNotifications(userId: string): Promise<ServerNotification[]> {
    return apiService.get<ServerNotification[]>(`/api/notifications/${userId}`);
  }

  async markAsRead(notificationId: string): Promise<void> {
    return apiService.put<void>(`/api/notifications/${notificationId}/read`, {});
  }

  async markAllAsRead(userId: string): Promise<void> {
    return apiService.put<void>(`/api/notifications/${userId}/read-all`, {});
  }

  async deleteNotification(notificationId: string): Promise<void> {
    return apiService.delete<void>(`/api/notifications/${notificationId}`);
  }
}

export const notificationService = new NotificationService();
