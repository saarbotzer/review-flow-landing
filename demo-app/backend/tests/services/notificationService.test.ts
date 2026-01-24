import { NotificationService } from '../../src/services/notificationService';

describe('NotificationService', () => {
  let service: NotificationService;

  beforeEach(() => {
    service = new NotificationService();
  });

  describe('createNotification', () => {
    it('should create a new notification', async () => {
      const notification = await service.createNotification({
        userId: '1',
        type: 'info',
        title: 'Test',
        message: 'Test message',
      });

      expect(notification).toHaveProperty('id');
      expect(notification.userId).toBe('1');
      expect(notification.type).toBe('info');
      expect(notification.read).toBe(false);
    });
  });

  describe('getNotificationsByUserId', () => {
    it('should return notifications for a user', async () => {
      await service.createNotification({
        userId: '1',
        type: 'info',
        title: 'Test',
        message: 'Test message',
      });

      const notifications = await service.getNotificationsByUserId('1');
      expect(notifications.length).toBeGreaterThan(0);
      expect(notifications.every(n => n.userId === '1')).toBe(true);
    });
  });

  describe('markAsRead', () => {
    it('should mark notification as read', async () => {
      const created = await service.createNotification({
        userId: '1',
        type: 'info',
        title: 'Test',
        message: 'Test message',
      });

      const marked = await service.markAsRead(created.id);
      expect(marked?.read).toBe(true);
    });

    it('should return undefined for non-existent notification', async () => {
      const result = await service.markAsRead('999');
      expect(result).toBeUndefined();
    });
  });

  describe('markAllAsRead', () => {
    it('should mark all user notifications as read', async () => {
      await service.createNotification({
        userId: '1',
        type: 'info',
        title: 'Test 1',
        message: 'Message 1',
      });
      await service.createNotification({
        userId: '1',
        type: 'info',
        title: 'Test 2',
        message: 'Message 2',
      });

      const count = await service.markAllAsRead('1');
      expect(count).toBeGreaterThanOrEqual(2);

      const notifications = await service.getNotificationsByUserId('1');
      expect(notifications.every(n => n.read)).toBe(true);
    });
  });

  describe('getUnreadCount', () => {
    it('should return correct unread count', async () => {
      await service.createNotification({
        userId: '1',
        type: 'info',
        title: 'Test',
        message: 'Test message',
      });

      const count = await service.getUnreadCount('1');
      expect(count).toBeGreaterThan(0);
    });
  });

  describe('deleteNotification', () => {
    it('should delete notification', async () => {
      const created = await service.createNotification({
        userId: '1',
        type: 'info',
        title: 'Test',
        message: 'Test message',
      });

      const deleted = await service.deleteNotification(created.id);
      expect(deleted).toBe(true);

      const found = await service.getNotificationById(created.id);
      expect(found).toBeUndefined();
    });
  });
});
