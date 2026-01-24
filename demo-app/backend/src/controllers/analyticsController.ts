import { Request, Response } from 'express';
import { AnalyticsService } from '../services/analyticsService';
import { sendSuccess, sendError } from '../utils/response';
import { globalCache } from '../utils/cache';

export class AnalyticsController {
  private analyticsService: AnalyticsService;

  constructor() {
    this.analyticsService = new AnalyticsService();
  }

  async getOverview(req: Request, res: Response): Promise<void> {
    try {
      const data = await this.analyticsService.getOverview();
      sendSuccess(res, data);
    } catch (error) {
      sendError(res, 'Failed to fetch analytics overview', 500);
    }
  }

  async getUserGrowth(req: Request, res: Response): Promise<void> {
    try {
      const data = await this.analyticsService.getUserGrowth();
      sendSuccess(res, data);
    } catch (error) {
      sendError(res, 'Failed to fetch user growth data', 500);
    }
  }

  async getRevenueData(req: Request, res: Response): Promise<void> {
    try {
      const data = await this.analyticsService.getRevenueData();
      sendSuccess(res, data);
    } catch (error) {
      sendError(res, 'Failed to fetch revenue data', 500);
    }
  }

  async refreshCache(req: Request, res: Response): Promise<void> {
    try {
      globalCache.clear();
      sendSuccess(res, { message: 'Cache cleared successfully' });
    } catch (error) {
      sendError(res, 'Failed to refresh cache', 500);
    }
  }

  async getCacheStats(req: Request, res: Response): Promise<void> {
    try {
      const stats = globalCache.getStats();
      sendSuccess(res, stats);
    } catch (error) {
      sendError(res, 'Failed to get cache stats', 500);
    }
  }
}
