import { useState, useEffect, useCallback } from 'react';

export interface RealtimeData {
  activeUsers: number;
  newEvents: number;
  timestamp: Date;
}

export const useRealtime = (enabled: boolean = true): RealtimeData => {
  const [data, setData] = useState<RealtimeData>({
    activeUsers: 0,
    newEvents: 0,
    timestamp: new Date(),
  });

  const updateData = useCallback(() => {
    // Simulate real-time data updates
    setData({
      activeUsers: Math.floor(Math.random() * 500),
      newEvents: Math.floor(Math.random() * 50),
      timestamp: new Date(),
    });
  }, []);

  useEffect(() => {
    if (!enabled) return;

    // Update immediately
    updateData();

    // Then update every 5 seconds
    const interval = setInterval(updateData, 5000);

    return () => clearInterval(interval);
  }, [enabled, updateData]);

  return data;
};
