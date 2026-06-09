// TMS Migration Agent Orchestrator
// Main entry point for the documentation-to-code migration pipeline

import { createDocumentationParser } from './agents/DocumentationParser.js';
import { createComponentGenerator } from './agents/ComponentGenerator.js';
import { createIntegrationOrchestrator } from './agents/IntegrationOrchestrator.js';
import { createQualityAssurance } from './agents/QualityAssurance.js';
import { createFileProcessor } from './utils/fileProcessor.js';
import { createCodeGenerator } from './utils/codeGenerator.js';
import { createValidationEngine } from './utils/validationEngine.js';
import { MIGRATION_CONFIG } from './config/migrationConfig.js';

class MigrationOrchestrator {
  constructor() {
    this.agents = {};
    this.results = {};
    this.status = 'idle'; // idle, running, completed, error
    this.progress = {
      currentStage: 0,
      totalStages: 4,
      stageName: '',
      stageProgress: 0
    };
  }

  // Initialize all migration agents
  async initializeAgents() {
    console.log('🚀 Initializing TMS Migration Agents...');

    // Initialize all agents
    this.agents.documentationParser = createDocumentationParser();
    this.agents.componentGenerator = createComponentGenerator();
    this.agents.integrationOrchestrator = createIntegrationOrchestrator();
    this.agents.qualityAssurance = createQualityAssurance();

    // Initialize utilities
    this.agents.fileProcessor = createFileProcessor();
    this.agents.codeGenerator = createCodeGenerator();
    this.agents.validationEngine = createValidationEngine();

    // Initialize all agents
    await Promise.all([
      this.agents.documentationParser.initialize(),
      this.agents.componentGenerator.initialize(),
      this.agents.integrationOrchestrator.initialize(),
      this.agents.qualityAssurance.initialize()
    ]);

    console.log('✅ All migration agents initialized');
  }

  // Main migration execution method
  async executeMigration() {
    try {
      this.status = 'running';
      console.log('🎯 Starting Complete TMS Documentation-to-Code Migration');

      // Stage 1: Documentation Analysis
      await this.executeStage('documentation-analysis', async () => {
        console.log('📚 Stage 1: Documentation Analysis');

        const result = await this.agents.documentationParser.parseAllDocumentation();
        this.results.documentationAnalysis = result;

        console.log(`📊 Parsed ${Object.keys(result.parsedData).length} files`);
        console.log(`🏗️ Extracted ${result.systemArchitecture.databases?.length || 0} databases`);
        console.log(`⚡ Identified ${result.systemArchitecture.workflows?.length || 0} workflows`);
        console.log(`🔗 Found ${result.systemArchitecture.integrations?.length || 0} integrations`);
      });

      // Stage 2: Code Generation
      await this.executeStage('code-generation', async () => {
        console.log('🏗️ Stage 2: Code Generation');

        const architecture = this.results.documentationAnalysis.systemArchitecture;
        const codeGenResults = await this.agents.codeGenerator.generateFromArchitecture(architecture);

        this.results.codeGeneration = codeGenResults;

        console.log(`🎨 Generated ${codeGenResults.components.length} components`);
        console.log(`🪝 Created ${codeGenResults.hooks.length} custom hooks`);
        console.log(`🔌 Built ${codeGenResults.apis.length} API clients`);
        console.log(`🛠️ Added ${codeGenResults.utils.length} utility functions`);
      });

      // Stage 3: System Integration
      await this.executeStage('system-integration', async () => {
        console.log('🔗 Stage 3: System Integration');

        const integrationResults = await this.agents.integrationOrchestrator.orchestrateIntegration(
          this.results.codeGeneration.components,
          this.results.documentationAnalysis.systemArchitecture
        );

        this.results.integration = integrationResults;

        console.log(`🔗 Established ${integrationResults.connections.length} component connections`);
        console.log(`🛤️ Configured ${integrationResults.routingSetup.length} routing rules`);
        console.log(`⚡ Wired ${integrationResults.stateWiring.length} state management systems`);
      });

      // Stage 4: Quality Assurance & Validation
      await this.executeStage('quality-assurance', async () => {
        console.log('✅ Stage 4: Quality Assurance & Validation');

        const migrationResults = {
          components: this.results.codeGeneration.components,
          hooks: this.results.codeGeneration.hooks,
          apis: this.results.codeGeneration.apis,
          utils: this.results.codeGeneration.utils,
          integration: this.results.integration
        };

        const qualityReport = await this.agents.qualityAssurance.assessQuality(
          migrationResults.components,
          migrationResults.integration,
          this.results.documentationAnalysis.systemArchitecture
        );

        this.results.qualityAssurance = qualityReport;

        console.log(`📊 Quality Score: ${qualityReport.score}% (${qualityReport.grade})`);
        console.log(`🔍 Validated ${qualityReport.components.length} components`);
        console.log(`⚠️ Found ${qualityReport.issues.length} issues to address`);
      });

      // Stage 5: Final Validation & Deployment Preparation
      await this.executeStage('final-validation', async () => {
        console.log('🎯 Stage 5: Final Validation & Deployment');

        const finalValidation = await this.agents.validationEngine.validateMigration({
          components: this.results.codeGeneration.components,
          hooks: this.results.codeGeneration.hooks,
          apis: this.results.codeGeneration.apis,
          utils: this.results.codeGeneration.utils,
          integration: this.results.integration,
          quality: this.results.qualityAssurance
        });

        this.results.finalValidation = finalValidation;

        // Generate deployment package
        this.results.deployment = this.prepareDeploymentPackage();

        console.log(`🏆 Final Score: ${finalValidation.overall.score}% (${finalValidation.overall.grade})`);
        console.log(`📦 Deployment package ready for ${finalValidation.overall.status === 'passed' ? 'production' : 'review'}`);
      });

      this.status = 'completed';
      console.log('🎉 Complete TMS Migration completed successfully!');
      console.log('📋 Summary:');
      console.log(`   • Files Processed: ${Object.keys(this.results.documentationAnalysis.parsedData).length}`);
      console.log(`   • Components Generated: ${this.results.codeGeneration.components.length}`);
      console.log(`   • Quality Score: ${this.results.qualityAssurance.score}%`);
      console.log(`   • Ready for Deployment: ${this.results.finalValidation.overall.status === 'passed' ? 'Yes' : 'Review Required'}`);

      return {
        success: true,
        results: this.results,
        statistics: this.getMigrationStatistics(),
        deploymentReady: this.results.finalValidation.overall.status === 'passed'
      };

    } catch (error) {
      this.status = 'error';
      console.error('❌ Migration failed:', error);

      return {
        success: false,
        error: error.message,
        results: this.results,
        statistics: this.getMigrationStatistics(),
        deploymentReady: false
      };
    }
  }

  // Prepare deployment package
  prepareDeploymentPackage() {
    return {
      components: this.results.codeGeneration.components.map(c => ({
        name: c.name,
        path: c.path,
        type: c.type
      })),
      hooks: this.results.codeGeneration.hooks.map(h => ({
        name: h.name,
        path: h.path
      })),
      apis: this.results.codeGeneration.apis.map(a => ({
        name: a.name,
        path: a.path
      })),
      routing: this.results.integration.routingSetup,
      qualityReport: {
        score: this.results.qualityAssurance.score,
        grade: this.results.qualityAssurance.grade
      },
      validationReport: this.results.finalValidation.overall,
      generatedAt: new Date().toISOString(),
      readyForDeployment: this.results.finalValidation.overall.status === 'passed'
    };
  }

  // Execute a migration stage with progress tracking
  async executeStage(stageName, stageFunction) {
    this.progress.currentStage++;
    this.progress.stageName = stageName;
    this.progress.stageProgress = 0;

    console.log(`\n🔄 Executing stage: ${stageName}`);

    try {
      await stageFunction();
      console.log(`✅ Stage ${stageName} completed`);
    } catch (error) {
      console.error(`❌ Stage ${stageName} failed:`, error);
      throw error;
    }
  }

  // Get comprehensive migration statistics
  getMigrationStatistics() {
    const stats = {
      status: this.status,
      progress: this.progress,
      filesProcessed: 0,
      componentsGenerated: 0,
      databasesCreated: 0,
      workflowsImplemented: 0,
      errors: [],
      warnings: []
    };

    // Extract statistics from results
    if (this.results.documentationAnalysis) {
      const { parsedData, systemArchitecture } = this.results.documentationAnalysis;
      stats.filesProcessed = Object.keys(parsedData).length;
      stats.databasesCreated = systemArchitecture.databases?.length || 0;
      stats.workflowsImplemented = systemArchitecture.workflows?.length || 0;
    }

    return stats;
  }

  // Get current migration status
  getStatus() {
    return {
      status: this.status,
      progress: this.progress,
      results: this.results,
      statistics: this.getMigrationStatistics()
    };
  }

  // Reset migration state for re-run
  reset() {
    this.results = {};
    this.status = 'idle';
    this.progress = {
      currentStage: 0,
      totalStages: 4,
      stageName: '',
      stageProgress: 0
    };
    console.log('🔄 Migration orchestrator reset');
  }
}

// Singleton instance for the migration orchestrator
let migrationOrchestrator = null;

export const getMigrationOrchestrator = () => {
  if (!migrationOrchestrator) {
    migrationOrchestrator = new MigrationOrchestrator();
  }
  return migrationOrchestrator;
};

// Main migration execution function
export const executeTMSMigration = async () => {
  const orchestrator = getMigrationOrchestrator();

  // Initialize agents
  await orchestrator.initializeAgents();

  // Execute migration
  const result = await orchestrator.executeMigration();

  return result;
};

// Utility functions for migration management
export const getMigrationStatus = () => {
  const orchestrator = getMigrationOrchestrator();
  return orchestrator.getStatus();
};

export const resetMigration = () => {
  const orchestrator = getMigrationOrchestrator();
  orchestrator.reset();
};

// Export configuration for external access
export { MIGRATION_CONFIG } from './config/migrationConfig.js';

export default MigrationOrchestrator;
