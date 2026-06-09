// Mock Data for Project Architect
// Based on the comprehensive TMS documentation analysis

export const mockSystemHealth = {
  databases: {
    drivers: {
      status: 'healthy',
      records: 12,
      lastSync: '2025-12-25T08:45:00Z',
      uptime: '99.9%',
      responseTime: '45ms'
    },
    vehicles: {
      status: 'healthy',
      records: 8,
      lastSync: '2025-12-25T08:45:00Z',
      uptime: '99.9%',
      responseTime: '32ms'
    },
    shifts: {
      status: 'healthy',
      records: 245,
      lastSync: '2025-12-25T08:45:00Z',
      uptime: '99.9%',
      responseTime: '28ms'
    },
    activeOps: {
      status: 'healthy',
      records: 2,
      lastSync: '2025-12-25T08:30:00Z',
      uptime: '99.9%',
      responseTime: '15ms'
    },
    marginAnalysis: {
      status: 'healthy',
      records: 156,
      lastSync: '2025-12-25T08:45:00Z',
      uptime: '99.9%',
      responseTime: '52ms'
    },
    driverApplications: {
      status: 'healthy',
      records: 23,
      lastSync: '2025-12-25T08:45:00Z',
      uptime: '99.9%',
      responseTime: '38ms'
    },
    driverPortal: {
      status: 'healthy',
      records: 12,
      lastSync: '2025-12-25T08:45:00Z',
      uptime: '99.9%',
      responseTime: '41ms'
    }
  },
  workflows: {
    bookingProcess: {
      status: 'operational',
      lastRun: '2025-12-25T08:30:00Z',
      successRate: '98.5%'
    },
    driverAssignment: {
      status: 'operational',
      lastRun: '2025-12-25T08:25:00Z',
      successRate: '99.2%'
    },
    confirmations: {
      status: 'operational',
      lastRun: '2025-12-25T08:15:00Z',
      successRate: '97.8%'
    },
    mobileNotifications: {
      status: 'operational',
      lastRun: '2025-12-25T08:20:00Z',
      successRate: '99.5%'
    }
  },
  metrics: {
    activeTrips: 2,
    onTimePerformance: 100,
    fleetUtilization: 100,
    revenueToday: 1245,
    customerSatisfaction: 4.8,
    totalTrips: 1247,
    avgTripDuration: '45min',
    fuelEfficiency: '8.2L/100km'
  },
  alerts: [
    {
      id: '1',
      type: 'info',
      message: 'System backup completed successfully',
      timestamp: '2025-12-25T08:00:00Z'
    },
    {
      id: '2',
      type: 'warning',
      message: 'Vehicle SD-001 due for maintenance in 500km',
      timestamp: '2025-12-25T07:30:00Z'
    }
  ]
};

export const mockDatabases = [
  {
    id: 'drivers',
    name: 'Drivers Database',
    description: 'Personnel management with personalized portals',
    recordCount: 12,
    status: 'healthy',
    lastSync: '2025-12-25T08:45:00Z',
    schema: {
      fields: [
        { name: 'Name', type: 'Text', required: true },
        { name: 'Phone', type: 'Phone', required: true },
        { name: 'Email', type: 'Email', required: true },
        { name: 'Role', type: 'Select', required: true },
        { name: 'Status', type: 'Select', required: true },
        { name: 'Rating', type: 'Number', required: true },
        { name: 'Experience', type: 'Number', required: true },
        { name: 'Languages', type: 'Multi-select', required: true },
        { name: 'Certifications', type: 'Multi-select', required: false },
        { name: 'Current Availability', type: 'Select', required: true },
        { name: 'Current Trip Status', type: 'Select', required: true },
        { name: 'GPS Location', type: 'Text', required: false },
        { name: 'Performance Score', type: 'Formula', required: false }
      ],
      relationships: [
        { to: 'vehicles', type: 'one-to-many', field: 'assignedVehicle' },
        { to: 'shifts', type: 'one-to-many', field: 'assignedShifts' }
      ]
    },
    sampleData: [
      { name: 'Giorgi Mamaladze', rating: 4.8, trips: 245, languages: ['Georgian', 'English', 'Russian'] },
      { name: 'David Kvaratskhelia', rating: 4.8, trips: 180, languages: ['Georgian', 'English', 'Spanish'] }
    ]
  },
  {
    id: 'vehicles',
    name: 'Vehicles Database',
    description: 'Fleet tracking and maintenance',
    recordCount: 8,
    status: 'healthy',
    lastSync: '2025-12-25T08:45:00Z',
    schema: {
      fields: [
        { name: 'License Plate', type: 'Text', required: true },
        { name: 'Make/Model', type: 'Text', required: true },
        { name: 'Capacity', type: 'Number', required: true },
        { name: 'Status', type: 'Select', required: true },
        { name: 'Fuel Level', type: 'Number', required: true },
        { name: 'Assigned Driver', type: 'Relation', required: false }
      ],
      relationships: [
        { to: 'drivers', type: 'many-to-one', field: 'assignedDriver' },
        { to: 'shifts', type: 'one-to-many', field: 'assignedTrips' }
      ]
    },
    sampleData: [
      { plate: 'SD-001', model: 'Toyota Camry', capacity: 4, status: 'Active' },
      { plate: 'SD-002', model: 'Mercedes-Benz E-Class', capacity: 4, status: 'Active' }
    ]
  },
  {
    id: 'shifts',
    name: 'Shifts Database',
    description: 'Customer bookings and trip management',
    recordCount: 245,
    status: 'healthy',
    lastSync: '2025-12-25T08:45:00Z',
    schema: {
      fields: [
        { name: 'Customer Name', type: 'Text', required: true },
        { name: 'Customer Phone', type: 'Phone', required: true },
        { name: 'Customer Email', type: 'Email', required: true },
        { name: 'Pickup Location', type: 'Text', required: true },
        { name: 'Drop-off Location', type: 'Text', required: true },
        { name: 'Tour Type', type: 'Select', required: true },
        { name: 'Priority', type: 'Select', required: true },
        { name: 'Pickup Time', type: 'DateTime', required: true },
        { name: 'Group Size', type: 'Number', required: true },
        { name: 'Fare Amount', type: 'Number', required: true },
        { name: 'Status', type: 'Select', required: true },
        { name: 'Assigned Driver', type: 'Relation', required: false },
        { name: 'Assigned Vehicle', type: 'Relation', required: false }
      ],
      relationships: [
        { to: 'drivers', type: 'many-to-one', field: 'assignedDriver' },
        { to: 'vehicles', type: 'many-to-one', field: 'assignedVehicle' },
        { to: 'activeOps', type: 'one-to-one', field: 'activeOperation' }
      ]
    }
  },
  {
    id: 'activeOps',
    name: 'Active Operations',
    description: 'Live dispatch and trip monitoring',
    recordCount: 2,
    status: 'healthy',
    lastSync: '2025-12-25T08:30:00Z',
    schema: {
      fields: [
        { name: 'Trip ID', type: 'Text', required: true },
        { name: 'Status', type: 'Select', required: true },
        { name: 'Priority', type: 'Select', required: true },
        { name: 'Assigned Driver', type: 'Relation', required: true },
        { name: 'Assigned Vehicle', type: 'Relation', required: true },
        { name: 'Real-time Notes', type: 'Text', required: false },
        { name: 'GPS Tracking', type: 'Text', required: false }
      ]
    }
  },
  {
    id: 'marginAnalysis',
    name: 'Margin Analysis',
    description: 'Financial tracking and profitability',
    recordCount: 156,
    status: 'healthy',
    lastSync: '2025-12-25T08:45:00Z',
    schema: {
      fields: [
        { name: 'Revenue', type: 'Number', required: true },
        { name: 'Costs', type: 'Number', required: true },
        { name: 'Margin', type: 'Formula', required: true },
        { name: 'Cost Breakdown', type: 'Text', required: false }
      ]
    }
  }
];

export const mockAnalytics = {
  timeframe: '30d',
  overview: {
    totalRevenue: 45678,
    totalTrips: 1247,
    avgTripValue: 36.63,
    customerSatisfaction: 4.8,
    onTimeDelivery: 98.5,
    fleetUtilization: 87.3
  },
  trends: [
    { date: '2025-12-01', revenue: 1420, trips: 42, satisfaction: 4.7 },
    { date: '2025-12-02', revenue: 1580, trips: 45, satisfaction: 4.8 },
    { date: '2025-12-03', revenue: 1320, trips: 38, satisfaction: 4.9 },
    // ... more trend data
  ],
  drivers: [
    { name: 'Giorgi Mamaladze', trips: 67, revenue: 2845, rating: 4.8, onTimeRate: 100 },
    { name: 'David Kvaratskhelia', trips: 52, revenue: 2156, rating: 4.8, onTimeRate: 98 },
    // ... more driver stats
  ],
  vehicles: [
    { plate: 'SD-001', trips: 34, revenue: 1456, utilization: 92 },
    { plate: 'SD-002', trips: 28, revenue: 1234, utilization: 88 },
    // ... more vehicle stats
  ]
};

export const mockExpansionPlan = {
  phases: [
    {
      id: 'phase1',
      name: 'Mobile App Development',
      status: 'planning',
      priority: 'high',
      estimatedCost: 25000,
      timeline: '3 months',
      dependencies: ['api-integration'],
      features: [
        'Driver mobile app',
        'Customer booking app',
        'Real-time GPS tracking',
        'Push notifications'
      ]
    },
    {
      id: 'phase2',
      name: 'Multi-city Expansion',
      status: 'research',
      priority: 'medium',
      estimatedCost: 15000,
      timeline: '6 months',
      dependencies: ['phase1'],
      features: [
        'Batumi operations',
        'Kutaisi expansion',
        'Regional fleet management',
        'Cross-city transfers'
      ]
    },
    {
      id: 'phase3',
      name: 'AI-Powered Optimization',
      status: 'backlog',
      priority: 'medium',
      estimatedCost: 35000,
      timeline: '9 months',
      dependencies: ['phase1', 'api-integration'],
      features: [
        'Predictive demand forecasting',
        'Dynamic pricing',
        'Route optimization',
        'Automated scheduling'
      ]
    }
  ],
  risks: [
    {
      id: 'tech-risk',
      type: 'technical',
      description: 'API integration challenges with existing systems',
      impact: 'high',
      mitigation: 'Start with pilot integration, gradual rollout'
    },
    {
      id: 'market-risk',
      type: 'market',
      description: 'Competition from ride-sharing apps',
      impact: 'medium',
      mitigation: 'Focus on premium service differentiation'
    }
  ],
  resources: {
    development: 3,
    design: 1,
    qa: 2,
    operations: 2
  }
};
