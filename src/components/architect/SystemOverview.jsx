import React from 'react';
import { Activity, Database, Zap, AlertTriangle, CheckCircle, Clock, DollarSign, Users } from 'lucide-react';
import MetricCard from '../shared/MetricCard';
import { useSystemHealth } from '../../hooks/useSystemHealth';

// System Overview Dashboard Component
// Next.js-ready: Pure component with hooks

const SystemOverview = () => {
  const {
    health,
    loading,
    error,
    overallHealth,
    metricsSummary,
    activeAlerts
  } = useSystemHealth();

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600 dark:text-gray-400">Loading system health...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
        <div className="flex items-center">
          <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400 mr-2" />
          <span className="text-red-800 dark:text-red-200">Error loading system health: {error.message}</span>
        </div>
      </div>
    );
  }

  const getHealthIcon = (status) => {
    switch (status) {
      case 'healthy': return CheckCircle;
      case 'warning': return AlertTriangle;
      case 'critical': return AlertTriangle;
      default: return Activity;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            System Overview
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Real-time TMS system health and performance monitoring
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
            overallHealth === 'healthy'
              ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
              : overallHealth === 'warning'
              ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
              : overallHealth === 'critical'
              ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
              : 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
          }`}>
            {React.createElement(getHealthIcon(overallHealth), { size: 16 })}
            System {overallHealth}
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Active Trips"
          value={metricsSummary.activeTrips}
          subtitle="Currently in progress"
          icon={Activity}
          color="blue"
        />
        <MetricCard
          title="On-Time Performance"
          value={`${metricsSummary.onTimePerformance}%`}
          subtitle="Delivery reliability"
          icon={CheckCircle}
          color="green"
          trend="up"
          trendValue="2.1%"
        />
        <MetricCard
          title="Fleet Utilization"
          value={`${metricsSummary.fleetUtilization}%`}
          subtitle="Vehicles in use"
          icon={Zap}
          color="purple"
        />
        <MetricCard
          title="Revenue Today"
          value={`$${metricsSummary.revenueToday}`}
          subtitle="Daily earnings"
          icon={DollarSign}
          color="green"
        />
      </div>

      {/* System Status Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Database Status */}
        <div className="bg-white dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Database size={20} className="text-blue-600" />
            Database Health
          </h3>
          <div className="space-y-3">
            {Object.entries(health.databases).map(([name, db]) => (
              <div key={name} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${
                    db.status === 'healthy' ? 'bg-green-500' : 'bg-red-500'
                  }`} />
                  <div>
                    <span className="font-medium text-gray-900 dark:text-white capitalize">
                      {name.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {db.records.toLocaleString()} records • {db.uptime} uptime
                    </p>
                  </div>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {db.responseTime}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Workflow Status */}
        <div className="bg-white dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Activity size={20} className="text-purple-600" />
            Workflow Status
          </h3>
          <div className="space-y-3">
            {Object.entries(health.workflows).map(([name, wf]) => (
              <div key={name} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${
                    wf.status === 'operational' ? 'bg-green-500' : 'bg-yellow-500'
                  }`} />
                  <div>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {name.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </span>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Last run: {new Date(wf.lastRun).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
                <span className="text-sm text-green-600 dark:text-green-400 font-medium">
                  {wf.successRate}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Active Alerts */}
      {activeAlerts.length > 0 && (
        <div className="bg-white dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <AlertTriangle size={20} className="text-yellow-600" />
            Active Alerts ({activeAlerts.length})
          </h3>
          <div className="space-y-3">
            {activeAlerts.map((alert) => (
              <div key={alert.id} className={`flex items-start gap-3 p-3 rounded-lg ${
                alert.type === 'error'
                  ? 'bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800'
                  : 'bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800'
              }`}>
                <AlertTriangle size={16} className={`mt-0.5 ${
                  alert.type === 'error' ? 'text-red-600' : 'text-yellow-600'
                }`} />
                <div className="flex-1">
                  <p className={`font-medium ${
                    alert.type === 'error'
                      ? 'text-red-800 dark:text-red-200'
                      : 'text-yellow-800 dark:text-yellow-200'
                  }`}>
                    {alert.message}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {new Date(alert.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard
          title="Customer Satisfaction"
          value={`${metricsSummary.customerSatisfaction}★`}
          subtitle="Average rating"
          icon={Users}
          color="yellow"
          size="small"
        />
        <MetricCard
          title="Total Trips"
          value={health.metrics.totalTrips.toLocaleString()}
          subtitle="All-time completed"
          icon={Activity}
          color="blue"
          size="small"
        />
        <MetricCard
          title="Avg Trip Duration"
          value={health.metrics.avgTripDuration}
          subtitle="Typical journey time"
          icon={Clock}
          color="gray"
          size="small"
        />
      </div>
    </div>
  );
};

export default SystemOverview;
