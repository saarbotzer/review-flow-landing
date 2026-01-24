import { globalCache } from '../utils/cache';

export interface AnalyticsData {
  totalUsers: number;
  activeUsers: number;
  pageViews: number;
  avgSessionDuration: number;
}

export interface TimeSeriesPoint {
  timestamp: Date;
  value: number;
}

export class AnalyticsService {
  async getOverview(): Promise<AnalyticsData> {
    const cached = globalCache.get<AnalyticsData>('analytics:overview');
    if (cached) return cached;

    // Simulate data fetching
    const data: AnalyticsData = {
      totalUsers: 1250,
      activeUsers: 342,
      pageViews: 8930,
      avgSessionDuration: 185, // seconds
    };

    globalCache.set('analytics:overview', data, 60000); // 1 min cache
    return data;
  }

  async getTimeSeries(metric: string, hours: number = 24): Promise<TimeSeriesPoint[]> {
    const cacheKey = `analytics:timeseries:${metric}:${hours}`;
    const cached = globalCache.get<TimeSeriesPoint[]>(cacheKey);
    if (cached) return cached;

    // Generate mock time series data
    const data: TimeSeriesPoint[] = [];
    const now = new Date();
    
    for (let i = hours; i >= 0; i--) {
      const timestamp = new Date(now.getTime() - i * 3600000);
      const value = Math.floor(Math.random() * 100) + 50;
      data.push({ timestamp, value });
    }

    globalCache.set(cacheKey, data, 120000); // 2 min cache
    return data;
  }

  async getUserGrowth(): Promise<TimeSeriesPoint[]> {
    return this.getTimeSeries('users', 168); // 7 days
  }

  async getRevenueData(): Promise<TimeSeriesPoint[]> {
    return this.getTimeSeries('revenue', 720); // 30 days
  }
}
