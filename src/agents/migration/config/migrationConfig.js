// TMS Migration Agent Configuration
// Defines paths, rules, and MCP tool integration for documentation-to-code conversion

export const MIGRATION_CONFIG = {
  // Source paths (where documentation lives)
  source: {
    basePath: '/home/logicspace/workspace/work/Notion TMS/',
    files: {
      overview: 'README.md',
      databases: 'databases.md',
      workflows: 'workflows.md',
      dashboard: 'operations-dashboard.md',
      forms: 'forms.md',
      api: 'api-integration.md',
      sampleData: 'sample-data.md',
      setup: 'setup-guide.md',
      bookingConfirmations: 'booking-confirmations.md',
      confirmationAutomation: 'confirmation-automation.md',
      dashboardViews: 'dashboard-views.md',
      driverAssignment: 'driver-assignment-guide.md',
      driverStatus: 'driver-status-dashboard.md',
      driverPortal: 'driver-portal-summary.md',
      maintenance: 'maintenance.md',
      troubleshooting: 'troubleshooting.md',
      landingPage: 'tms-landing-page.html'
    }
  },

  // Destination paths (where generated code goes)
  destination: {
    basePath: '/home/logicspace/workspace/work/tms-landing-react/src/',
    directories: {
      components: 'components/tms/',
      pages: 'pages/tms/',
      data: 'data/',
      utils: 'utils/',
      hooks: 'hooks/',
      types: 'types/'
    }
  },

  // MCP Tool Configuration
  mcpTools: {
    'desktop-commander': {
      enabled: true,
      priority: 'high',
      operations: ['read_file', 'write_file', 'list_directory', 'search_files'],
      workingDirectory: '/home/logicspace/workspace/work',
      allowedExtensions: ['.md', '.js', '.jsx', '.json', '.ts', '.tsx']
    },
    'context7': {
      enabled: true,
      priority: 'high',
      operations: ['resolve-library-id', 'get-library-docs'],
      libraries: ['react', 'next.js', 'tailwindcss', 'lucide-react', 'react-hook-form', 'yup']
    },
    'github': {
      enabled: true,
      priority: 'medium',
      operations: ['search_code', 'search_repositories'],
      languages: ['javascript', 'typescript'],
      topics: ['transportation', 'tms', 'fleet-management']
    },
    'firecrawl': {
      enabled: true,
      priority: 'medium',
      operations: ['firecrawl_search', 'firecrawl_extract'],
      timeRanges: ['last 30 days', 'last 3 months'],
      sources: ['tech news', 'react ecosystem', 'transportation tech']
    }
  },

  // Migration Rules & Intelligence
  rules: {
    documentation: {
      trigger: 'when parsing TMS markdown files',
      tools: ['desktop-commander.read_file', 'context7.get-library-docs'],
      output: 'structured system architecture'
    },
    generation: {
      trigger: 'when creating React components',
      tools: ['context7.resolve-library-id', 'github.search_code'],
      output: 'working React/Next.js components'
    },
    validation: {
      trigger: 'when verifying generated code',
      tools: ['desktop-commander.execute_command', 'desktop-commander.search_files'],
      output: 'tested and validated components'
    }
  },

  // Code Generation Templates
  templates: {
    component: {
      imports: [
        'import React from \'react\'',
        'import { useState, useEffect } from \'react\'',
        'import { apiClient } from \'../../utils/api\''
      ],
      structure: {
        props: 'TypeScript-ready prop interfaces',
        hooks: 'Custom hooks for data fetching',
        handlers: 'Event handlers and state management',
        render: 'JSX with Tailwind CSS classes'
      }
    },
    page: {
      imports: [
        'import { useRouter } from \'next/router\'',
        'import { useState, useEffect } from \'react\'',
        'import Layout from \'../../components/Layout\''
      ],
      structure: {
        metadata: 'Next.js head and metadata',
        data: 'Server-side or client-side data fetching',
        render: 'Page layout with components'
      }
    },
    api: {
      structure: {
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        validation: 'Request/response validation',
        errorHandling: 'Proper error responses'
      }
    }
  },

  // Quality Assurance Rules
  quality: {
    codeStyle: {
      react: 'Functional components with hooks',
      typescript: 'Type-safe interfaces and props',
      naming: 'Consistent naming conventions',
      structure: 'Atomic design principles'
    },
    testing: {
      unit: 'Component logic testing',
      integration: 'API and data flow testing',
      e2e: 'User workflow validation'
    },
    performance: {
      bundle: 'Code splitting and lazy loading',
      rendering: 'Memoization and optimization',
      accessibility: 'WCAG 2.1 AA compliance'
    }
  },

  // Migration Pipeline Stages
  pipeline: {
    stage1: {
      name: 'Documentation Analysis',
      agent: 'DocumentationParser',
      input: 'markdown files from source/',
      output: 'structured system architecture',
      validation: 'schema compliance check'
    },
    stage2: {
      name: 'Code Generation',
      agent: 'ComponentGenerator',
      input: 'structured architecture',
      output: 'React/Next.js components',
      validation: 'syntax and import checks'
    },
    stage3: {
      name: 'Integration',
      agent: 'IntegrationOrchestrator',
      input: 'generated components',
      output: 'connected application',
      validation: 'routing and data flow'
    },
    stage4: {
      name: 'Quality Assurance',
      agent: 'QualityAssurance',
      input: 'integrated application',
      output: 'production-ready system',
      validation: 'comprehensive testing'
    }
  }
};

// Path resolution utilities
export const resolveSourcePath = (fileKey) => {
  return MIGRATION_CONFIG.source.basePath + MIGRATION_CONFIG.source.files[fileKey];
};

export const resolveDestinationPath = (directory, filename) => {
  return MIGRATION_CONFIG.destination.basePath + MIGRATION_CONFIG.destination.directories[directory] + filename;
};

// MCP Tool priority resolver
export const getToolPriority = (operation, context) => {
  // Return the highest priority tool that can handle the operation
  for (const [toolName, config] of Object.entries(MIGRATION_CONFIG.mcpTools)) {
    if (config.enabled && config.operations.includes(operation)) {
      return { tool: toolName, priority: config.priority, config };
    }
  }
  return null;
};

// Quality validation rules
export const validateGeneration = (type, code) => {
  const rules = MIGRATION_CONFIG.quality.codeStyle;

  switch (type) {
    case 'component':
      return {
        react: code.includes('import React'),
        hooks: code.includes('useState') || code.includes('useEffect'),
        typescript: code.includes('interface') || code.includes(':'),
        tailwind: code.includes('className='),
        valid: true
      };
    case 'page':
      return {
        nextjs: code.includes('export default'),
        router: code.includes('useRouter'),
        layout: code.includes('Layout'),
        valid: true
      };
    default:
      return { valid: false };
  }
};

export default MIGRATION_CONFIG;
