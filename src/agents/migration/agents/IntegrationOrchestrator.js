/**
 * Integration Orchestrator Agent
 *
 * Manages system integration, API connections, and component wiring
 * Ensures generated components work together seamlessly
 */

import { MIGRATION_CONFIG } from '../config/migrationConfig.js';

export class IntegrationOrchestrator {
  constructor() {
    this.integrations = [];
    this.connections = [];
    this.apiEndpoints = [];
    this.routingConfig = {};
    this.stateManagement = {};
  }

  // Initialize integration system
  async initialize() {
    console.log('🔗 Initializing Integration Orchestrator...');

    // Load project context from .cline-memory
    await this.loadProjectContext();

    // Initialize integration components
    await this.initializeIntegrations();

    console.log('✅ Integration Orchestrator initialized');
  }

  // Load project context from Cline memory
  async loadProjectContext() {
    try {
      // This would load from .cline-memory/project-context.json
      this.projectContext = {
        integrations: {
          current: ['Notion API'],
          planned: ['Supabase', 'Stripe', 'Twilio', 'Google Maps']
        },
        routing: {
          framework: 'hash-based',
          pages: ['home', 'architect'],
          components: ['landing', 'dashboard', 'management']
        },
        stateManagement: {
          approach: 'Context API + local state',
          globalState: ['theme', 'user', 'system'],
          localState: ['forms', 'modals', 'filters']
        }
      };
      console.log('📚 Loaded TMS integration context');
    } catch (error) {
      console.error('❌ Failed to load integration context:', error);
    }
  }

  // Initialize integration components
  async initializeIntegrations() {
    this.integrations = [
      {
        type: 'api',
        name: 'Notion API',
        status: 'active',
        endpoints: this.getNotionEndpoints()
      },
      {
        type: 'routing',
        name: 'Hash Router',
        status: 'active',
        config: this.getRoutingConfig()
      },
      {
        type: 'state',
        name: 'Context API',
        status: 'active',
        contexts: this.getContextConfig()
      }
    ];
    console.log('🔗 Initialized integration components');
  }

  // Orchestrate component integration
  async orchestrateIntegration(generatedComponents, architecture) {
    console.log('🎼 Orchestrating component integration...');

    const integrationResults = {
      connections: [],
      apiIntegrations: [],
      routingSetup: [],
      stateWiring: [],
      validation: {}
    };

    try {
      // Establish component connections
      const connections = await this.establishConnections(generatedComponents);
      integrationResults.connections = connections;

      // Setup API integrations
      const apiIntegrations = await this.setupAPIIntegrations(architecture);
      integrationResults.apiIntegrations = apiIntegrations;

      // Configure routing
      const routingSetup = await this.configureRouting(generatedComponents);
      integrationResults.routingSetup = routingSetup;

      // Wire state management
      const stateWiring = await this.wireStateManagement(generatedComponents);
      integrationResults.stateWiring = stateWiring;

      // Validate integration
      const validation = await this.validateIntegration(integrationResults);
      integrationResults.validation = validation;

      console.log(`✅ Integration completed: ${connections.length} connections, ${apiIntegrations.length} API integrations`);

      return integrationResults;

    } catch (error) {
      console.error('❌ Integration orchestration failed:', error);
      throw error;
    }
  }

  // Establish connections between components
  async establishConnections(components) {
    const connections = [];

    // Group components by type
    const componentGroups = this.groupComponentsByType(components);

    // Connect data tables to forms
    if (componentGroups.dataTable && componentGroups.form) {
      for (const table of componentGroups.dataTable) {
        const relatedForm = componentGroups.form.find(f =>
          f.database === table.database
        );
        if (relatedForm) {
          connections.push({
            type: 'table-form',
            from: table.name,
            to: relatedForm.name,
            relationship: 'edit',
            implementation: this.generateTableFormConnection(table, relatedForm)
          });
        }
      }
    }

    // Connect tables to modals
    if (componentGroups.dataTable && componentGroups.modal) {
      for (const table of componentGroups.dataTable) {
        const relatedModal = componentGroups.modal.find(m =>
          m.database === table.database
        );
        if (relatedModal) {
          connections.push({
            type: 'table-modal',
            from: table.name,
            to: relatedModal.name,
            relationship: 'details',
            implementation: this.generateTableModalConnection(table, relatedModal)
          });
        }
      }
    }

    // Connect workflow components
    if (componentGroups.workflowStatus && componentGroups.workflowActions) {
      for (const status of componentGroups.workflowStatus) {
        const relatedActions = componentGroups.workflowActions.find(a =>
          a.workflow === status.workflow
        );
        if (relatedActions) {
          connections.push({
            type: 'workflow-components',
            from: status.name,
            to: relatedActions.name,
            relationship: 'status-actions',
            implementation: this.generateWorkflowConnection(status, relatedActions)
          });
        }
      }
    }

    return connections;
  }

  // Setup API integrations
  async setupAPIIntegrations(architecture) {
    const apiIntegrations = [];

    // Setup database API endpoints
    for (const database of architecture.databases) {
      const endpoints = this.generateDatabaseEndpoints(database);
      apiIntegrations.push({
        type: 'database-api',
        database: database.name,
        endpoints,
        implementation: this.generateAPIImplementation(database)
      });
    }

    // Setup workflow API endpoints
    for (const workflow of architecture.workflows) {
      const endpoints = this.generateWorkflowEndpoints(workflow);
      apiIntegrations.push({
        type: 'workflow-api',
        workflow: workflow.name,
        endpoints,
        implementation: this.generateWorkflowAPIImplementation(workflow)
      });
    }

    return apiIntegrations;
  }

  // Configure routing for components
  async configureRouting(components) {
    const routingSetup = [];

    // Find page components
    const pages = components.filter(c => c.type === 'dashboard' || c.type === 'page');

    // Generate routing configuration
    const routes = pages.map(page => ({
      path: this.generateRoutePath(page),
      component: page.name,
      layout: 'TMSLayout'
    }));

    routingSetup.push({
      type: 'page-routing',
      routes,
      implementation: this.generateRoutingImplementation(routes)
    });

    // Generate navigation configuration
    const navigation = this.generateNavigationConfig(pages);
    routingSetup.push({
      type: 'navigation',
      config: navigation,
      implementation: this.generateNavigationImplementation(navigation)
    });

    return routingSetup;
  }

  // Wire state management
  async wireStateManagement(components) {
    const stateWiring = [];

    // Group components by database
    const databaseGroups = this.groupComponentsByDatabase(components);

    // Create context providers for each database
    for (const [database, dbComponents] of Object.entries(databaseGroups)) {
      const contextProvider = this.generateContextProvider(database, dbComponents);
      stateWiring.push({
        type: 'database-context',
        database,
        provider: contextProvider,
        consumers: dbComponents.map(c => c.name)
      });
    }

    // Create global state management
    const globalState = this.generateGlobalState(components);
    stateWiring.push({
      type: 'global-state',
      implementation: globalState
    });

    return stateWiring;
  }

  // Validate integration completeness
  async validateIntegration(integrationResults) {
    const validation = {
      connections: { valid: true, issues: [] },
      apis: { valid: true, issues: [] },
      routing: { valid: true, issues: [] },
      state: { valid: true, issues: [] },
      overall: { valid: true, score: 100 }
    };

    // Validate connections
    const connections = integrationResults.connections;
    if (connections.length === 0) {
      validation.connections.valid = false;
      validation.connections.issues.push('No component connections established');
    }

    // Validate APIs
    const apis = integrationResults.apiIntegrations;
    if (apis.length === 0) {
      validation.apis.valid = false;
      validation.apis.issues.push('No API integrations configured');
    }

    // Validate routing
    const routing = integrationResults.routingSetup;
    if (routing.length === 0) {
      validation.routing.valid = false;
      validation.routing.issues.push('No routing configuration generated');
    }

    // Validate state management
    const state = integrationResults.stateWiring;
    if (state.length === 0) {
      validation.state.valid = false;
      validation.state.issues.push('No state management configured');
    }

    // Calculate overall score
    const validComponents = [validation.connections.valid, validation.apis.valid,
                           validation.routing.valid, validation.state.valid].filter(Boolean).length;
    validation.overall.score = (validComponents / 4) * 100;
    validation.overall.valid = validation.overall.score >= 75;

    return validation;
  }

  // Helper methods
  groupComponentsByType(components) {
    return components.reduce((groups, component) => {
      if (!groups[component.type]) {
        groups[component.type] = [];
      }
      groups[component.type].push(component);
      return groups;
    }, {});
  }

  groupComponentsByDatabase(components) {
    return components.reduce((groups, component) => {
      const db = component.database || 'global';
      if (!groups[db]) {
        groups[db] = [];
      }
      groups[db].push(component);
      return groups;
    }, {});
  }

  generateTableFormConnection(table, form) {
    return `
import React, { useState } from 'react';
import ${table.name} from './${table.name}';
import ${form.name} from './${form.name}';

const ${table.database}Management = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleEdit = (item) => {
    setSelectedItem(item);
    setShowForm(true);
  };

  const handleFormSubmit = (data) => {
    // Handle form submission
    console.log('Form submitted:', data);
    setShowForm(false);
    setSelectedItem(null);
  };

  return (
    <div>
      <${table.name}
        data={[]} // Connect to actual data source
        onEdit={handleEdit}
      />
      {showForm && (
        <${form.name}
          initialData={selectedItem}
          onSubmit={handleFormSubmit}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  );
};

export default ${table.database}Management;
`;
  }

  generateTableModalConnection(table, modal) {
    return `
import React, { useState } from 'react';
import ${table.name} from './${table.name}';
import ${modal.name} from './${modal.name}';

const ${table.database}Details = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleViewDetails = (item) => {
    setSelectedItem(item);
    setShowModal(true);
  };

  return (
    <div>
      <${table.name}
        data={[]} // Connect to actual data source
        onViewDetails={handleViewDetails}
      />
      <${modal.name}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="${table.database} Details"
      >
        {selectedItem && (
          <div className="space-y-4">
            {Object.entries(selectedItem).map(([key, value]) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  {key}
                </label>
                <p className="mt-1 text-sm text-gray-900 dark:text-white">{value}</p>
              </div>
            ))}
          </div>
        )}
      </${modal.name}>
    </div>
  );
};

export default ${table.database}Details;
`;
  }

  generateWorkflowConnection(status, actions) {
    return `
import React, { useState } from 'react';
import ${status.name} from './${status.name}';
import ${actions.name} from './${actions.name}';

const ${status.workflow.replace(/\s+/g, '')}Manager = () => {
  const [currentStatus, setCurrentStatus] = useState('pending');

  const handleStart = () => setCurrentStatus('in-progress');
  const handlePause = () => setCurrentStatus('paused');
  const handleStop = () => setCurrentStatus('stopped');

  return (
    <div className="space-y-4">
      <${status.name} status={currentStatus} />
      <${actions.name}
        currentStatus={currentStatus}
        onStart={handleStart}
        onPause={handlePause}
        onStop={handleStop}
      />
    </div>
  );
};

export default ${status.workflow.replace(/\s+/g, '')}Manager;
`;
  }

  getNotionEndpoints() {
    return [
      { method: 'GET', path: '/databases', description: 'List databases' },
      { method: 'POST', path: '/databases/{id}/query', description: 'Query database' },
      { method: 'POST', path: '/pages', description: 'Create page' },
      { method: 'PATCH', path: '/pages/{id}', description: 'Update page' }
    ];
  }

  getRoutingConfig() {
    return {
      type: 'hash',
      routes: [
        { path: '', component: 'Home' },
        { path: 'architect', component: 'ArchitectDashboard' },
        { path: 'tms/*', component: 'TMSLayout' }
      ]
    };
  }

  getContextConfig() {
    return [
      { name: 'ThemeContext', purpose: 'Dark mode management' },
      { name: 'RouterContext', purpose: 'Navigation state' },
      { name: 'TMSDataContext', purpose: 'TMS data management' }
    ];
  }

  generateDatabaseEndpoints(database) {
    return [
      { method: 'GET', path: `/api/${database.name.toLowerCase()}`, description: `Get all ${database.name}` },
      { method: 'POST', path: `/api/${database.name.toLowerCase()}`, description: `Create ${database.name}` },
      { method: 'PUT', path: `/api/${database.name.toLowerCase()}/{id}`, description: `Update ${database.name}` },
      { method: 'DELETE', path: `/api/${database.name.toLowerCase()}/{id}`, description: `Delete ${database.name}` }
    ];
  }

  generateWorkflowEndpoints(workflow) {
    return [
      { method: 'POST', path: `/api/workflows/${workflow.name.toLowerCase()}/start`, description: `Start ${workflow.name}` },
      { method: 'POST', path: `/api/workflows/${workflow.name.toLowerCase()}/pause`, description: `Pause ${workflow.name}` },
      { method: 'POST', path: `/api/workflows/${workflow.name.toLowerCase()}/stop`, description: `Stop ${workflow.name}` },
      { method: 'GET', path: `/api/workflows/${workflow.name.toLowerCase()}/status`, description: `Get ${workflow.name} status` }
    ];
  }

  generateAPIImplementation(database) {
    return `
// API implementation for ${database.name}
export const ${database.name}API = {
  async getAll() {
    // Implementation for fetching all ${database.name}
    const response = await fetch('/api/${database.name.toLowerCase()}');
    return response.json();
  },

  async create(data) {
    // Implementation for creating ${database.name}
    const response = await fetch('/api/${database.name.toLowerCase()}', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  async update(id, data) {
    // Implementation for updating ${database.name}
    const response = await fetch(\`/api/${database.name.toLowerCase()}/\${id}\`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  async delete(id) {
    // Implementation for deleting ${database.name}
    await fetch(\`/api/${database.name.toLowerCase()}/\${id}\`, {
      method: 'DELETE'
    });
  }
};
`;
  }

  generateWorkflowAPIImplementation(workflow) {
    return `
// API implementation for ${workflow.name}
export const ${workflow.name.replace(/\s+/g, '')}API = {
  async start(params = {}) {
    const response = await fetch('/api/workflows/${workflow.name.toLowerCase()}/start', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params)
    });
    return response.json();
  },

  async pause() {
    const response = await fetch('/api/workflows/${workflow.name.toLowerCase()}/pause', {
      method: 'POST'
    });
    return response.json();
  },

  async stop() {
    const response = await fetch('/api/workflows/${workflow.name.toLowerCase()}/stop', {
      method: 'POST'
    });
    return response.json();
  },

  async getStatus() {
    const response = await fetch('/api/workflows/${workflow.name.toLowerCase()}/status');
    return response.json();
  }
};
`;
  }

  generateRoutePath(page) {
    const name = page.name.toLowerCase();
    if (name.includes('dashboard')) return 'dashboard';
    if (name.includes('management')) return 'management';
    return name;
  }

  generateRoutingImplementation(routes) {
    return `
import React from 'react';
import { RouterContext } from '../contexts/RouterContext';

${routes.map(route => `import ${route.component} from '../pages/${route.component}';`).join('\n')}

export const TMSRoutes = () => {
  const { currentRoute } = useContext(RouterContext);

  const renderRoute = () => {
    switch (currentRoute) {
${routes.map(route => `      case '${route.path}': return <${route.component} />;`).join('\n')}
      default: return <Home />;
    }
  };

  return renderRoute();
};
`;
  }

  generateNavigationConfig(pages) {
    return pages.map(page => ({
      path: this.generateRoutePath(page),
      label: page.name.replace(/([A-Z])/g, ' $1').trim(),
      icon: this.getPageIcon(page.type)
    }));
  }

  getPageIcon(type) {
    const icons = {
      dashboard: 'Settings',
      management: 'Database',
      default: 'FileText'
    };
    return icons[type] || icons.default;
  }

  generateNavigationImplementation(navigation) {
    return `
import React from 'react';
import { useRouter } from '../contexts/RouterContext';
${navigation.map(nav => `import { ${nav.icon} } from 'lucide-react';`).filter((v, i, a) => a.indexOf(v) === i).join('\n')}

export const TMSNavigation = () => {
  const { currentRoute, navigate } = useRouter();

  const navigation = ${JSON.stringify(navigation, null, 2)};

  return (
    <nav className="space-y-2">
      {navigation.map(item => {
        const Icon = ${navigation.map(nav => nav.icon).join(' || ')};
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={\`w-full flex items-center gap-3 px-3 py-2 text-left rounded-lg transition-colors \${
              currentRoute === item.path
                ? 'bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-400'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
            }\`}
          >
            <Icon size={18} />
            <span className="text-sm">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
`;
  }

  generateContextProvider(database, components) {
    return `
import React, { createContext, useContext, useState, useEffect } from 'react';

const ${database}Context = createContext();

export const ${database}Provider = ({ children }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Load ${database} data
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      // Replace with actual API call
      const result = await fetch('/api/${database.toLowerCase()}');
      const jsonData = await result.json();
      setData(jsonData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const value = {
    data,
    loading,
    error,
    loadData
  };

  return (
    <${database}Context.Provider value={value}>
      {children}
    </${database}Context.Provider>
  );
};

export const use${database} = () => {
  const context = useContext(${database}Context);
  if (!context) {
    throw new Error('use${database} must be used within ${database}Provider');
  }
  return context;
};
`;
  }

  generateGlobalState(components) {
    return `
import React, { createContext, useContext, useReducer } from 'react';

// Global TMS State Management
const TMSStateContext = createContext();
const TMSDispatchContext = createContext();

// Initial state
const initialState = {
  databases: {
    drivers: { data: [], loading: false },
    vehicles: { data: [], loading: false },
    shifts: { data: [], loading: false },
    activeOps: { data: [], loading: false }
  },
  workflows: {
    booking: { status: 'idle', data: null },
    operations: { status: 'idle', data: null }
  },
  ui: {
    theme: 'light',
    sidebar: { open: true },
    modals: {}
  }
};

// Reducer
const tmsReducer = (state, action) => {
  switch (action.type) {
    case 'SET_DATABASE_DATA':
      return {
        ...state,
        databases: {
          ...state.databases,
          [action.database]: {
            ...state.databases[action.database],
            data: action.data,
            loading: false
          }
        }
      };

    case 'SET_DATABASE_LOADING':
      return {
        ...state,
        databases: {
          ...state.databases,
          [action.database]: {
            ...state.databases[action.database],
            loading: action.loading
          }
        }
      };

    case 'SET_WORKFLOW_STATUS':
      return {
        ...state,
        workflows: {
          ...state.workflows,
          [action.workflow]: {
            ...state.workflows[action.workflow],
            status: action.status,
            data: action.data
          }
        }
      };

    case 'TOGGLE_THEME':
      return {
        ...state,
        ui: {
          ...state.ui,
          theme: state.ui.theme === 'light' ? 'dark' : 'light'
        }
      };

    default:
      return state;
  }
};

// Provider component
export const TMSProvider = ({ children }) => {
  const [state, dispatch] = useReducer(tmsReducer, initialState);

  return (
    <TMSStateContext.Provider value={state}>
      <TMSDispatchContext.Provider value={dispatch}>
        {children}
      </TMSDispatchContext.Provider>
    </TMSStateContext.Provider>
  );
};

// Custom hooks
export const useTMSState = () => {
  const context = useContext(TMSStateContext);
  if (!context) {
    throw new Error('useTMSState must be used within TMSProvider');
  }
  return context;
};

export const useTMSDispatch = () => {
  const context = useContext(TMSDispatchContext);
  if (!context) {
    throw new Error('useTMSDispatch must be used within TMSProvider');
  }
  return context;
};
`;
  }
}

// Factory function to create IntegrationOrchestrator instance
export const createIntegrationOrchestrator = () => {
  return new IntegrationOrchestrator();
};

export default IntegrationOrchestrator;
