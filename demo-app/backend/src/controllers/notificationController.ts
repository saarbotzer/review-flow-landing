import { Request, Response } from 'express';
import { NotificationService } from '../services/notificationService';
import { sendSuccess, sendError } from '../utils/response';

export class NotificationController {
  private notificationService: NotificationService;

  constructor() {
    this.notificationService = new NotificationService();
  }

  async getNotificationsByUser(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = req.params;
      const notifications = await this.notificationService.getNotificationsByUserId(userId);
      sendSuccess(res, notifications);
    } catch (error) {
      sendError(res, 'Failed to fetch notifications', 500);
    }
  }

  async markAsRead(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const notification = await this.notificationService.markAsRead(id);

      if (!notification) {
        sendError(res, 'Notification not found', 404);
        return;
      }

      sendSuccess(res, notification);
    } catch (error) {
      sendError(res, 'Failed to mark notification as read', 500);
    }
  }

  async markAllAsRead(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = req.params;
      const count = await this.notificationService.markAllAsRead(userId);
      sendSuccess(res, { count });
    } catch (error) {
      sendError(res, 'Failed to mark all as read', 500);
    }
  }

  async deleteNotification(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const deleted = await this.notificationService.deleteNotification(id);

      if (!deleted) {
        sendError(res, 'Notification not found', 404);
        return;
      }

      res.status(204).send();
    } catch (error) {
      sendError(res, 'Failed to delete notification', 500);
    }
  }

  async getUnreadCount(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = req.params;
      const count = await this.notificationService.getUnreadCount(userId);
      sendSuccess(res, { count });
    } catch (error) {
      sendError(res, 'Failed to get unread count', 500);
    }
  }
}
