/**
 * Validation Engine for TMS Migration
 *
 * Comprehensive validation system that checks generated code quality,
 * integration completeness, and system consistency
 */

import { MIGRATION_CONFIG } from '../config/migrationConfig.js';

export class ValidationEngine {
  constructor() {
    this.validationRules = {
      syntax: [],
      structure: [],
      functionality: [],
      integration: [],
      performance: [],
      accessibility: [],
      security: []
    };
    this.validationResults = {
      passed: 0,
      failed: 0,
      warnings: 0,
      errors: 0,
      byCategory: {}
    };
  }

  /**
   * Comprehensive validation of migration results
   */
  async validateMigration(migrationResults) {
    console.log('🔍 Starting comprehensive migration validation...');

    const validationReport = {
      overall: { score: 0, grade: 'F', status: 'failed' },
      components: [],
      integration: {},
      system: {},
      recommendations: [],
      issues: [],
      statistics: {}
    };

    try {
      // Validate components
      validationReport.components = await this.validateComponents(migrationResults.components);

      // Validate integration
      validationReport.integration = await this.validateIntegration(migrationResults.integration);

      // Validate system
      validationReport.system = await this.validateSystem(migrationResults);

      // Generate recommendations
      validationReport.recommendations = this.generateValidationRecommendations(validationReport);

      // Calculate overall score
      const overallScore = this.calculateOverallValidationScore(validationReport);
      validationReport.overall.score = overallScore;
      validationReport.overall.grade = this.scoreToGrade(overallScore);
      validationReport.overall.status = overallScore >= 70 ? 'passed' : 'failed';

      // Collect all issues
      validationReport.issues = this.collectValidationIssues(validationReport);

      validationReport.statistics = this.getValidationStatistics();

      console.log(`📊 Validation completed: ${overallScore}% (${validationReport.overall.grade})`);

      return validationReport;

    } catch (error) {
      console.error('❌ Validation failed:', error);
      throw error;
    }
  }

  /**
   * Validate individual components
   */
  async validateComponents(components) {
    const componentValidations = [];

    for (const component of components) {
      const validation = await this.validateComponent(component);
      componentValidations.push(validation);
    }

    return componentValidations;
  }

  /**
   * Validate a single component
   */
  async validateComponent(component) {
    const validation = {
      component: component.name,
      type: component.type,
      score: 100,
      issues: [],
      checks: {
        syntax: true,
        imports: true,
        structure: true,
        props: true,
        hooks: true,
        jsx: true,
        accessibility: true,
        performance: true
      }
    };

    try {
      // Syntax validation
      validation.checks.syntax = this.validateSyntax(component.code);
      if (!validation.checks.syntax) {
        validation.issues.push('Syntax errors detected');
        validation.score -= 25;
      }

      // Import validation
      validation.checks.imports = this.validateImports(component.code);
      if (!validation.checks.imports) {
        validation.issues.push('Import statements are invalid or incomplete');
        validation.score -= 15;
      }

      // Component structure validation
      validation.checks.structure = this.validateComponentStructure(component.code, component.type);
      if (!validation.checks.structure) {
        validation.issues.push('Component structure does not follow React best practices');
        validation.score -= 20;
      }

      // Props validation
      if (component.type !== 'hook' && component.type !== 'api') {
        validation.checks.props = this.validateProps(component.code);
        if (!validation.checks.props) {
          validation.issues.push('Props are not properly validated or typed');
          validation.score -= 10;
        }
      }

      // Hooks validation
      if (component.type === 'hook' || component.code.includes('useState') || component.code.includes('useEffect')) {
        validation.checks.hooks = this.validateHooks(component.code);
        if (!validation.checks.hooks) {
          validation.issues.push('Hooks are not used correctly');
          validation.score -= 15;
        }
      }

      // JSX validation
      if (component.code.includes('return') && component.code.includes('<')) {
        validation.checks.jsx = this.validateJSX(component.code);
        if (!validation.checks.jsx) {
          validation.issues.push('JSX structure has issues');
          validation.score -= 10;
        }
      }

      // Accessibility validation
      validation.checks.accessibility = this.validateAccessibility(component.code);
      if (!validation.checks.accessibility) {
        validation.issues.push('Accessibility issues detected');
        validation.score -= 5;
      }

      // Performance validation
      validation.checks.performance = this.validatePerformance(component.code);
      if (!validation.checks.performance) {
        validation.issues.push('Performance issues detected');
        validation.score -= 10;
      }

      validation.score = Math.max(0, validation.score);

    } catch (error) {
      console.error(`Error validating component ${component.name}:`, error);
      validation.score = 0;
      validation.issues.push(`Validation error: ${error.message}`);
    }

    return validation;
  }

  /**
   * Validate integration results
   */
  async validateIntegration(integrationResults) {
    const validation = {
      score: 100,
      issues: [],
      checks: {
        connections: true,
        routing: true,
        stateManagement: true,
        apiIntegration: true,
        errorHandling: true
      }
    };

    // Validate component connections
    if (!integrationResults.connections || integrationResults.connections.length === 0) {
      validation.checks.connections = false;
      validation.issues.push('No component connections established');
      validation.score -= 25;
    }

    // Validate routing
    if (!integrationResults.routingSetup || integrationResults.routingSetup.length === 0) {
      validation.checks.routing = false;
      validation.issues.push('Routing configuration is missing or incomplete');
      validation.score -= 20;
    }

    // Validate state management
    if (!integrationResults.stateWiring || integrationResults.stateWiring.length === 0) {
      validation.checks.stateManagement = false;
      validation.issues.push('State management is not properly configured');
      validation.score -= 20;
    }

    // Validate API integration
    if (!integrationResults.apiIntegrations || integrationResults.apiIntegrations.length === 0) {
      validation.checks.apiIntegration = false;
      validation.issues.push('API integrations are missing');
      validation.score -= 15;
    }

    // Validate error handling
    const hasErrorBoundaries = integrationResults.connections?.some(conn =>
      conn.implementation && conn.implementation.includes('ErrorBoundary')
    );
    validation.checks.errorHandling = hasErrorBoundaries;
    if (!hasErrorBoundaries) {
      validation.issues.push('Error boundaries not implemented');
      validation.score -= 10;
    }

    validation.score = Math.max(0, validation.score);

    return validation;
  }

  /**
   * Validate system-wide aspects
   */
  async validateSystem(migrationResults) {
    const validation = {
      score: 100,
      issues: [],
      checks: {
        architecture: true,
        scalability: true,
        security: true,
        testing: true,
        documentation: true
      }
    };

    // Architecture validation
    validation.checks.architecture = this.validateArchitecture(migrationResults);
    if (!validation.checks.architecture) {
      validation.issues.push('System architecture has issues');
      validation.score -= 15;
    }

    // Scalability validation
    validation.checks.scalability = this.validateScalability(migrationResults);
    if (!validation.checks.scalability) {
      validation.issues.push('System may not scale properly');
      validation.score -= 10;
    }

    // Security validation
    validation.checks.security = this.validateSecurity(migrationResults);
    if (!validation.checks.security) {
      validation.issues.push('Security vulnerabilities detected');
      validation.score -= 20;
    }

    // Testing readiness
    validation.checks.testing = this.validateTestingReadiness(migrationResults);
    if (!validation.checks.testing) {
      validation.issues.push('Testing infrastructure is incomplete');
      validation.score -= 10;
    }

    // Documentation validation
    validation.checks.documentation = this.validateDocumentation(migrationResults);
    if (!validation.checks.documentation) {
      validation.issues.push('Documentation is incomplete');
      validation.score -= 5;
    }

    validation.score = Math.max(0, validation.score);

    return validation;
  }

  // Component validation methods
  validateSyntax(code) {
    try {
      // Basic syntax checks
      const hasBalancedBrackets = this.checkBalancedBrackets(code);
      const hasValidImports = this.checkImportSyntax(code);
      const hasValidJSX = this.checkJSXSyntax(code);

      return hasBalancedBrackets && hasValidImports && hasValidJSX;
    } catch (error) {
      return false;
    }
  }

  validateImports(code) {
    // Check for proper import statements
    const importRegex = /^import\s+.*from\s+['"'][^'"']+['"'];?$/gm;
    const imports = code.match(importRegex) || [];

    // Check for relative imports that might be problematic
    const hasInvalidImports = imports.some(imp =>
      imp.includes('../') && !imp.includes('../src/')
    );

    return !hasInvalidImports;
  }

  validateComponentStructure(code, type) {
    switch (type) {
      case 'dataTable':
        return code.includes('useState') && code.includes('map(') && code.includes('onEdit');
      case 'form':
        return code.includes('useForm') && code.includes('handleSubmit') && code.includes('register');
      case 'modal':
        return code.includes('isOpen') && code.includes('onClose');
      case 'hook':
        return code.includes('use') && code.includes('return') && !code.includes('function');
      case 'api':
        return code.includes('fetch') || code.includes('axios');
      default:
        return code.includes('export default') || code.includes('export');
    }
  }

  validateProps(code) {
    if (code.includes('PropTypes')) {
      return code.includes('propTypes =') || code.includes('propTypes:');
    }
    // If not using PropTypes, check for TypeScript interfaces
    return !code.includes('function') || code.includes('interface') || code.includes(':');
  }

  validateHooks(code) {
    // Check for proper hook usage
    if (code.includes('useEffect(')) {
      const hasDependencyArray = code.includes('}, [') || code.includes('useEffect(() =>');
      if (!hasDependencyArray) return false;
    }

    if (code.includes('useState')) {
      const hasProperDestructuring = code.includes('const [') && code.includes('set');
      if (!hasProperDestructuring) return false;
    }

    return true;
  }

  validateJSX(code) {
    // Basic JSX validation
    const hasBalancedTags = this.checkBalancedTags(code);
    const hasProperAttributes = !code.includes('class=') || code.includes('className=');
    const hasProperFragments = !code.includes('<>') || code.includes('</>');

    return hasBalancedTags && hasProperAttributes && hasProperFragments;
  }

  validateAccessibility(code) {
    // Basic accessibility checks
    const hasAltText = !code.includes('<img') || code.includes('alt=');
    const hasLabels = !code.includes('<input') || code.includes('<label') || code.includes('aria-label');
    const hasSemanticHTML = code.includes('<button') || code.includes('<a ') || code.includes('<nav');

    return hasAltText && hasLabels && hasSemanticHTML;
  }

  validatePerformance(code) {
    // Performance checks
    const hasUnnecessaryRenders = code.includes('new Date()') && code.includes('render');
    const hasLargeObjects = code.includes('useMemo') || !code.includes('{}');
    const hasOptimizations = code.includes('React.memo') || code.includes('useMemo') || code.includes('useCallback');

    return !hasUnnecessaryRenders && hasLargeObjects && hasOptimizations;
  }

  // System validation methods
  validateArchitecture(migrationResults) {
    const components = migrationResults.components || [];
    const hasMultipleComponents = components.length > 3;
    const hasDifferentTypes = new Set(components.map(c => c.type)).size > 1;
    const hasProperStructure = components.every(c => c.path && c.name);

    return hasMultipleComponents && hasDifferentTypes && hasProperStructure;
  }

  validateScalability(migrationResults) {
    const components = migrationResults.components || [];
    const hasLazyLoading = components.some(c => c.code && c.code.includes('lazy('));
    const hasCodeSplitting = components.some(c => c.code && c.code.includes('import('));
    const hasOptimizedImages = components.some(c => c.code && c.code.includes('Image'));

    return hasLazyLoading || hasCodeSplitting || hasOptimizedImages;
  }

  validateSecurity(migrationResults) {
    const components = migrationResults.components || [];
    const apis = migrationResults.apis || [];

    // Check for basic security practices
    const hasInputValidation = components.some(c =>
      c.code && (c.code.includes('yup') || c.code.includes('validate'))
    );
    const hasSanitization = apis.some(a =>
      a.code && a.code.includes('sanitize') || a.code.includes('validate')
    );
    const noDirectDOM = !components.some(c =>
      c.code && c.code.includes('document.') && !c.code.includes('document.title')
    );

    return hasInputValidation && hasSanitization && noDirectDOM;
  }

  validateTestingReadiness(migrationResults) {
    const components = migrationResults.components || [];
    const hasTestableComponents = components.every(c =>
      c.code && (c.code.includes('export default') || c.code.includes('export '))
    );
    const hasPropTypes = components.some(c =>
      c.code && c.code.includes('PropTypes')
    );

    return hasTestableComponents && hasPropTypes;
  }

  validateDocumentation(migrationResults) {
    const components = migrationResults.components || [];
    const hasJSDoc = components.some(c =>
      c.code && c.code.includes('/**') && c.code.includes('*/')
    );
    const hasPropDocs = components.some(c =>
      c.code && c.code.includes('propTypes') && c.code.includes('//')
    );

    return hasJSDoc || hasPropDocs;
  }

  // Utility methods
  checkBalancedBrackets(code) {
    const stack = [];
    const pairs = { '(': ')', '[': ']', '{': '}' };

    for (const char of code) {
      if (pairs[char]) {
        stack.push(char);
      } else if (Object.values(pairs).includes(char)) {
        const last = stack.pop();
        if (pairs[last] !== char) return false;
      }
    }

    return stack.length === 0;
  }

  checkImportSyntax(code) {
    const importLines = code.split('\n').filter(line => line.trim().startsWith('import'));
    return importLines.every(line => {
      const hasFrom = line.includes('from');
      const hasQuotes = line.includes('"') || line.includes("'");
      return hasFrom && hasQuotes;
    });
  }

  checkJSXSyntax(code) {
    // Very basic JSX check
    const hasJSX = code.includes('<') && code.includes('>');
    const hasProperClosing = !code.includes('<br>') || code.includes('<br/>');
    return hasJSX && hasProperClosing;
  }

  checkBalancedTags(code) {
    // Very basic tag balancing (not comprehensive)
    const openTags = (code.match(/<[^\/][^>]*>/g) || []).length;
    const closeTags = (code.match(/<\/[^>]+>/g) || []).length;
    const selfClosingTags = (code.match(/<[^>]+\/>/g) || []).length;

    return openTags === closeTags + selfClosingTags;
  }

  // Report generation methods
  generateValidationRecommendations(validationReport) {
    const recommendations = [];

    // Component recommendations
    validationReport.components.forEach(component => {
      if (component.score < 80) {
        recommendations.push({
          type: 'component',
          priority: component.score < 50 ? 'high' : 'medium',
          component: component.name,
          issues: component.issues,
          suggestion: `Fix ${component.issues.length} issues in ${component.name} to improve quality score`
        });
      }
    });

    // Integration recommendations
    if (validationReport.integration.score < 80) {
      recommendations.push({
        type: 'integration',
        priority: 'high',
        issues: validationReport.integration.issues,
        suggestion: 'Address integration issues to ensure system works correctly'
      });
    }

    // System recommendations
    if (validationReport.system.score < 80) {
      recommendations.push({
        type: 'system',
        priority: 'high',
        issues: validationReport.system.issues,
        suggestion: 'Fix system-level issues for better scalability and security'
      });
    }

    return recommendations;
  }

  calculateOverallValidationScore(validationReport) {
    const weights = {
      components: 0.5,
      integration: 0.3,
      system: 0.2
    };

    const componentAvg = validationReport.components.reduce((sum, c) => sum + c.score, 0) / validationReport.components.length;

    return Math.round(
      componentAvg * weights.components +
      validationReport.integration.score * weights.integration +
      validationReport.system.score * weights.system
    );
  }

  scoreToGrade(score) {
    if (score >= 95) return 'A+';
    if (score >= 90) return 'A';
    if (score >= 85) return 'B+';
    if (score >= 80) return 'B';
    if (score >= 75) return 'C+';
    if (score >= 70) return 'C';
    if (score >= 65) return 'D+';
    if (score >= 60) return 'D';
    return 'F';
  }

  collectValidationIssues(validationReport) {
    const issues = [];

    // Component issues
    validationReport.components.forEach(component => {
      component.issues.forEach(issue => {
        issues.push({
          type: 'component',
          component: component.name,
          severity: 'medium',
          description: issue
        });
      });
    });

    // Integration issues
    validationReport.integration.issues.forEach(issue => {
      issues.push({
        type: 'integration',
        severity: 'high',
        description: issue
      });
    });

    // System issues
    validationReport.system.issues.forEach(issue => {
      issues.push({
        type: 'system',
        severity: 'high',
        description: issue
      });
    });

    return issues;
  }

  getValidationStatistics() {
    return {
      ...this.validationResults,
      totalValidated: this.validationResults.passed + this.validationResults.failed,
      successRate: this.validationResults.totalValidated > 0 ?
        (this.validationResults.passed / this.validationResults.totalValidated * 100) : 0
    };
  }
}

// Factory function to create ValidationEngine instance
export const createValidationEngine = () => {
  return new ValidationEngine();
};

export default ValidationEngine;
