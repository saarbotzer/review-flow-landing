import React from 'react';

export interface ChartDataPoint {
  timestamp: Date;
  value: number;
}

interface TimeSeriesChartProps {
  title: string;
  data: ChartDataPoint[];
}

const TimeSeriesChart: React.FC<TimeSeriesChartProps> = ({ title, data }) => {
  if (!data || data.length === 0) {
    return <div className="chart-empty">No data available</div>;
  }

  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue || 1;

  return (
    <div className="time-series-chart">
      <h3>{title}</h3>
      <div className="chart-container">
        <svg viewBox="0 0 400 200" className="chart-svg">
          {data.map((point, index) => {
            const x = (index / (data.length - 1)) * 380 + 10;
            const y = 190 - ((point.value - minValue) / range) * 170;
            return (
              <circle
                key={index}
                cx={x}
                cy={y}
                r="3"
                fill="#3b82f6"
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
};

export default TimeSeriesChart;
