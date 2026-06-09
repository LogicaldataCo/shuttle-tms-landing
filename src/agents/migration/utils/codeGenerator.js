/**
 * Code Generation Utilities for TMS Migration
 *
 * Handles React component generation, API client creation,
 * and utility function generation from system architecture
 */

import { MIGRATION_CONFIG } from '../config/migrationConfig.js';

export class CodeGenerator {
  constructor() {
    this.templates = {};
    this.generatedCode = new Map();
    this.generationStats = {
      totalGenerated: 0,
      components: 0,
      hooks: 0,
      apis: 0,
      utils: 0
    };
  }

  /**
   * Generate complete React application from architecture
   */
  async generateFromArchitecture(architecture) {
    console.log('🏗️ Generating React application from TMS architecture...');

    const results = {
      components: [],
      hooks: [],
      apis: [],
      utils: [],
      routing: null,
      statistics: {}
    };

    try {
      // Generate components for each database
      for (const database of architecture.databases) {
        const components = await this.generateDatabaseComponents(database);
        results.components.push(...components);
      }

      // Generate workflow components
      for (const workflow of architecture.workflows) {
        const components = await this.generateWorkflowComponents(workflow);
        results.components.push(...components);
      }

      // Generate custom hooks
      results.hooks = await this.generateCustomHooks(architecture);

      // Generate API clients
      results.apis = await this.generateAPIClients(architecture);

      // Generate utility functions
      results.utils = await this.generateUtilities(architecture);

      // Generate routing configuration (placeholder)
      results.routing = null;

      results.statistics = this.getGenerationStatistics();

      console.log(`✅ Generated ${results.components.length} components, ${results.hooks.length} hooks, ${results.apis.length} APIs`);

      return results;

    } catch (error) {
      console.error('❌ Code generation failed:', error);
      throw error;
    }
  }

  /**
   * Generate components for a database
   */
  async generateDatabaseComponents(database) {
    const components = [];

    // Data table component
    const tableComponent = this.generateDataTableComponent(database);
    components.push(tableComponent);

    // Form component for CRUD operations
    const formComponent = this.generateFormComponent(database);
    components.push(formComponent);

    return components;
  }

  /**
   * Generate workflow components
   */
  async generateWorkflowComponents(workflow) {
    const components = [];

    // Status display component
    const statusComponent = this.generateStatusComponent(workflow);
    components.push(statusComponent);

    // Actions component
    const actionsComponent = this.generateActionsComponent(workflow);
    components.push(actionsComponent);

    // Progress component
    const progressComponent = this.generateProgressComponent(workflow);
    components.push(progressComponent);

    return components;
  }

  /**
   * Generate custom hooks
   */
  async generateCustomHooks(architecture) {
    const hooks = [];

    // Database hooks
    for (const database of architecture.databases) {
      const hook = this.generateDatabaseHook(database);
      hooks.push(hook);
    }

    return hooks;
  }

  /**
   * Generate API clients
   */
  async generateAPIClients(architecture) {
    const apis = [];

    // Database API clients
    for (const database of architecture.databases) {
      const api = this.generateDatabaseAPI(database);
      apis.push(api);
    }

    // Workflow API clients
    for (const workflow of architecture.workflows) {
      const api = this.generateWorkflowAPI(workflow);
      apis.push(api);
    }

    return apis;
  }

  /**
   * Generate utility functions
   */
  async generateUtilities(architecture) {
    const utils = [];

    // Data validation utilities
    utils.push(this.generateValidationUtils());

    return utils;
  }

  // Component generation methods
  generateDataTableComponent(database) {
    const componentCode = `import React, { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, Search, Edit, Trash2, Eye } from 'lucide-react';
import PropTypes from 'prop-types';

const ${database.name}Table = ({
  data = [],
  onEdit,
  onDelete,
  onView,
  searchable = true,
  sortable = true,
  paginated = true,
  pageSize = 10
}) => {
  const [sortField, setSortField] = useState('');
  const [sortDirection, setSortDirection] = useState('asc');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const columns = [
${database.fields.map(field => `    { key: '${field.name.toLowerCase().replace(/\\s+/g, '')}', label: '${field.name}', sortable: true }`).join(',\n')}
  ];

  const filteredAndSortedData = useMemo(() => {
    let filtered = data.filter(item =>
      Object.values(item).some(value =>
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      )
    );

    if (sortField && sortable) {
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
  }, [data, searchTerm, sortField, sortDirection, sortable]);

  const paginatedData = useMemo(() => {
    if (!paginated) return filteredAndSortedData;
    const startIndex = (currentPage - 1) * pageSize;
    return filteredAndSortedData.slice(startIndex, startIndex + pageSize);
  }, [filteredAndSortedData, currentPage, pageSize, paginated]);

  const handleSort = (field) => {
    if (!sortable) return;
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">
            ${database.name} Management
          </h3>
          {searchable && (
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
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              {columns.map(column => (
                <th
                  key={column.key}
                  onClick={() => sortable && column.sortable !== false && handleSort(column.key)}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                >
                  <div className="flex items-center gap-1">
                    {column.label}
                    {sortable && column.sortable !== false && sortField === column.key && (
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
            {paginatedData.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                {columns.map(column => (
                  <td key={column.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {item[column.key]}
                  </td>
                ))}
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex gap-2 justify-end">
                    {onView && (
                      <button
                        onClick={() => onView(item)}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 p-1"
                        title="View Details"
                      >
                        <Eye size={16} />
                      </button>
                    )}
                    {onEdit && (
                      <button
                        onClick={() => onEdit(item)}
                        className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300 p-1"
                        title="Edit"
                      >
                        <Edit size={16} />
                      </button>
                    )}
                    {onDelete && (
                      <button
                        onClick={() => onDelete(item)}
                        className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 p-1"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {paginatedData.length === 0 && (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          No ${database.name.toLowerCase()} data found
        </div>
      )}
    </div>
  );
};

${database.name}Table.propTypes = {
  data: PropTypes.array,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
  onView: PropTypes.func,
  searchable: PropTypes.bool,
  sortable: PropTypes.bool,
  paginated: PropTypes.bool,
  pageSize: PropTypes.number
};

export default ${database.name}Table;`;

    this.generatedCode.set(`${database.name}Table`, componentCode);
    this.generationStats.components++;

    return {
      name: `${database.name}Table`,
      type: 'dataTable',
      code: componentCode,
      path: `src/components/tms/${database.name}Table.jsx`,
      database: database.name
    };
  }

  generateFormComponent(database) {
    const componentCode = `import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const ${database.name}Form = ({ onSubmit, onCancel, initialData = {} }) => {
  const schema = yup.object().shape({
${database.fields.filter(f => f.required).map(field => `    ${field.name.toLowerCase().replace(/\\s+/g, '')}: yup.${this.getYupType(field.type)}().required('${field.name} is required')`).join(',\n')}
  });

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema),
    defaultValues: initialData
  });

  const handleFormSubmit = (data) => {
    onSubmit(data);
    if (!initialData.id) reset(); // Reset only for new entries
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">
          {initialData.id ? 'Edit' : 'Add'} ${database.name}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
${database.fields.map(field => `          <div key="${field.name.toLowerCase().replace(/\\s+/g, '')}" className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              ${field.name} ${field.required ? '*' : ''}
            </label>
            <input
              type="${this.getInputType(field.type)}"
              {...register('${field.name.toLowerCase().replace(/\\s+/g, '')}')}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
            {errors.${field.name.toLowerCase().replace(/\\s+/g, '')} && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.${field.name.toLowerCase().replace(/\\s+/g, '')}.message}
              </p>
            )}
          </div>`).join('')}
        </div>

        <div className="flex gap-4 mt-8">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            {initialData.id ? 'Update' : 'Create'} ${database.name}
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

${database.name}Form.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func,
  initialData: PropTypes.object
};

export default ${database.name}Form;`;

    this.generatedCode.set(`${database.name}Form`, componentCode);
    this.generationStats.components++;

    return {
      name: `${database.name}Form`,
      type: 'form',
      code: componentCode,
      path: `src/components/tms/${database.name}Form.jsx`,
      database: database.name
    };
  }

  generateDatabaseHook(database) {
    const hookCode = `import { useState, useEffect } from 'react';

export const use${database.name} = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      // TODO: Replace with actual API call
      const result = await fetch('/api/${database.name.toLowerCase()}');
      const jsonData = await result.json();
      setData(jsonData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const create = async (item) => {
    try {
      const result = await fetch('/api/${database.name.toLowerCase()}', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item)
      });
      const newItem = await result.json();
      setData(prev => [...prev, newItem]);
      return newItem;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const update = async (id, updates) => {
    try {
      const result = await fetch(\`/api/${database.name.toLowerCase()}/\${id}\`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      const updatedItem = await result.json();
      setData(prev => prev.map(item =>
        item.id === id ? updatedItem : item
      ));
      return updatedItem;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const remove = async (id) => {
    try {
      await fetch(\`/api/${database.name.toLowerCase()}/\${id}\`, {
        method: 'DELETE'
      });
      setData(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return {
    data,
    loading,
    error,
    create,
    update,
    remove,
    refresh: loadData
  };
};`;

    this.generatedCode.set(`use${database.name}`, hookCode);
    this.generationStats.hooks++;

    return {
      name: `use${database.name}`,
      type: 'hook',
      code: hookCode,
      path: `src/hooks/use${database.name}.js`,
      database: database.name
    };
  }

  generateDatabaseAPI(database) {
    const apiCode = `// API client for ${database.name}
export const ${database.name}API = {
  async getAll() {
    const response = await fetch('/api/${database.name.toLowerCase()}');
    return response.json();
  },

  async getById(id) {
    const response = await fetch(\`/api/${database.name.toLowerCase()}/\${id}\`);
    return response.json();
  },

  async create(data) {
    const response = await fetch('/api/${database.name.toLowerCase()}', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  async update(id, data) {
    const response = await fetch(\`/api/${database.name.toLowerCase()}/\${id}\`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  async delete(id) {
    await fetch(\`/api/${database.name.toLowerCase()}/\${id}\`, {
      method: 'DELETE'
    });
  }
};

export default ${database.name}API;`;

    this.generatedCode.set(`${database.name}API`, apiCode);
    this.generationStats.apis++;

    return {
      name: `${database.name}API`,
      type: 'api',
      code: apiCode,
      path: `src/utils/${database.name}API.js`,
      database: database.name
    };
  }

  generateValidationUtils() {
    const utilsCode = `// Data validation utilities

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
  return phoneRegex.test(phone);
};

export const validateRequired = (value) => {
  return value !== null && value !== undefined && String(value).trim() !== '';
};

export const validateDate = (date) => {
  const dateObj = new Date(date);
  return dateObj instanceof Date && !isNaN(dateObj);
};

export const validateTMSData = (data, schema) => {
  const errors = {};

  schema.fields.forEach(field => {
    const value = data[field.name.toLowerCase().replace(/\\s+/g, '')];

    if (field.required && !validateRequired(value)) {
      errors[field.name] = \`\${field.name} is required\`;
    }

    // Type-specific validation
    switch (field.type) {
      case 'Email':
        if (value && !validateEmail(value)) {
          errors[field.name] = 'Invalid email format';
        }
        break;
      case 'Phone':
        if (value && !validatePhone(value)) {
          errors[field.name] = 'Invalid phone format';
        }
        break;
      case 'DateTime':
        if (value && !validateDate(value)) {
          errors[field.name] = 'Invalid date format';
        }
        break;
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};`;

    this.generatedCode.set('validationUtils', utilsCode);
    this.generationStats.utils++;

    return {
      name: 'validationUtils',
      type: 'utils',
      code: utilsCode,
      path: 'src/utils/validationUtils.js'
    };
  }

  // Helper methods
  getYupType(fieldType) {
    const typeMap = {
      'Text': 'string',
      'Email': 'string',
      'Phone': 'string',
      'Number': 'number',
      'DateTime': 'date'
    };
    return typeMap[fieldType] || 'string';
  }

  getInputType(fieldType) {
    const typeMap = {
      'Text': 'text',
      'Email': 'email',
      'Phone': 'tel',
      'Number': 'number',
      'DateTime': 'datetime-local'
    };
    return typeMap[fieldType] || 'text';
  }

  getGenerationStatistics() {
    return {
      ...this.generationStats,
      generatedFiles: Array.from(this.generatedCode.keys())
    };
  }
}

// Factory function to create CodeGenerator instance
export const createCodeGenerator = () => {
  return new CodeGenerator();
};

export default CodeGenerator;
