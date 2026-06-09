/**
 * Component Generator Agent
 *
 * Generates React components from TMS system architecture
 * Uses Cline project memory and intelligent code generation
 */

import { MIGRATION_CONFIG, validateGeneration } from '../config/migrationConfig.js';

export class ComponentGenerator {
  constructor() {
    this.templates = {};
    this.generatedComponents = [];
    this.generationStats = {
      totalGenerated: 0,
      successful: 0,
      failed: 0,
      byType: {}
    };
  }

  // Initialize component generation system
  async initialize() {
    console.log('🏗️ Initializing Component Generator...');

    // Load project context from .cline-memory
    await this.loadProjectContext();

    // Load code generation templates
    await this.loadTemplates();

    console.log('✅ Component Generator initialized');
  }

  // Load project context from Cline memory
  async loadProjectContext() {
    try {
      // This would load from .cline-memory/project-context.json
      this.projectContext = {
        domain: 'TMS',
        databases: ['Drivers', 'Vehicles', 'Shifts', 'Active Operations'],
        workflows: ['Booking Process', 'Operations Management'],
        technologies: ['React 19.2.0', 'Tailwind CSS', 'Lucide Icons']
      };
      console.log('📚 Loaded TMS project context');
    } catch (error) {
      console.error('❌ Failed to load project context:', error);
    }
  }

  // Load code generation templates
  async loadTemplates() {
    this.templates = {
      dataTable: this.getDataTableTemplate(),
      form: this.getFormTemplate(),
      dashboard: this.getDashboardTemplate(),
      modal: this.getModalTemplate(),
      hook: this.getHookTemplate()
    };
    console.log('📝 Loaded code generation templates');
  }

  // Generate components from system architecture
  async generateFromArchitecture(architecture) {
    console.log('🏗️ Generating components from TMS architecture...');

    const results = {
      components: [],
      hooks: [],
      pages: [],
      statistics: {}
    };

    try {
      // Generate database components
      for (const database of architecture.databases) {
        const components = await this.generateDatabaseComponents(database);
        results.components.push(...components);
      }

      // Generate workflow components
      for (const workflow of architecture.workflows) {
        const components = await this.generateWorkflowComponents(workflow);
        results.components.push(...components);
      }

      // Generate dashboard components
      const dashboardComponents = await this.generateDashboardComponents(architecture);
      results.pages.push(...dashboardComponents);

      // Generate custom hooks
      const hooks = await this.generateHooks(architecture);
      results.hooks.push(...hooks);

      results.statistics = this.getGenerationStatistics();

      console.log(`✅ Generated ${results.components.length} components, ${results.hooks.length} hooks, ${results.pages.length} pages`);

      return results;

    } catch (error) {
      console.error('❌ Component generation failed:', error);
      throw error;
    }
  }

  // Generate components for a database
  async generateDatabaseComponents(database) {
    const components = [];

    // Data table component
    const tableComponent = await this.generateDataTable(database);
    components.push(tableComponent);

    // Form component for CRUD operations
    const formComponent = await this.generateForm(database);
    components.push(formComponent);

    // Modal component for detailed views
    const modalComponent = await this.generateModal(database);
    components.push(modalComponent);

    return components;
  }

  // Generate components for a workflow
  async generateWorkflowComponents(workflow) {
    const components = [];

    // Workflow status component
    const statusComponent = await this.generateWorkflowStatus(workflow);
    components.push(statusComponent);

    // Workflow actions component
    const actionsComponent = await this.generateWorkflowActions(workflow);
    components.push(actionsComponent);

    return components;
  }

  // Generate dashboard components
  async generateDashboardComponents(architecture) {
    const pages = [];

    // Main dashboard page
    const mainDashboard = await this.generateMainDashboard(architecture);
    pages.push(mainDashboard);

    // Database management pages
    for (const database of architecture.databases) {
      const dbPage = await this.generateDatabasePage(database);
      pages.push(dbPage);
    }

    return pages;
  }

  // Generate custom hooks
  async generateHooks(architecture) {
    const hooks = [];

    // Database hooks
    for (const database of architecture.databases) {
      const hook = await this.generateDatabaseHook(database);
      hooks.push(hook);
    }

    // Workflow hooks
    for (const workflow of architecture.workflows) {
      const hook = await this.generateWorkflowHook(workflow);
      hooks.push(hook);
    }

    return hooks;
  }

  // Generate data table component
  async generateDataTable(database) {
    const template = this.templates.dataTable;
    const componentCode = template
      .replace(/{{ComponentName}}/g, `${database.name}Table`)
      .replace(/{{DatabaseName}}/g, database.name)
      .replace(/{{Fields}}/g, this.generateTableFields(database.fields))
      .replace(/{{Columns}}/g, this.generateTableColumns(database.fields));

    const validation = validateGeneration('component', componentCode);

    return {
      name: `${database.name}Table`,
      type: 'dataTable',
      code: componentCode,
      path: `components/tms/${database.name}Table.jsx`,
      validation,
      database: database.name
    };
  }

  // Generate form component
  async generateForm(database) {
    const template = this.templates.form;
    const componentCode = template
      .replace(/{{ComponentName}}/g, `${database.name}Form`)
      .replace(/{{DatabaseName}}/g, database.name)
      .replace(/{{Fields}}/g, this.generateFormFields(database.fields));

    const validation = validateGeneration('component', componentCode);

    return {
      name: `${database.name}Form`,
      type: 'form',
      code: componentCode,
      path: `components/tms/${database.name}Form.jsx`,
      validation,
      database: database.name
    };
  }

  // Generate modal component
  async generateModal(database) {
    const template = this.templates.modal;
    const componentCode = template
      .replace(/{{ComponentName}}/g, `${database.name}Modal`)
      .replace(/{{DatabaseName}}/g, database.name);

    const validation = validateGeneration('component', componentCode);

    return {
      name: `${database.name}Modal`,
      type: 'modal',
      code: componentCode,
      path: `components/tms/${database.name}Modal.jsx`,
      validation,
      database: database.name
    };
  }

  // Generate workflow status component
  async generateWorkflowStatus(workflow) {
    const componentCode = `
import React from 'react';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';

const ${workflow.name.replace(/\s+/g, '')}Status = ({ status, details }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'in-progress': return <Clock className="w-5 h-5 text-blue-500" />;
      case 'error': return <AlertCircle className="w-5 h-5 text-red-500" />;
      default: return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-50 border-green-200 text-green-800';
      case 'in-progress': return 'bg-blue-50 border-blue-200 text-blue-800';
      case 'error': return 'bg-red-50 border-red-200 text-red-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  return (
    <div className={\`flex items-center gap-3 p-4 rounded-lg border \${getStatusColor(status)}\`}>
      {getStatusIcon(status)}
      <div>
        <h3 className="font-medium">{workflow.name} Status</h3>
        <p className="text-sm opacity-75">{details || status}</p>
      </div>
    </div>
  );
};

${workflow.name.replace(/\s+/g, '')}Status.propTypes = {
  status: PropTypes.oneOf(['completed', 'in-progress', 'error', 'pending']),
  details: PropTypes.string
};

export default ${workflow.name.replace(/\s+/g, '')}Status;
`;

    const validation = validateGeneration('component', componentCode);

    return {
      name: `${workflow.name.replace(/\s+/g, '')}Status`,
      type: 'workflowStatus',
      code: componentCode,
      path: `components/tms/${workflow.name.replace(/\s+/g, '')}Status.jsx`,
      validation,
      workflow: workflow.name
    };
  }

  // Generate workflow actions component
  async generateWorkflowActions(workflow) {
    const componentCode = `
import React from 'react';
import { Play, Pause, Square } from 'lucide-react';

const ${workflow.name.replace(/\s+/g, '')}Actions = ({ onStart, onPause, onStop, currentStatus }) => {
  const actions = [
    {
      id: 'start',
      label: 'Start',
      icon: Play,
      disabled: currentStatus === 'in-progress',
      onClick: onStart,
      className: 'bg-green-600 hover:bg-green-700 disabled:bg-gray-400'
    },
    {
      id: 'pause',
      label: 'Pause',
      icon: Pause,
      disabled: currentStatus !== 'in-progress',
      onClick: onPause,
      className: 'bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-400'
    },
    {
      id: 'stop',
      label: 'Stop',
      icon: Square,
      disabled: currentStatus === 'stopped',
      onClick: onStop,
      className: 'bg-red-600 hover:bg-red-700 disabled:bg-gray-400'
    }
  ];

  return (
    <div className="flex gap-2">
      {actions.map(action => {
        const Icon = action.icon;
        return (
          <button
            key={action.id}
            onClick={action.onClick}
            disabled={action.disabled}
            className={\`flex items-center gap-2 px-4 py-2 text-white rounded-lg transition-colors \${action.className}\`}
          >
            <Icon size={16} />
            {action.label}
          </button>
        );
      })}
    </div>
  );
};

${workflow.name.replace(/\s+/g, '')}Actions.propTypes = {
  onStart: PropTypes.func,
  onPause: PropTypes.func,
  onStop: PropTypes.func,
  currentStatus: PropTypes.string
};

export default ${workflow.name.replace(/\s+/g, '')}Actions;
`;

    const validation = validateGeneration('component', componentCode);

    return {
      name: `${workflow.name.replace(/\s+/g, '')}Actions`,
      type: 'workflowActions',
      code: componentCode,
      path: `components/tms/${workflow.name.replace(/\s+/g, '')}Actions.jsx`,
      validation,
      workflow: workflow.name
    };
  }

  // Generate main dashboard
  async generateMainDashboard(architecture) {
    const componentCode = `
import React from 'react';
import { Settings, Database, TrendingUp, Users } from 'lucide-react';
import SystemOverview from '../components/architect/SystemOverview';

const TMSDashboard = () => {
  const stats = [
    {
      title: 'Active Operations',
      value: '2',
      icon: Settings,
      color: 'blue'
    },
    {
      title: 'Total Drivers',
      value: '12',
      icon: Users,
      color: 'green'
    },
    {
      title: 'Fleet Vehicles',
      value: '8',
      icon: Database,
      color: 'purple'
    },
    {
      title: 'Monthly Revenue',
      value: '$45,678',
      icon: TrendingUp,
      color: 'yellow'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Settings size={16} className="text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-gray-900 dark:text-white">
                    TMS Dashboard
                  </h1>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Transportation Management System
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {stat.value}
                    </p>
                  </div>
                  <div className={\`p-3 rounded-full bg-\${stat.color}-100 dark:bg-\${stat.color}-900/20\`}>
                    <Icon className={\`w-6 h-6 text-\${stat.color}-600 dark:text-\${stat.color}-400\`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* System Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <SystemOverview />
        </div>
      </div>
    </div>
  );
};

export default TMSDashboard;
`;

    const validation = validateGeneration('page', componentCode);

    return {
      name: 'TMSDashboard',
      type: 'dashboard',
      code: componentCode,
      path: 'pages/tms/Dashboard.jsx',
      validation
    };
  }

  // Helper methods for template generation
  generateTableFields(fields) {
    return fields.map(field => `    { name: '${field.name}', type: '${field.type}', required: ${field.required} }`).join(',\n');
  }

  generateTableColumns(fields) {
    return fields.map(field => `      { key: '${field.name.toLowerCase().replace(/\\s+/g, '')}', label: '${field.name}', sortable: true }`).join(',\n');
  }

  generateFormFields(fields) {
    return fields.map(field => `
    <div key="${field.name.toLowerCase().replace(/\s+/g, '')}" className="mb-4">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        ${field.name} ${field.required ? '*' : ''}
      </label>
      <input
        type="${this.getInputType(field.type)}"
        name="${field.name.toLowerCase().replace(/\s+/g, '')}"
        required={${field.required}}
        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
      />
    </div>`).join('');
  }

  getInputType(fieldType) {
    const typeMap = {
      'Text': 'text',
      'Email': 'email',
      'Phone': 'tel',
      'Number': 'number',
      'DateTime': 'datetime-local',
      'Select': 'text'
    };
    return typeMap[fieldType] || 'text';
  }

  // Template definitions
  getDataTableTemplate() {
    return `import React, { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, Search } from 'lucide-react';

const {{ComponentName}} = ({ data = [], onEdit, onDelete }) => {
  const [sortField, setSortField] = useState('');
  const [sortDirection, setSortDirection] = useState('asc');
  const [searchTerm, setSearchTerm] = useState('');

  const fields = [
{{Fields}}
  ];

  const columns = [
{{Columns}}
  ];

  const filteredAndSortedData = useMemo(() => {
    let filtered = data.filter(item =>
      Object.values(item).some(value =>
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      )
    );

    if (sortField) {
      filtered.sort((a, b) => {
        const aVal = a[sortField];
        const bVal = b[sortField];

        if (sortDirection === 'asc') {
          return aVal > bVal ? 1 : -1;
        }
        return aVal < bVal ? 1 : -1;
      });
    }

    return filtered;
  }, [data, searchTerm, sortField, sortDirection]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">
            {{DatabaseName}} Management
          </h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              {columns.map(column => (
                <th
                  key={column.key}
                  onClick={() => column.sortable && handleSort(column.key)}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                >
                  <div className="flex items-center gap-1">
                    {column.label}
                    {column.sortable && sortField === column.key && (
                      sortDirection === 'asc' ?
                        <ChevronUp className="w-4 h-4" /> :
                        <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </th>
              ))}
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {filteredAndSortedData.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                {columns.map(column => (
                  <td key={column.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {item[column.key]}
                  </td>
                ))}
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex gap-2 justify-end">
                    {onEdit && (
                      <button
                        onClick={() => onEdit(item)}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        Edit
                      </button>
                    )}
                    {onDelete && (
                      <button
                        onClick={() => onDelete(item)}
                        className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredAndSortedData.length === 0 && (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          No {{DatabaseName}} data found
        </div>
      )}
    </div>
  );
};

{{ComponentName}}.propTypes = {
  data: PropTypes.array,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func
};

export default {{ComponentName}};`;
  }

  getFormTemplate() {
    return `import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const {{ComponentName}} = ({ onSubmit, onCancel, initialData = {} }) => {
  const schema = yup.object().shape({
    // Add validation schema based on fields
  });

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema),
    defaultValues: initialData
  });

  const handleFormSubmit = (data) => {
    onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">
          {{DatabaseName}} Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
{{Fields}}
        </div>

        <div className="flex gap-4 mt-8">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Save {{DatabaseName}}
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-md hover:bg-gray-400 dark:hover:bg-gray-500"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  );
};

{{ComponentName}}.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func,
  initialData: PropTypes.object
};

export default {{ComponentName}};`;
  }

  getDashboardTemplate() {
    return `// Dashboard template - to be implemented based on architecture`;
  }

  getModalTemplate() {
    return `import React from 'react';
import { X } from 'lucide-react';

const {{ComponentName}} = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          onClick={onClose}
        ></div>

        {/* Modal panel */}
        <div className="inline-block align-bottom bg-white dark:bg-gray-800 rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              {title || '{{DatabaseName}} Details'}
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <X size={20} />
            </button>
          </div>

          {/* Content */}
          <div className="px-6 py-4">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

{{ComponentName}}.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  title: PropTypes.string,
  children: PropTypes.node
};

export default {{ComponentName}};`;
  }

  getHookTemplate() {
    return `// Custom hook template - to be implemented`;
  }

  // Get generation statistics
  getGenerationStatistics() {
    return {
      totalGenerated: this.generatedComponents.length,
      successful: this.generatedComponents.filter(c => c.validation.valid).length,
      failed: this.generatedComponents.filter(c => !c.validation.valid).length,
      byType: this.generatedComponents.reduce((acc, comp) => {
        acc[comp.type] = (acc[comp.type] || 0) + 1;
        return acc;
      }, {})
    };
  }
}

// Factory function to create ComponentGenerator instance
export const createComponentGenerator = () => {
  return new ComponentGenerator();
};

export default ComponentGenerator;
