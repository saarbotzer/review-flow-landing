import { AnalyticsService } from '../../src/services/analyticsService';
import { globalCache } from '../../src/utils/cache';

describe('AnalyticsService', () => {
  let service: AnalyticsService;

  beforeEach(() => {
    service = new AnalyticsService();
    globalCache.clear();
  });

  describe('getOverview', () => {
    it('should return analytics data', async () => {
      const data = await service.getOverview();

      expect(data).toHaveProperty('totalUsers');
      expect(data).toHaveProperty('activeUsers');
      expect(data).toHaveProperty('pageViews');
      expect(data).toHaveProperty('avgSessionDuration');

      expect(typeof data.totalUsers).toBe('number');
      expect(typeof data.activeUsers).toBe('number');
    });

    it('should cache the result', async () => {
      const first = await service.getOverview();
      const second = await service.getOverview();

      // Should return same cached data
      expect(first).toEqual(second);
    });
  });

  describe('getTimeSeries', () => {
    it('should return time series data', async () => {
      const data = await service.getTimeSeries('users', 24);

      expect(Array.isArray(data)).toBe(true);
      expect(data.length).toBeGreaterThan(0);
      expect(data[0]).toHaveProperty('timestamp');
      expect(data[0]).toHaveProperty('value');
    });

    it('should return data for specified hours', async () => {
      const hours = 12;
      const data = await service.getTimeSeries('users', hours);

      expect(data.length).toBe(hours + 1); // includes current hour
    });

    it('should cache time series data', async () => {
      const first = await service.getTimeSeries('users', 24);
      const second = await service.getTimeSeries('users', 24);

      expect(first).toEqual(second);
    });
  });

  describe('getUserGrowth', () => {
    it('should return 7 days of user growth data', async () => {
      const data = await service.getUserGrowth();

      expect(data.length).toBe(169); // 168 hours + current
    });
  });

  describe('getRevenueData', () => {
    it('should return 30 days of revenue data', async () => {
      const data = await service.getRevenueData();

      expect(data.length).toBe(721); // 720 hours + current
    });
  });
});
