# 🏗️ TMS Project Architect - MCP Configuration Guide

## Overview

This project includes a comprehensive **MCP (Model Context Protocol) configuration** that enables intelligent agent assistance when working within the TMS project directory. The `.mcpconfig.json` file defines which MCP servers and tools should be used automatically based on context and user requests.

## 🚀 Quick Start

### For Agents/Claude:
1. **Check `.mcpconfig.json`** when entering this project directory
2. **Auto-activate** enabled MCP servers (desktop-commander, context7)
3. **Follow agent rules** for intelligent tool selection
4. **Use project context** for relevant operations

### For Developers:
```bash
# Development server
npm run dev

# Access Project Architect
http://localhost:5173/#architect

# Build for production
npm run build
```

## 📋 MCP Server Configuration

### 🔧 Desktop Commander (Auto-Activated)
- **Purpose**: File system operations and project management
- **Tools**: `read_file`, `write_file`, `list_directory`, `search_files`, `execute_command`
- **Working Directory**: `/home/logicspace/workspace/work`
- **Always Available**: Core file operations in this project

### 📚 Context7 (Auto-Activated)
- **Purpose**: Next.js and React ecosystem documentation
- **Tools**: `resolve-library-id`, `get-library-docs`
- **Libraries**: React, Next.js, Tailwind CSS, Lucide React, React Hook Form
- **Use Case**: Framework documentation and API references

### 📰 FireCrawl (Trigger-Activated)
- **Purpose**: Live news, updates, and web content
- **Tools**: `firecrawl_search`, `firecrawl_scrape`, `firecrawl_map`, `firecrawl_extract`
- **Triggers**:
  - Technology updates research
  - Market trend analysis
  - Competitive landscape analysis

### 🔍 GitHub (Trigger-Activated)
- **Purpose**: Code examples and repository analysis
- **Tools**: `search_repositories`, `get_file_contents`, `search_code`
- **Triggers**:
  - Finding code examples
  - Researching similar projects
  - Analyzing open source solutions

## 🤖 Agent Rules & Intelligence

### 📖 Documentation Queries
```
WHEN user asks about framework documentation
→ USE context7 to search Next.js/React docs
→ FALLBACK: firecrawl for official websites
```

### 💻 Code Examples
```
WHEN user needs code examples or patterns
→ USE github search_code for similar implementations
→ FALLBACK: desktop-commander search_files in local codebase
```

### 📰 Research & Trends
```
WHEN user asks about industry trends or news
→ USE firecrawl with timeRange: "last 30 days"
→ SOURCES: tech news, react ecosystem
```

### 📁 File Operations
```
WHEN user needs to read/write/modify files
→ USE desktop-commander with absolute paths
→ CONSTRAINTS: working directory, allowed extensions, backup required
```

### 🚀 Deployment & Build
```
WHEN user needs to build or deploy
→ USE desktop-commander execute_command with npm scripts
→ COMMANDS: npm run dev, npm run build, npm run lint
```

## 🏗️ Project Context Awareness

### Key Directories
- **`src/pages/architect/`**: Project Architect interface
- **`src/components/architect/`**: Architect-specific components
- **`src/hooks/`**: Data fetching hooks
- **`src/data/`**: Mock data and configuration
- **`workspace/work/Notion TMS/`**: Original TMS documentation

### Important Files
- **`README.md`**: Project overview
- **`package.json`**: Dependencies and scripts
- **`src/App.jsx`**: Main routing component
- **`src/data/mockData.js`**: TMS system data
- **`.mcpconfig.json`**: This MCP configuration

## 🔧 Development Workflow

### Local Development
```bash
npm run dev                    # Start dev server
# Access: http://localhost:5173/
# Architect: http://localhost:5173/#architect
```

### File Operations
- **Always use absolute paths** with desktop-commander
- **Working directory**: `/home/logicspace/workspace/work`
- **Allowed extensions**: `.js`, `.jsx`, `.json`, `.md`, `.css`, `.html`
- **Backup important files** before major changes

### Code Standards
- **React 19.2.0** with modern hooks
- **Tailwind CSS 4.1.18** for styling
- **ESLint** configuration for code quality
- **Next.js-ready** architecture

## 📊 System Health Monitoring

### Current Implementation
- **Mock data** in `src/data/mockData.js`
- **Real-time updates** every 30 seconds
- **Database status** monitoring
- **Workflow tracking** and performance metrics

### Future Integration
- **Notion API** for live data
- **Real database** connections
- **WebSocket** for instant updates
- **Alert system** for critical issues

## 🎯 Integration Points

### Notion TMS System
- **Source**: `workspace/work/Notion TMS/`
- **Mock Data**: `src/data/mockData.js`
- **Future**: Notion API integration

### React Ecosystem
- **Framework**: React 19.2.0
- **Build Tool**: Vite + Rolldown
- **Styling**: Tailwind CSS 4.1.18
- **Routing**: Hash-based (Next.js compatible)

## 📞 Contact & Support

- **Email**: Travelinker99@gmail.com
- **Phone**: +995597775309
- **Location**: Tbilisi, Georgia

## 🔄 Version History

- **v1.0.0**: Initial MCP configuration and agent rules
- **Last Updated**: 2025-12-25

---

**🎉 This MCP configuration makes the TMS Project Architect a truly intelligent development companion!**

When agents work in this directory, they automatically have access to the right tools for:
- 📚 **Framework Documentation** (Context7)
- 📰 **Industry Research** (FireCrawl)
- 💻 **Code Examples** (GitHub)
- 📁 **File Operations** (Desktop Commander)

The system intelligently selects the best tool based on user intent and project context.
