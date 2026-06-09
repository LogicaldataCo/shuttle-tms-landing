import { useState, useEffect } from 'react';
import { mockSystemHealth } from '../data/mockData';

// Custom hook for system health monitoring
// Next.js-ready: Can be easily converted to SWR or React Query

export function useSystemHealth() {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        // In production, this would call: await architectAPI.getSystemHealth()
        // For now, using mock data with simulated delay
        await new Promise(resolve => setTimeout(resolve, 500));

        setHealth(mockSystemHealth);
        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    };

    // Initial fetch
    fetchHealth();

    // Set up real-time updates (every 30 seconds)
    const interval = setInterval(fetchHealth, 30000);

    return () => clearInterval(interval);
  }, []);

  // Calculate overall system health
  const getOverallHealth = () => {
    if (!health) return 'unknown';

    const dbStatuses = Object.values(health.databases).map(db => db.status);
    const workflowStatuses = Object.values(health.workflows).map(wf => wf.status);

    const allStatuses = [...dbStatuses, ...workflowStatuses];

    if (allStatuses.every(status => status === 'healthy')) return 'healthy';
    if (allStatuses.some(status => status === 'critical')) return 'critical';
    if (allStatuses.some(status => status === 'warning')) return 'warning';

    return 'degraded';
  };

  // Get system metrics summary
  const getMetricsSummary = () => {
    if (!health) return {};

    return {
      activeTrips: health.metrics.activeTrips,
      onTimePerformance: health.metrics.onTimePerformance,
      fleetUtilization: health.metrics.fleetUtilization,
      revenueToday: health.metrics.revenueToday,
      customerSatisfaction: health.metrics.customerSatisfaction
    };
  };

  // Get active alerts
  const getActiveAlerts = () => {
    if (!health) return [];
    return health.alerts || [];
  };

  return {
    health,
    loading,
    error,
    overallHealth: getOverallHealth(),
    metricsSummary: getMetricsSummary(),
    activeAlerts: getActiveAlerts(),
    refresh: () => {
      setLoading(true);
      setError(null);
      // Trigger refetch
      setHealth(null);
    }
  };
}
