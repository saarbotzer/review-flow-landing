import { apiService } from './apiService';

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  pageViews: number;
  avgSessionDuration: number;
}

export interface TimeSeriesData {
  timestamp: Date;
  value: number;
}

export class DashboardService {
  async getStats(): Promise<DashboardStats> {
    return apiService.get<DashboardStats>('/api/analytics/overview');
  }

  async getUserGrowth(): Promise<TimeSeriesData[]> {
    return apiService.get<TimeSeriesData[]>('/api/analytics/timeseries/users');
  }

  async getRevenue(): Promise<TimeSeriesData[]> {
    return apiService.get<TimeSeriesData[]>('/api/analytics/timeseries/revenue');
  }

  async refreshCache(): Promise<void> {
    return apiService.post<void>('/api/analytics/refresh', {});
  }
}

export const dashboardService = new DashboardService();
