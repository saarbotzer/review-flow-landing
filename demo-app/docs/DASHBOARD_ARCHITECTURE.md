# Dashboard Architecture

## Overview

The real-time analytics dashboard provides live metrics and historical data visualization for monitoring application performance and user behavior.

## System Components

### Frontend Architecture

```
DashboardPage
├── useDashboard hook (data fetching)
├── useRealtime hook (WebSocket updates)
├── StatsCard components (metrics display)
├── TimeSeriesChart components (data visualization)
└── MetricCard components (KPI display)
```

#### Key Components

**DashboardPage** (`pages/DashboardPage.tsx`)
- Main container component
- Orchestrates data fetching and display
- Responsive grid layout

**StatsCard** (`components/dashboard/StatsCard.tsx`)
- Displays individual metrics with trends
- Visual indicators (↑↓→) for changes
- Color-coded trend direction

**TimeSeriesChart** (`components/dashboard/TimeSeriesChart.tsx`)
- SVG-based chart rendering
- Auto-scaling based on data range
- Lightweight (no external charting library)

**MetricCard** (`components/dashboard/MetricCard.tsx`)
- Formatted metric display
- Supports currency, percentage, and number formats
- Change indicators

#### Custom Hooks

**useDashboard** (`hooks/useDashboard.ts`)
- Manages dashboard state (stats, time series data)
- Parallel data fetching with Promise.all
- Error handling and loading states
- Refresh functionality

**useRealtime** (`hooks/useRealtime.ts`)
- Simulates real-time data updates
- 5-second polling interval
- Cleanup on unmount
- Enable/disable toggle

### Backend Architecture

```
Client Request
└── AnalyticsController
    └── AnalyticsService
        ├── CacheManager (TTL-based caching)
        └── WebSocketManager (real-time updates)
```

#### Services

**AnalyticsService** (`services/analyticsService.ts`)
- Business logic for analytics data
- Generates time series data
- Methods:
  - `getOverview()` - Current metrics snapshot
  - `getTimeSeries()` - Historical data points
  - `getUserGrowth()` - 7-day user trends
  - `getRevenueData()` - 30-day revenue trends

**AnalyticsController** (`controllers/analyticsController.ts`)
- HTTP request handlers
- Endpoints:
  - `GET /api/analytics/overview`
  - `GET /api/analytics/timeseries/users`
  - `GET /api/analytics/timeseries/revenue`
  - `POST /api/analytics/refresh` - Clear cache
  - `GET /api/analytics/cache/stats` - Cache metrics

#### Infrastructure

**CacheManager** (`utils/cache.ts`)
- In-memory caching with TTL
- Automatic expiration
- Cache statistics
- Global instance for shared state
- Default TTL: 5 minutes (configurable)

**WebSocketManager** (`utils/websocket.ts`)
- WebSocket connection management
- Message broadcasting
- Connection tracking
- Message queue (for demo/logging)

## Data Flow

### Initial Load

1. User navigates to `/dashboard`
2. `DashboardPage` mounts
3. `useDashboard` hook triggers `refresh()`
4. Parallel API calls:
   - `/api/analytics/overview` → Stats
   - `/api/analytics/timeseries/users` → User growth
   - `/api/analytics/timeseries/revenue` → Revenue data
5. `AnalyticsController` processes requests
6. `AnalyticsService` checks cache
7. If cache miss → generate data → cache for TTL
8. Return data to frontend
9. Components render with data

### Real-time Updates

1. `useRealtime` hook starts interval timer (5s)
2. Every 5 seconds:
   - Generate new random data (simulated)
   - Update component state
   - Re-render affected components
3. On unmount → clear interval

## Caching Strategy

### Cache Keys

- `analytics:overview` - Main stats (1 min TTL)
- `analytics:timeseries:{metric}:{hours}` - Time series (2 min TTL)

### Why Cache?

- Reduces computation for frequently accessed data
- Improves response times
- Decreases server load
- TTL ensures data freshness

### Cache Invalidation

- Manual: `POST /api/analytics/refresh`
- Automatic: TTL expiration
- On data updates (future enhancement)

## Performance Considerations

### Frontend

- Lazy loading of chart components
- Debounced refresh to prevent spam
- Minimal re-renders with proper React keys
- SVG charts (no heavy libraries)

### Backend

- Caching reduces database queries
- Parallel data fetching
- Lightweight data structures
- No expensive aggregations (uses mock data)

## Future Enhancements

### Planned Features

1. **Real WebSocket Integration**
   - Replace polling with WebSocket events
   - Server-sent events (SSE) for metrics
   - Live connection status indicator

2. **Advanced Charting**
   - Integration with recharts or D3.js
   - Interactive tooltips
   - Zoom and pan capabilities
   - Multiple data series

3. **Data Persistence**
   - Database integration for historical data
   - Configurable time ranges
   - Data export functionality

4. **Customization**
   - User-defined dashboards
   - Drag-and-drop widgets
   - Saved dashboard configurations
   - Theme customization

5. **Alerts & Notifications**
   - Threshold-based alerts
   - Anomaly detection
   - Email/push notifications
   - Alert history

## Testing

### Frontend Tests

- Component rendering (`StatsCard.test.tsx`)
- Trend indicators and colors
- Data formatting
- Edge cases (empty data, loading states)

### Backend Tests

- Cache functionality (`cache.test.ts`)
  - TTL expiration
  - Get/set/delete operations
  - Statistics tracking

- Analytics service (`analyticsService.test.ts`)
  - Data generation
  - Caching behavior
  - Time series length

## Development

### Running Locally

```bash
# Frontend
cd demo-app/frontend
npm install
npm start

# Backend
cd demo-app/backend
npm install
npm start
```

### Environment Variables

```env
# Backend
CACHE_TTL=300000  # 5 minutes in milliseconds
WS_PORT=3002      # WebSocket port

# Frontend
REACT_APP_API_URL=http://localhost:3001
REACT_APP_WS_URL=ws://localhost:3002
```

## Deployment Notes

- Ensure WebSocket support in production environment
- Configure caching TTL based on data freshness requirements
- Monitor cache hit rates
- Set up proper CORS for WebSocket connections
- Consider Redis for distributed caching in multi-instance deployments
