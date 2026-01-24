import { useState, useCallback } from 'react';
import { dashboardService, DashboardStats, TimeSeriesData } from '../services/dashboardService';

interface UseDashboardResult {
  stats: DashboardStats | null;
  timeSeries: {
    userGrowth: TimeSeriesData[];
    revenue: TimeSeriesData[];
  };
  loading: boolean;
  error: Error | null;
  refresh: () => Promise<void>;
}

export const useDashboard = (): UseDashboardResult => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [timeSeries, setTimeSeries] = useState<{
    userGrowth: TimeSeriesData[];
    revenue: TimeSeriesData[];
  }>({ userGrowth: [], revenue: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [statsData, userGrowth, revenue] = await Promise.all([
        dashboardService.getStats(),
        dashboardService.getUserGrowth(),
        dashboardService.getRevenue(),
      ]);

      setStats(statsData);
      setTimeSeries({ userGrowth, revenue });
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, []);

  return { stats, timeSeries, loading, error, refresh };
};
