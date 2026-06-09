// API Client for Project Architect
// Next.js-ready architecture for easy migration

const API_BASE = import.meta.env?.REACT_APP_API_URL || '/api';

export const apiClient = {
  async get(endpoint) {
    try {
      const response = await fetch(`${API_BASE}${endpoint}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`API GET error for ${endpoint}:`, error);
      throw error;
    }
  },

  async post(endpoint, data) {
    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`API POST error for ${endpoint}:`, error);
      throw error;
    }
  },

  async put(endpoint, data) {
    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`API PUT error for ${endpoint}:`, error);
      throw error;
    }
  },

  async delete(endpoint) {
    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'DELETE'
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`API DELETE error for ${endpoint}:`, error);
      throw error;
    }
  }
};

// Specialized API functions for Project Architect
export const architectAPI = {
  // System Health
  async getSystemHealth() {
    return apiClient.get('/architect/system-health');
  },

  // Database Operations
  async getDatabases() {
    return apiClient.get('/architect/databases');
  },

  async getDatabaseSchema(databaseId) {
    return apiClient.get(`/architect/databases/${databaseId}/schema`);
  },

  // Analytics
  async getAnalytics(timeframe = '30d') {
    return apiClient.get(`/architect/analytics?timeframe=${timeframe}`);
  },

  async getPerformanceMetrics() {
    return apiClient.get('/architect/analytics/performance');
  },

  // Expansion Planning
  async getExpansionPlan() {
    return apiClient.get('/architect/expansion');
  },

  async updateExpansionPlan(planData) {
    return apiClient.put('/architect/expansion', planData);
  },

  // Deployment
  async getDeploymentStatus() {
    return apiClient.get('/architect/deployment/status');
  },

  async startDeployment(deploymentConfig) {
    return apiClient.post('/architect/deployment/start', deploymentConfig);
  }
};
