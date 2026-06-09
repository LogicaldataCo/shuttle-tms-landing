/**
 * Intelligent Error Handling and Recovery System
 *
 * Analyzes errors, provides contextual suggestions, and offers recovery options
 * Integrates with MCP servers for documentation and code examples
 */

export class ErrorHandler {
  constructor() {
    this.errorPatterns = {
      // Import/Module errors
      'import': {
        patterns: [
          /Cannot resolve module/i,
          /Module not found/i,
          /Cannot find module/i,
          /import error/i
        ],
        category: 'import',
        suggestions: [
          'Check if the package is installed in package.json',
          'Run npm install to install missing dependencies',
          'Verify the import path is correct (case-sensitive)',
          'Check if the file extension is required (.js, .jsx)',
          'Ensure the module is exported correctly'
        ],
        recoveryActions: [
          { type: 'command', command: 'npm install', description: 'Install missing dependencies' },
          { type: 'search', query: 'React import patterns', source: 'context7' }
        ]
      },

      // Build/Compilation errors
      'build': {
        patterns: [
          /build failed/i,
          /compilation error/i,
          /syntax error/i,
          /parsing error/i,
          /unexpected token/i
        ],
        category: 'build',
        suggestions: [
          'Run npm run lint to check for ESLint errors',
          'Check for syntax errors in JSX/TSX files',
          'Verify React component structure and imports',
          'Check for missing semicolons or brackets',
          'Ensure proper JSX closing tags'
        ],
        recoveryActions: [
          { type: 'command', command: 'npm run lint', description: 'Run ESLint to identify issues' },
          { type: 'command', command: 'npm run build', description: 'Attempt build to see detailed errors' },
          { type: 'search', query: 'React syntax patterns', source: 'context7' }
        ]
      },

      // Runtime errors
      'runtime': {
        patterns: [
          /type error/i,
          /cannot read property/i,
          /undefined is not a function/i,
          /null is not an object/i,
          /unexpected type/i
        ],
        category: 'runtime',
        suggestions: [
          'Add prop validation using PropTypes or TypeScript',
          'Check for null/undefined values before accessing properties',
          'Add error boundaries around components',
          'Implement proper state management',
          'Use optional chaining (?.) for safe property access'
        ],
        recoveryActions: [
          { type: 'search', query: 'React error boundaries', source: 'context7' },
          { type: 'search', query: 'TypeScript prop validation', source: 'github' },
          { type: 'code', snippet: 'Error Boundary Component Template' }
        ]
      },

      // Styling/CSS errors
      'styling': {
        patterns: [
          /tailwind/i,
          /css/i,
          /className/i,
          /styling error/i,
          /style not applied/i
        ],
        category: 'styling',
        suggestions: [
          'Check Tailwind CSS class names for typos',
          'Ensure Tailwind CSS is properly configured',
          'Verify dark mode classes are correctly applied',
          'Check for conflicting CSS rules',
          'Use Tailwind responsive prefixes correctly'
        ],
        recoveryActions: [
          { type: 'search', query: 'Tailwind CSS utilities', source: 'context7' },
          { type: 'command', command: 'npm run dev', description: 'Start dev server to check styling' }
        ]
      },

      // Hook/state errors
      'hooks': {
        patterns: [
          /hooks/i,
          /useState/i,
          /useEffect/i,
          /state update/i,
          /infinite loop/i
        ],
        category: 'hooks',
        suggestions: [
          'Check hook dependency arrays in useEffect',
          'Avoid calling hooks conditionally',
          'Ensure hooks are called at the top level',
          'Check for stale closures in useEffect',
          'Use useCallback for expensive operations'
        ],
        recoveryActions: [
          { type: 'search', query: 'React hooks patterns', source: 'context7' },
          { type: 'search', query: 'useEffect dependency arrays', source: 'github' }
        ]
      },

      // TMS-specific errors
      'tms': {
        patterns: [
          /driver/i,
          /vehicle/i,
          /booking/i,
          /shift/i,
          /dispatch/i,
          /TMS/i
        ],
        category: 'tms',
        suggestions: [
          'Check mock data structure in src/data/mockData.js',
          'Verify component props match data schema',
          'Check for missing required fields in forms',
          'Validate date/time formats for bookings',
          'Ensure proper relationship keys between entities'
        ],
        recoveryActions: [
          { type: 'read', file: 'src/data/mockData.js', description: 'Check TMS data structure' },
          { type: 'search', query: 'TMS data validation', source: 'local' }
        ]
      }
    };
  }

  /**
   * Analyze an error and provide intelligent suggestions
   * @param {Error|string} error - The error object or message
   * @param {Object} context - Additional context about the error
   * @returns {Object} Analysis results with suggestions and recovery options
   */
  analyzeError(error, context = {}) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    const stackTrace = error instanceof Error ? error.stack : null;

    // Find matching error patterns
    const matchedPatterns = this.findMatchingPatterns(errorMessage);

    // Generate suggestions based on patterns
    const suggestions = this.generateSuggestions(matchedPatterns, context);

    // Provide recovery actions
    const recoveryActions = this.generateRecoveryActions(matchedPatterns, context);

    // Analyze context for additional insights
    const contextAnalysis = this.analyzeContext(context, errorMessage);

    return {
      error: errorMessage,
      stackTrace,
      patterns: matchedPatterns,
      suggestions,
      recoveryActions,
      contextAnalysis,
      severity: this.determineSeverity(matchedPatterns),
      category: this.determinePrimaryCategory(matchedPatterns)
    };
  }

  /**
   * Find error patterns that match the error message
   * @param {string} errorMessage
   * @returns {Array} Matching patterns
   */
  findMatchingPatterns(errorMessage) {
    const matches = [];

    for (const [key, patternConfig] of Object.entries(this.errorPatterns)) {
      for (const pattern of patternConfig.patterns) {
        if (pattern.test(errorMessage)) {
          matches.push({
            key,
            category: patternConfig.category,
            confidence: this.calculateConfidence(errorMessage, pattern),
            suggestions: patternConfig.suggestions,
            recoveryActions: patternConfig.recoveryActions
          });
          break; // Only match once per pattern type
        }
      }
    }

    return matches.sort((a, b) => b.confidence - a.confidence);
  }

  /**
   * Generate contextual suggestions based on matched patterns
   * @param {Array} patterns - Matched error patterns
   * @param {Object} context - Error context
   * @returns {Array} Contextual suggestions
   */
  generateSuggestions(patterns, context) {
    const suggestions = new Set();

    // Add pattern-specific suggestions
    for (const pattern of patterns) {
      pattern.suggestions.forEach(suggestion => suggestions.add(suggestion));
    }

    // Add context-specific suggestions
    if (context.file) {
      suggestions.add(`Check the file: ${context.file}`);
    }

    if (context.component) {
      suggestions.add(`Verify the ${context.component} component structure`);
    }

    if (context.operation === 'build') {
      suggestions.add('Try clearing node_modules and reinstalling: rm -rf node_modules && npm install');
    }

    if (context.operation === 'runtime') {
      suggestions.add('Check browser console for additional error details');
      suggestions.add('Verify all required props are passed to components');
    }

    return Array.from(suggestions);
  }

  /**
   * Generate recovery actions based on matched patterns
   * @param {Array} patterns - Matched error patterns
   * @param {Object} context - Error context
   * @returns {Array} Recovery actions
   */
  generateRecoveryActions(patterns, context) {
    const actions = [];

    // Add pattern-specific recovery actions
    for (const pattern of patterns) {
      pattern.recoveryActions.forEach(action => {
        if (!actions.find(a => a.type === action.type && a.command === action.command)) {
          actions.push(action);
        }
      });
    }

    // Add intelligent recovery based on context
    if (context.file?.endsWith('.jsx') || context.file?.endsWith('.js')) {
      actions.push({
        type: 'lint',
        description: 'Run ESLint on the problematic file',
        file: context.file
      });
    }

    if (patterns.some(p => p.category === 'import')) {
      actions.push({
        type: 'search',
        query: 'React import best practices',
        source: 'context7',
        description: 'Find import pattern examples'
      });
    }

    return actions;
  }

  /**
   * Analyze additional context for error insights
   * @param {Object} context - Error context
   * @param {string} errorMessage - The error message
   * @returns {Object} Context analysis
   */
  analyzeContext(context) {
    const analysis = {
      fileType: this.analyzeFileType(context.file),
      componentType: this.analyzeComponentType(context.component),
      operationType: context.operation,
      potentialCauses: [],
      relatedFiles: []
    };

    // Analyze file type implications
    if (analysis.fileType === 'component') {
      analysis.potentialCauses.push('Missing React import', 'Incorrect component syntax', 'Invalid JSX');
    } else if (analysis.fileType === 'hook') {
      analysis.potentialCauses.push('Hook called conditionally', 'Missing dependencies', 'Incorrect hook order');
    }

    // Find related files that might be affected
    if (context.file) {
      analysis.relatedFiles = this.findRelatedFiles(context.file);
    }

    return analysis;
  }

  /**
   * Calculate confidence score for pattern matching
   * @param {string} errorMessage
   * @param {RegExp} pattern
   * @returns {number} Confidence score (0-1)
   */
  calculateConfidence(errorMessage, pattern) {
    // Simple confidence calculation based on pattern specificity
    const match = errorMessage.match(pattern);
    if (!match) return 0;

    // Higher confidence for exact matches vs partial matches
    const matchLength = match[0].length;
    const messageLength = errorMessage.length;

    return Math.min(matchLength / messageLength, 1);
  }

  /**
   * Determine error severity
   * @param {Array} patterns - Matched patterns
   * @returns {string} Severity level
   */
  determineSeverity(patterns) {
    if (patterns.some(p => p.category === 'runtime')) return 'high';
    if (patterns.some(p => p.category === 'build')) return 'high';
    if (patterns.some(p => p.category === 'import')) return 'medium';
    return 'low';
  }

  /**
   * Determine primary error category
   * @param {Array} patterns - Matched patterns
   * @returns {string} Primary category
   */
  determinePrimaryCategory(patterns) {
    const categories = patterns.map(p => p.category);
    
    if (categories.length === 0) {
      return 'unknown';
    }

    // Return most common category if multiple
    const counts = categories.reduce((acc, cat) => {
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    }, {});

    const keys = Object.keys(counts);
    if (keys.length === 0) {
      return 'unknown';
    }

    return keys.reduce((a, b) => counts[a] > counts[b] ? a : b);
  }

  /**
   * Analyze file type from filename
   * @param {string} filename
   * @returns {string} File type
   */
  analyzeFileType(filename) {
    if (!filename) return 'unknown';

    if (filename.includes('hook') || filename.startsWith('use')) return 'hook';
    if (filename.includes('component') || filename.endsWith('.jsx')) return 'component';
    if (filename.includes('util') || filename.includes('helper')) return 'utility';
    if (filename.includes('config')) return 'configuration';

    return 'unknown';
  }

  /**
   * Analyze component type from name
   * @param {string} componentName
   * @returns {string} Component type
   */
  analyzeComponentType(componentName) {
    if (!componentName) return 'unknown';

    if (componentName.toLowerCase().includes('form')) return 'form';
    if (componentName.toLowerCase().includes('table') || componentName.toLowerCase().includes('list')) return 'data-display';
    if (componentName.toLowerCase().includes('modal') || componentName.toLowerCase().includes('dialog')) return 'overlay';
    if (componentName.toLowerCase().includes('card')) return 'card';

    return 'general';
  }

  /**
   * Find files related to the error location
   * @param {string} filePath
   * @returns {Array} Related file paths
   */
  findRelatedFiles(filePath) {
    if (!filePath) return [];

    const related = [];

    // Add common related files based on file location
    if (filePath.includes('components/')) {
      related.push('src/App.jsx', 'src/index.css');
    }

    if (filePath.includes('hooks/')) {
      related.push('src/App.jsx');
    }

    if (filePath.includes('pages/')) {
      related.push('src/App.jsx');
    }

    return related;
  }
}

// Export singleton instance
export const errorHandler = new ErrorHandler();

// Export convenience function
export const handleError = (error, context) => {
  return errorHandler.analyzeError(error, context);
};

export default ErrorHandler;
