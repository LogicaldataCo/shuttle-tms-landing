/**
 * File Processing Utilities for TMS Migration
 *
 * Handles reading, parsing, and processing of documentation files
 * Supports markdown parsing, content extraction, and data normalization
 */

import { MIGRATION_CONFIG } from '../config/migrationConfig.js';

export class FileProcessor {
  constructor() {
    this.processedFiles = new Map();
    this.parsingStats = {
      totalFiles: 0,
      successful: 0,
      failed: 0,
      byType: {}
    };
  }

  /**
   * Process all documentation files from the source directory
   */
  async processAllDocumentation() {
    console.log('📚 Processing TMS documentation files...');

    const results = {
      parsedData: {},
      systemArchitecture: {
        databases: [],
        workflows: [],
        integrations: [],
        entities: []
      },
      statistics: {}
    };

    try {
      // Process each documentation file
      for (const [key, filename] of Object.entries(MIGRATION_CONFIG.source.files)) {
        console.log(`📖 Processing ${filename}...`);

        const fileResult = await this.processDocumentationFile(key, filename);

        if (fileResult.success) {
          results.parsedData[key] = fileResult.data;

          // Extract architecture information
          if (fileResult.architecture) {
            this.mergeArchitectureData(results.systemArchitecture, fileResult.architecture);
          }

          this.parsingStats.successful++;
        } else {
          console.error(`❌ Failed to process ${filename}:`, fileResult.error);
          this.parsingStats.failed++;
        }

        this.parsingStats.totalFiles++;
      }

      results.statistics = this.getProcessingStatistics();
      console.log(`✅ Processed ${this.parsingStats.successful}/${this.parsingStats.totalFiles} files successfully`);

      return results;

    } catch (error) {
      console.error('❌ Documentation processing failed:', error);
      throw error;
    }
  }

  /**
   * Process a single documentation file
   */
  async processDocumentationFile(key, filename) {
    try {
      const filePath = MIGRATION_CONFIG.source.basePath + filename;

      // Read file content (would use MCP desktop-commander in real implementation)
      const content = await this.readFileContent(filePath);

      if (!content) {
        return { success: false, error: 'File not found or empty' };
      }

      // Parse based on file type
      let parsedData;
      let architecture;

      if (filename.endsWith('.md')) {
        const parseResult = this.parseMarkdownFile(content, key);
        parsedData = parseResult.data;
        architecture = parseResult.architecture;
      } else if (filename.endsWith('.html')) {
        parsedData = this.parseHTMLFile(content);
      } else {
        parsedData = { rawContent: content };
      }

      // Cache processed file
      this.processedFiles.set(key, {
        filename,
        parsedData,
        architecture,
        processedAt: new Date().toISOString()
      });

      return {
        success: true,
        data: parsedData,
        architecture,
        fileInfo: {
          name: filename,
          path: filePath,
          size: content.length,
          type: this.getFileType(filename)
        }
      };

    } catch (error) {
      return {
        success: false,
        error: error.message,
        filename
      };
    }
  }

  /**
   * Parse markdown file and extract structured data
   */
  parseMarkdownFile(content, fileKey) {
    const result = {
      data: {
        title: '',
        sections: [],
        metadata: {},
        rawContent: content
      },
      architecture: null
    };

    try {
      const lines = content.split('\n');
      let currentSection = null;
      let inCodeBlock = false;

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();

        // Extract title
        if (i === 0 && line.startsWith('# ')) {
          result.data.title = line.substring(2).trim();
          continue;
        }

        // Handle code blocks
        if (line.startsWith('```')) {
          inCodeBlock = !inCodeBlock;
          continue;
        }

        if (inCodeBlock) {
          if (currentSection) {
            currentSection.content += line + '\n';
          }
          continue;
        }

        // Extract sections
        if (line.startsWith('## ')) {
          if (currentSection) {
            result.data.sections.push(currentSection);
          }

          currentSection = {
            title: line.substring(3).trim(),
            content: '',
            level: 2,
            lineNumber: i + 1
          };
        } else if (line.startsWith('### ')) {
          if (currentSection) {
            result.data.sections.push(currentSection);
          }

          currentSection = {
            title: line.substring(4).trim(),
            content: '',
            level: 3,
            lineNumber: i + 1
          };
        } else if (currentSection && line) {
          currentSection.content += line + '\n';
        }
      }

      // Add final section
      if (currentSection) {
        result.data.sections.push(currentSection);
      }

      // Extract architecture based on file type
      result.architecture = this.extractArchitectureFromMarkdown(result.data, fileKey);

    } catch (error) {
      console.error(`Error parsing markdown file ${fileKey}:`, error);
    }

    return result;
  }

  /**
   * Extract system architecture information from parsed markdown
   */
  extractArchitectureFromMarkdown(data, fileKey) {
    const architecture = {
      databases: [],
      workflows: [],
      entities: [],
      integrations: []
    };

    try {
      // Extract database information
      if (fileKey === 'databases') {
        architecture.databases = this.extractDatabases(data);
      }

      // Extract workflow information
      if (fileKey === 'workflows') {
        architecture.workflows = this.extractWorkflows(data);
      }

      // Extract API integration information
      if (fileKey === 'api') {
        architecture.integrations = this.extractIntegrations(data);
      }

      // Extract entity information from various files
      architecture.entities = this.extractEntities(data);

    } catch (error) {
      console.error(`Error extracting architecture from ${fileKey}:`, error);
    }

    return architecture;
  }

  /**
   * Extract database schemas from documentation
   */
  extractDatabases(data) {
    const databases = [];

    data.sections.forEach(section => {
      if (section.title.toLowerCase().includes('database') ||
          section.title.toLowerCase().includes('schema')) {

        // Look for database definitions in content
        const dbMatches = section.content.match(/##?\s+([A-Z][a-zA-Z\s]+Database)/g);
        if (dbMatches) {
          dbMatches.forEach(match => {
            const dbName = match.replace(/^##?\s+/, '').trim();
            databases.push({
              name: dbName.replace('Database', '').trim(),
              description: this.extractDescription(section.content, dbName),
              fields: this.extractFields(section.content, dbName),
              relations: this.extractRelations(section.content, dbName)
            });
          });
        }
      }
    });

    return databases;
  }

  /**
   * Extract workflow information from documentation
   */
  extractWorkflows(data) {
    const workflows = [];

    data.sections.forEach(section => {
      if (section.title.toLowerCase().includes('workflow') ||
          section.title.toLowerCase().includes('process') ||
          section.title.toLowerCase().includes('flow')) {

        workflows.push({
          name: section.title,
          description: this.extractDescription(section.content, section.title),
          steps: this.extractWorkflowSteps(section.content),
          triggers: this.extractWorkflowTriggers(section.content),
          actors: this.extractWorkflowActors(section.content)
        });
      }
    });

    return workflows;
  }

  /**
   * Extract integration information from documentation
   */
  extractIntegrations(data) {
    const integrations = [];

    data.sections.forEach(section => {
      if (section.title.toLowerCase().includes('api') ||
          section.title.toLowerCase().includes('integration') ||
          section.title.toLowerCase().includes('connection')) {

        integrations.push({
          name: section.title,
          type: this.determineIntegrationType(section.content),
          endpoints: this.extractAPIEndpoints(section.content),
          authentication: this.extractAuthRequirements(section.content),
          rateLimits: this.extractRateLimits(section.content)
        });
      }
    });

    return integrations;
  }

  /**
   * Extract entity information from documentation
   */
  extractEntities(data) {
    const entities = [];

    // Look for entity definitions throughout the document
    const entityPatterns = [
      /- \*\*([^*]+)\*\*/g,  // Bold entity names
      /### ([A-Z][a-zA-Z\s]+)/g,  // Section headers
      /- ([A-Z][a-zA-Z\s]+):/g   // List items with colons
    ];

    data.sections.forEach(section => {
      entityPatterns.forEach(pattern => {
        const matches = section.content.match(pattern);
        if (matches) {
          matches.forEach(match => {
            const entityName = match.replace(/^[-*\s#]+/, '').replace(/:\s*$/, '').trim();
            if (entityName && entityName.length > 2 && !entities.includes(entityName)) {
              entities.push(entityName);
            }
          });
        }
      });
    });

    return [...new Set(entities)]; // Remove duplicates
  }

  // Helper methods for extraction
  extractDescription(content, context) {
    const lines = content.split('\n');
    const startIndex = lines.findIndex(line => line.includes(context));

    if (startIndex === -1) return '';

    // Look for description in next few lines
    for (let i = startIndex + 1; i < Math.min(startIndex + 5, lines.length); i++) {
      const line = lines[i].trim();
      if (line && !line.startsWith('-') && !line.startsWith('*') && !line.match(/^#+\s/)) {
        return line;
      }
    }

    return '';
  }

  extractFields(content, dbName) {
    const fields = [];
    const lines = content.split('\n');

    // Look for field definitions after database name
    const dbIndex = lines.findIndex(line => line.includes(dbName));
    if (dbIndex === -1) return fields;

    // Look for field lists
    for (let i = dbIndex + 1; i < lines.length; i++) {
      const line = lines[i].trim();

      if (line.match(/^[-*]\s+[A-Z][a-zA-Z\s]+:/)) {
        const fieldMatch = line.match(/^[-*]\s+([A-Z][a-zA-Z\s]+):\s*(.+)?$/);
        if (fieldMatch) {
          fields.push({
            name: fieldMatch[1],
            type: this.inferFieldType(fieldMatch[1], fieldMatch[2]),
            required: !fieldMatch[2] || !fieldMatch[2].includes('optional'),
            description: fieldMatch[2] || ''
          });
        }
      }

      // Stop if we hit another database or section
      if (line.match(/^##?\s/) && !line.includes(dbName)) break;
    }

    return fields;
  }

  extractRelations(content, dbName) {
    const relations = [];
    const lines = content.split('\n');

    const relationKeywords = ['references', 'belongs to', 'has many', 'one-to-many', 'many-to-one'];

    lines.forEach(line => {
      if (line.includes(dbName.toLowerCase())) {
        relationKeywords.forEach(keyword => {
          if (line.toLowerCase().includes(keyword)) {
            relations.push({
              type: keyword,
              description: line.trim()
            });
          }
        });
      }
    });

    return relations;
  }

  extractWorkflowSteps(content) {
    const steps = [];
    const lines = content.split('\n');

    lines.forEach((line, index) => {
      const stepMatch = line.match(/^(\d+)\.\s+(.+)$/);
      if (stepMatch) {
        steps.push({
          number: parseInt(stepMatch[1]),
          description: stepMatch[2],
          lineNumber: index + 1
        });
      }
    });

    return steps;
  }

  extractWorkflowTriggers(content) {
    const triggers = [];
    const triggerPatterns = [
      /trigger(?:s|ed)?:?\s*(.+)/i,
      /when\s+(.+?)(?:\.|$)/i,
      /starts?\s+when\s+(.+?)(?:\.|$)/i
    ];

    triggerPatterns.forEach(pattern => {
      const matches = content.match(pattern);
      if (matches) {
        triggers.push(matches[1].trim());
      }
    });

    return triggers;
  }

  extractWorkflowActors(content) {
    const actors = [];
    const actorPatterns = [
      /by\s+([A-Z][a-zA-Z\s]+)(?:\s|$)/g,
      /([A-Z][a-zA-Z]+)\s+(?:can|will|does)/g
    ];

    actorPatterns.forEach(pattern => {
      const matches = content.match(pattern);
      if (matches) {
        matches.forEach(match => {
          const actor = match.replace(/^(by|can|will|does)\s+/i, '').trim();
          if (actor && !actors.includes(actor)) {
            actors.push(actor);
          }
        });
      }
    });

    return actors;
  }

  extractAPIEndpoints(content) {
    const endpoints = [];
    const lines = content.split('\n');

    lines.forEach(line => {
      const endpointMatch = line.match(/(GET|POST|PUT|DELETE|PATCH)\s+([^\s]+)/i);
      if (endpointMatch) {
        endpoints.push({
          method: endpointMatch[1].toUpperCase(),
          path: endpointMatch[2],
          description: line.replace(endpointMatch[0], '').trim()
        });
      }
    });

    return endpoints;
  }

  // Utility methods
  inferFieldType(fieldName, description = '') {
    const name = fieldName.toLowerCase();
    const desc = description.toLowerCase();

    if (name.includes('id') || name.includes('number')) return 'Number';
    if (name.includes('email')) return 'Email';
    if (name.includes('phone')) return 'Phone';
    if (name.includes('date') || name.includes('time')) return 'DateTime';
    if (desc.includes('select') || desc.includes('choose')) return 'Select';
    if (desc.includes('multiple') || desc.includes('many')) return 'Multi-select';

    return 'Text';
  }

  determineIntegrationType(content) {
    if (content.toLowerCase().includes('rest')) return 'REST API';
    if (content.toLowerCase().includes('graphql')) return 'GraphQL';
    if (content.toLowerCase().includes('webhook')) return 'Webhook';
    if (content.toLowerCase().includes('database')) return 'Database';
    return 'API';
  }

  extractAuthRequirements(content) {
    if (content.toLowerCase().includes('bearer')) return 'Bearer Token';
    if (content.toLowerCase().includes('jwt')) return 'JWT';
    if (content.toLowerCase().includes('oauth')) return 'OAuth';
    if (content.toLowerCase().includes('api key')) return 'API Key';
    return 'None specified';
  }

  extractRateLimits(content) {
    const rateMatch = content.match(/(\d+)\s+requests?\s+(?:per\s+)?(\w+)/i);
    if (rateMatch) {
      return `${rateMatch[1]} requests per ${rateMatch[2]}`;
    }
    return 'Not specified';
  }

  getFileType(filename) {
    if (filename.endsWith('.md')) return 'markdown';
    if (filename.endsWith('.html')) return 'html';
    if (filename.endsWith('.json')) return 'json';
    return 'text';
  }

  // Mock file reading (would use MCP desktop-commander in real implementation)
  async readFileContent(filePath) {
    // This is a mock implementation
    // In real implementation, would use MCP server to read files
    console.log(`Reading file: ${filePath}`);

    // Simulate file reading delay
    await new Promise(resolve => setTimeout(resolve, 100));

    // Return mock content based on file path
    if (filePath.includes('README.md')) {
      return '# TMS Project Documentation\n\nThis is the main README file for the TMS project.';
    }

    if (filePath.includes('databases.md')) {
      return '## Drivers Database\n\n- Name: Text\n- Phone: Phone\n- Status: Select\n\n## Vehicles Database\n\n- License Plate: Text\n- Make/Model: Text\n- Status: Select';
    }

    if (filePath.includes('workflows.md')) {
      return '## Booking Process\n\n1. Customer submits booking form\n2. System validates availability\n3. Driver assignment\n4. Confirmation sent';
    }

    return `Mock content for ${filePath}`;
  }

  mergeArchitectureData(target, source) {
    if (source.databases) {
      target.databases.push(...source.databases);
    }
    if (source.workflows) {
      target.workflows.push(...source.workflows);
    }
    if (source.integrations) {
      target.integrations.push(...source.integrations);
    }
    if (source.entities) {
      target.entities.push(...source.entities);
    }
  }

  getProcessingStatistics() {
    return {
      ...this.parsingStats,
      processedFiles: Array.from(this.processedFiles.keys()),
      architecture: {
        databasesFound: this.countArchitectureItems('databases'),
        workflowsFound: this.countArchitectureItems('workflows'),
        integrationsFound: this.countArchitectureItems('integrations'),
        entitiesFound: this.countArchitectureItems('entities')
      }
    };
  }

  countArchitectureItems(type) {
    let count = 0;
    this.processedFiles.forEach(file => {
      if (file.architecture && file.architecture[type]) {
        count += file.architecture[type].length;
      }
    });
    return count;
  }
}

// Factory function to create FileProcessor instance
export const createFileProcessor = () => {
  return new FileProcessor();
};

export default FileProcessor;
