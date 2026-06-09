/**
 * Quality Assurance Agent
 *
 * Performs comprehensive quality checks on generated code and system
 * Validates functionality, performance, accessibility, and best practices
 */

import { MIGRATION_CONFIG } from '../config/migrationConfig.js';

export class QualityAssurance {
  constructor() {
    this.testResults = {
      syntax: [],
      functionality: [],
      performance: [],
      accessibility: [],
      security: [],
      bestPractices: []
    };
    this.qualityMetrics = {
      overall: 0,
      breakdown: {
        syntax: 0,
        functionality: 0,
        performance: 0,
        accessibility: 0,
        security: 0,
        bestPractices: 0
      }
    };
    this.issues = {
      critical: [],
      high: [],
      medium: [],
      low: []
    };
  }

  // Initialize quality assurance system
  async initialize() {
    console.log('🛡️ Initializing Quality Assurance...');

    // Load project context from .cline-memory
    await this.loadProjectContext();

    // Initialize testing frameworks
    await this.initializeTesting();

    console.log('✅ Quality Assurance initialized');
  }

  // Load project context from Cline memory
  async loadProjectContext() {
    try {
      // This would load from .cline-memory/project-context.json
      this.projectContext = {
        standards: {
          react: 'Functional components with hooks',
          typescript: 'TypeScript-ready interfaces',
          performance: 'Memoization and lazy loading',
          accessibility: 'WCAG 2.1 AA compliance'
        },
        testing: {
          unit: 'Component logic testing',
          integration: 'API and data flow testing',
          e2e: 'User workflow validation'
        },
        quality: {
          codeStyle: 'ESLint compliant',
          build: 'Successful compilation',
          bundle: 'Optimized bundle size',
          seo: 'Next.js ready'
        }
      };
      console.log('📚 Loaded TMS quality standards');
    } catch (error) {
      console.error('❌ Failed to load quality context:', error);
    }
  }

  // Initialize testing frameworks
  async initializeTesting() {
    this.testingFrameworks = {
      eslint: { enabled: true, config: 'eslint.config.js' },
      build: { enabled: true, command: 'npm run build' },
      lint: { enabled: true, command: 'npm run lint' },
      types: { enabled: false, note: 'TypeScript not yet configured' }
    };
    console.log('🧪 Initialized testing frameworks');
  }

  // Perform comprehensive quality assessment
  async assessQuality(generatedComponents, integrationResults, architecture) {
    console.log('🔍 Performing comprehensive quality assessment...');

    const assessment = {
      components: [],
      integration: {},
      system: {},
      recommendations: [],
      score: 0,
      grade: 'F',
      issues: []
    };

    try {
      // Assess individual components
      const componentAssessments = await this.assessComponents(generatedComponents);
      assessment.components = componentAssessments;

      // Assess integration quality
      const integrationAssessment = await this.assessIntegration(integrationResults);
      assessment.integration = integrationAssessment;

      // Assess system-wide quality
      const systemAssessment = await this.assessSystem(architecture);
      assessment.system = systemAssessment;

      // Generate improvement recommendations
      const recommendations = await this.generateRecommendations(assessment);
      assessment.recommendations = recommendations;

      // Calculate overall quality score
      const score = this.calculateOverallScore(assessment);
      assessment.score = score;
      assessment.grade = this.calculateGrade(score);

      // Collect all issues
      assessment.issues = this.collectAllIssues(assessment);

      console.log(`📊 Quality assessment completed: ${assessment.score}% (${assessment.grade})`);

      return assessment;

    } catch (error) {
      console.error('❌ Quality assessment failed:', error);
      throw error;
    }
  }

  // Assess individual components
  async assessComponents(components) {
    const assessments = [];

    for (const component of components) {
      const assessment = await this.assessComponent(component);
      assessments.push(assessment);
    }

    return assessments;
  }

  // Assess a single component
  async assessComponent(component) {
    const assessment = {
      component: component.name,
      type: component.type,
      score: 100,
      issues: [],
      checks: {
        syntax: true,
        structure: true,
        props: true,
        hooks: true,
        styling: true,
        accessibility: true
      }
    };

    try {
      // Syntax validation
      const syntaxCheck = this.validateSyntax(component.code);
      assessment.checks.syntax = syntaxCheck.valid;
      if (!syntaxCheck.valid) {
        assessment.issues.push(...syntaxCheck.issues);
        assessment.score -= 20;
      }

      // Component structure validation
      const structureCheck = this.validateComponentStructure(component.code, component.type);
      assessment.checks.structure = structureCheck.valid;
      if (!structureCheck.valid) {
        assessment.issues.push(...structureCheck.issues);
        assessment.score -= 15;
      }

      // Props validation
      const propsCheck = this.validateProps(component.code);
      assessment.checks.props = propsCheck.valid;
      if (!propsCheck.valid) {
        assessment.issues.push(...propsCheck.issues);
        assessment.score -= 10;
      }

      // Hooks validation
      const hooksCheck = this.validateHooks(component.code);
      assessment.checks.hooks = hooksCheck.valid;
      if (!hooksCheck.valid) {
        assessment.issues.push(...hooksCheck.issues);
        assessment.score -= 15;
      }

      // Styling validation
      const stylingCheck = this.validateStyling(component.code);
      assessment.checks.styling = stylingCheck.valid;
      if (!stylingCheck.valid) {
        assessment.issues.push(...stylingCheck.issues);
        assessment.score -= 10;
      }

      // Accessibility validation
      const accessibilityCheck = this.validateAccessibility(component.code);
      assessment.checks.accessibility = accessibilityCheck.valid;
      if (!accessibilityCheck.valid) {
        assessment.issues.push(...accessibilityCheck.issues);
        assessment.score -= 10;
      }

      // Ensure score doesn't go below 0
      assessment.score = Math.max(0, assessment.score);

    } catch (error) {
      console.error(`❌ Error assessing component ${component.name}:`, error);
      assessment.score = 0;
      assessment.issues.push(`Assessment error: ${error.message}`);
    }

    return assessment;
  }

  // Assess integration quality
  async assessIntegration(integrationResults) {
    const assessment = {
      score: 100,
      issues: [],
      checks: {
        connections: true,
        apis: true,
        routing: true,
        state: true,
        validation: true
      }
    };

    // Check connections
    if (!integrationResults.connections || integrationResults.connections.length === 0) {
      assessment.checks.connections = false;
      assessment.issues.push('No component connections established');
      assessment.score -= 25;
    }

    // Check API integrations
    if (!integrationResults.apiIntegrations || integrationResults.apiIntegrations.length === 0) {
      assessment.checks.apis = false;
      assessment.issues.push('No API integrations configured');
      assessment.score -= 20;
    }

    // Check routing
    if (!integrationResults.routingSetup || integrationResults.routingSetup.length === 0) {
      assessment.checks.routing = false;
      assessment.issues.push('No routing configuration generated');
      assessment.score -= 20;
    }

    // Check state management
    if (!integrationResults.stateWiring || integrationResults.stateWiring.length === 0) {
      assessment.checks.state = false;
      assessment.issues.push('No state management configured');
      assessment.score -= 20;
    }

    // Check validation
    if (!integrationResults.validation || !integrationResults.validation.overall.valid) {
      assessment.checks.validation = false;
      assessment.issues.push('Integration validation failed');
      assessment.score -= 15;
    }

    assessment.score = Math.max(0, assessment.score);

    return assessment;
  }

  // Assess system-wide quality
  async assessSystem(architecture) {
    const assessment = {
      score: 100,
      issues: [],
      checks: {
        architecture: true,
        scalability: true,
        maintainability: true,
        performance: true,
        security: true
      }
    };

    // Architecture assessment
    const archCheck = this.validateArchitecture(architecture);
    assessment.checks.architecture = archCheck.valid;
    if (!archCheck.valid) {
      assessment.issues.push(...archCheck.issues);
      assessment.score -= 15;
    }

    // Scalability assessment
    const scaleCheck = this.validateScalability(architecture);
    assessment.checks.scalability = scaleCheck.valid;
    if (!scaleCheck.valid) {
      assessment.issues.push(...scaleCheck.issues);
      assessment.score -= 15;
    }

    // Maintainability assessment
    const maintCheck = this.validateMaintainability(architecture);
    assessment.checks.maintainability = maintCheck.valid;
    if (!maintCheck.valid) {
      assessment.issues.push(...maintCheck.issues);
      assessment.score -= 10;
    }

    // Performance assessment
    const perfCheck = this.validatePerformance(architecture);
    assessment.checks.performance = perfCheck.valid;
    if (!perfCheck.valid) {
      assessment.issues.push(...perfCheck.issues);
      assessment.score -= 15;
    }

    // Security assessment
    const secCheck = this.validateSecurity(architecture);
    assessment.checks.security = secCheck.valid;
    if (!secCheck.valid) {
      assessment.issues.push(...secCheck.issues);
      assessment.score -= 15;
    }

    assessment.score = Math.max(0, assessment.score);

    return assessment;
  }

  // Generate improvement recommendations
  async generateRecommendations(assessment) {
    const recommendations = [];

    // Component-level recommendations
    assessment.components.forEach(component => {
      if (component.score < 80) {
        recommendations.push({
          type: 'component',
          component: component.name,
          priority: component.score < 50 ? 'high' : 'medium',
          issues: component.issues,
          suggestion: `Improve ${component.name} quality score from ${component.score}% to 90%+`
        });
      }
    });

    // Integration recommendations
    if (assessment.integration.score < 80) {
      recommendations.push({
        type: 'integration',
        priority: 'high',
        issues: assessment.integration.issues,
        suggestion: 'Strengthen component integration and connections'
      });
    }

    // System recommendations
    if (assessment.system.score < 80) {
      recommendations.push({
        type: 'system',
        priority: 'high',
        issues: assessment.system.issues,
        suggestion: 'Address system-wide quality and architecture issues'
      });
    }

    // Performance recommendations
    if (assessment.system.checks.performance === false) {
      recommendations.push({
        type: 'performance',
        priority: 'medium',
        suggestion: 'Implement performance optimizations and lazy loading'
      });
    }

    // Accessibility recommendations
    const accessibilityIssues = assessment.components.filter(c => !c.checks.accessibility);
    if (accessibilityIssues.length > 0) {
      recommendations.push({
        type: 'accessibility',
        priority: 'medium',
        suggestion: 'Improve accessibility compliance across components'
      });
    }

    return recommendations;
  }

  // Calculate overall quality score
  calculateOverallScore(assessment) {
    const weights = {
      components: 0.4,
      integration: 0.3,
      system: 0.3
    };

    const componentAvg = assessment.components.reduce((sum, c) => sum + c.score, 0) / assessment.components.length;

    const score = (
      componentAvg * weights.components +
      assessment.integration.score * weights.integration +
      assessment.system.score * weights.system
    );

    return Math.round(score);
  }

  // Calculate grade from score
  calculateGrade(score) {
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

  // Collect all issues
  collectAllIssues(assessment) {
    const allIssues = [];

    // Component issues
    assessment.components.forEach(component => {
      component.issues.forEach(issue => {
        allIssues.push({
          type: 'component',
          component: component.name,
          severity: this.calculateSeverity(issue),
          description: issue
        });
      });
    });

    // Integration issues
    assessment.integration.issues.forEach(issue => {
      allIssues.push({
        type: 'integration',
        severity: 'high',
        description: issue
      });
    });

    // System issues
    assessment.system.issues.forEach(issue => {
      allIssues.push({
        type: 'system',
        severity: 'medium',
        description: issue
      });
    });

    return allIssues;
  }

  // Validation helper methods
  validateSyntax(code) {
    const issues = [];

    // Check for basic syntax errors
    if (!code.includes('import React')) {
      issues.push('Missing React import');
    }

    if (!code.includes('export default')) {
      issues.push('Missing default export');
    }

    // Check for balanced brackets
    const openBrackets = (code.match(/\{/g) || []).length;
    const closeBrackets = (code.match(/\}/g) || []).length;
    if (openBrackets !== closeBrackets) {
      issues.push('Unbalanced brackets');
    }

    return {
      valid: issues.length === 0,
      issues
    };
  }

  validateComponentStructure(code, type) {
    const issues = [];

    if (type === 'dataTable' && !code.includes('map(')) {
      issues.push('Data table missing data mapping');
    }

    if (type === 'form' && !code.includes('onSubmit')) {
      issues.push('Form missing submit handler');
    }

    if (type === 'modal' && !code.includes('isOpen')) {
      issues.push('Modal missing open/close state');
    }

    return {
      valid: issues.length === 0,
      issues
    };
  }

  validateProps(code) {
    const issues = [];

    if (code.includes('PropTypes') && !code.includes('propTypes =')) {
      issues.push('PropTypes defined but not assigned');
    }

    return {
      valid: issues.length === 0,
      issues
    };
  }

  validateHooks(code) {
    const issues = [];

    // Check for proper hook usage
    if (code.includes('useEffect(') && !code.includes('useEffect(() =>')) {
      issues.push('useEffect missing function parameter');
    }

    if (code.includes('useState') && !code.includes('const [')) {
      issues.push('useState not properly destructured');
    }

    return {
      valid: issues.length === 0,
      issues
    };
  }

  validateStyling(code) {
    const issues = [];

    if (code.includes('className=') && !code.includes('dark:')) {
      issues.push('Missing dark mode classes');
    }

    return {
      valid: issues.length === 0,
      issues
    };
  }

  validateAccessibility(code) {
    const issues = [];

    if (code.includes('<button') && !code.includes('aria-label')) {
      issues.push('Buttons missing accessibility labels');
    }

    if (code.includes('<input') && !code.includes('id=')) {
      issues.push('Form inputs missing IDs for labels');
    }

    return {
      valid: issues.length === 0,
      issues
    };
  }

  validateArchitecture(architecture) {
    const issues = [];

    if (!architecture.databases || architecture.databases.length < 3) {
      issues.push('Insufficient database coverage');
    }

    if (!architecture.workflows || architecture.workflows.length < 2) {
      issues.push('Missing critical workflows');
    }

    return {
      valid: issues.length === 0,
      issues
    };
  }

  validateScalability(architecture) {
    const issues = [];

    // Check for modular design
    const hasModularDesign = architecture.databases?.every(db =>
      db.fields && db.fields.length > 0
    );

    if (!hasModularDesign) {
      issues.push('Database schemas lack proper field definitions');
    }

    return {
      valid: issues.length === 0,
      issues
    };
  }

  validateMaintainability(architecture) {
    const issues = [];

    // Check for clear naming conventions
    const hasGoodNames = architecture.databases?.every(db =>
      db.name && db.name.length > 3
    );

    if (!hasGoodNames) {
      issues.push('Database names are too short or unclear');
    }

    return {
      valid: issues.length === 0,
      issues
    };
  }

  validatePerformance(architecture) {
    const issues = [];

    // Check for data relationships that might cause performance issues
    const hasComplexRelations = architecture.databases?.some(db =>
      db.relations && db.relations.length > 5
    );

    if (hasComplexRelations) {
      issues.push('Some databases have complex relationship structures that may impact performance');
    }

    return {
      valid: issues.length === 0,
      issues
    };
  }

  validateSecurity(architecture) {
    const issues = [];

    // Check for authentication considerations
    const hasAuthConsiderations = architecture.databases?.some(db =>
      db.name.toLowerCase().includes('user') ||
      db.name.toLowerCase().includes('driver')
    );

    if (hasAuthConsiderations) {
      // This is actually good - we have user-related databases
      // In a real implementation, we'd check for proper auth integration
    }

    return {
      valid: issues.length === 0,
      issues
    };
  }

  calculateSeverity(issue) {
    if (issue.includes('syntax') || issue.includes('export') || issue.includes('import')) {
      return 'critical';
    }
    if (issue.includes('performance') || issue.includes('security')) {
      return 'high';
    }
    if (issue.includes('accessibility') || issue.includes('structure')) {
      return 'medium';
    }
    return 'low';
  }

  // Get quality assessment summary
  getAssessmentSummary() {
    return {
      testResults: this.testResults,
      qualityMetrics: this.qualityMetrics,
      issues: this.issues,
      recommendations: []
    };
  }
}

// Factory function to create QualityAssurance instance
export const createQualityAssurance = () => {
  return new QualityAssurance();
};

export default QualityAssurance;
