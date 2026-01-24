import React, { useEffect } from 'react';
import StatsCard from '../components/dashboard/StatsCard';
import TimeSeriesChart from '../components/dashboard/TimeSeriesChart';
import { useDashboard } from '../hooks/useDashboard';

const DashboardPage: React.FC = () => {
  const { stats, timeSeries, loading, error, refresh } = useDashboard();

  useEffect(() => {
    refresh();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="dashboard-container">
      <h1>Analytics Dashboard</h1>
      
      <div className="stats-grid">
        <StatsCard title="Total Users" value={stats?.totalUsers || 0} trend="up" />
        <StatsCard title="Active Users" value={stats?.activeUsers || 0} trend="up" />
        <StatsCard title="Page Views" value={stats?.pageViews || 0} trend="down" />
        <StatsCard 
          title="Avg Session" 
          value={`${Math.floor((stats?.avgSessionDuration || 0) / 60)}m`} 
          trend="stable" 
        />
      </div>

      <div className="charts-section">
        <TimeSeriesChart 
          title="User Growth (7 days)" 
          data={timeSeries.userGrowth || []} 
        />
        <TimeSeriesChart 
          title="Revenue (30 days)" 
          data={timeSeries.revenue || []} 
        />
      </div>
    </div>
  );
};

export default DashboardPage;
