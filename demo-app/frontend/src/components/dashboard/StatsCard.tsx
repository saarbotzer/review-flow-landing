import React from 'react';

export type Trend = 'up' | 'down' | 'stable';

interface StatsCardProps {
  title: string;
  value: number | string;
  trend: Trend;
  subtitle?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, trend, subtitle }) => {
  const trendIcon = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→';
  const trendColor = trend === 'up' ? 'green' : trend === 'down' ? 'red' : 'gray';

  return (
    <div className="stats-card">
      <h3 className="stats-title">{title}</h3>
      <div className="stats-value">{value}</div>
      <div className="stats-trend" style={{ color: trendColor }}>
        {trendIcon} {subtitle || trend}
      </div>
    </div>
  );
};

export default StatsCard;
