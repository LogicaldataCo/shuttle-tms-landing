// MCP Tool Hook for Migration Agents
// Provides unified interface to MCP servers for the migration pipeline

import { useState, useCallback } from 'react';
import { MIGRATION_CONFIG, getToolPriority } from '../agents/migration/config/migrationConfig';

export function useMcpTool() {
  const [isLoading, setIsLoading] = useState(false);
  const [lastResult, setLastResult] = useState(null);
  const [error, setError] = useState(null);

  // Route operations to specific MCP server handlers
  const routeToMcpServer = useCallback(async (toolName, operation, params) => {
    switch (toolName) {
      case 'desktop-commander':
        return await handleDesktopCommander(operation, params);
      case 'context7':
        return await handleContext7(operation, params);
      case 'github':
        return await handleGitHub(operation, params);
      case 'firecrawl':
        return await handleFireCrawl(operation, params);
      default:
        throw new Error(`Unknown MCP tool: ${toolName}`);
    }
  }, []);

  // Main MCP tool calling method
  const call = useCallback(async (serverName, operation, params = {}) => {
    setIsLoading(true);
    setError(null);

    try {
      // Determine which MCP tool to use for this operation
      const toolPriority = getToolPriority(operation, { serverName, params });

      if (!toolPriority) {
        throw new Error(`No MCP tool available for operation: ${operation}`);
      }

      const { tool: toolName } = toolPriority;

      console.log(`🔧 Using ${toolName} for ${operation} (${toolPriority.priority} priority)`);

      // Route to appropriate MCP server handler
      const result = await routeToMcpServer(toolName, operation, params);

      setLastResult(result);
      return result;

    } catch (err) {
      const errorMessage = `MCP tool error: ${err.message}`;
      console.error(errorMessage);
      setError(err);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, [routeToMcpServer]);

  // Desktop Commander MCP handler
  const handleDesktopCommander = async (operation, params) => {
    const baseUrl = import.meta.env?.REACT_APP_DESKTOP_COMMANDER_URL || 'http://localhost:3001';

    switch (operation) {
      case 'read_file': {
        const readResponse = await fetch(`${baseUrl}/read_file`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ path: params.path })
        });

        if (!readResponse.ok) {
          throw new Error(`Desktop Commander read_file failed: ${readResponse.status}`);
        }

        const readData = await readResponse.text();
        return { success: true, data: readData, operation: 'read_file' };
      }

      case 'write_file': {
        const writeResponse = await fetch(`${baseUrl}/write_file`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            path: params.path,
            content: params.content,
            mode: params.mode || 'rewrite'
          })
        });

        if (!writeResponse.ok) {
          throw new Error(`Desktop Commander write_file failed: ${writeResponse.status}`);
        }

        return { success: true, operation: 'write_file' };
      }

      case 'list_directory': {
        const listResponse = await fetch(`${baseUrl}/list_directory`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            path: params.path,
            recursive: params.recursive || false
          })
        });

        if (!listResponse.ok) {
          throw new Error(`Desktop Commander list_directory failed: ${listResponse.status}`);
        }

        const listData = await listResponse.json();
        return { success: true, data: listData, operation: 'list_directory' };
      }

      case 'search_files': {
        const searchResponse = await fetch(`${baseUrl}/search_files`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            path: params.path,
            pattern: params.pattern,
            filePattern: params.filePattern
          })
        });

        if (!searchResponse.ok) {
          throw new Error(`Desktop Commander search_files failed: ${searchResponse.status}`);
        }

        const searchData = await searchResponse.json();
        return { success: true, data: searchData, operation: 'search_files' };
      }

      case 'execute_command': {
        const execResponse = await fetch(`${baseUrl}/execute_command`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            command: params.command,
            timeout_ms: params.timeout || 30000
          })
        });

        if (!execResponse.ok) {
          throw new Error(`Desktop Commander execute_command failed: ${execResponse.status}`);
        }

        const execData = await execResponse.json();
        return { success: true, data: execData, operation: 'execute_command' };
      }

      default:
        throw new Error(`Unsupported Desktop Commander operation: ${operation}`);
    }
  };

  // Context7 MCP handler
  const handleContext7 = async (operation, params) => {
    const baseUrl = import.meta.env?.REACT_APP_CONTEXT7_URL || 'http://localhost:3002';

    switch (operation) {
      case 'resolve-library-id': {
        const resolveResponse = await fetch(`${baseUrl}/resolve-library-id`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            libraryName: params.libraryName
          })
        });

        if (!resolveResponse.ok) {
          throw new Error(`Context7 resolve-library-id failed: ${resolveResponse.status}`);
        }

        const resolveData = await resolveResponse.json();
        return { success: true, data: resolveData, operation: 'resolve-library-id' };
      }

      case 'get-library-docs': {
        const docsResponse = await fetch(`${baseUrl}/get-library-docs`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            context7CompatibleLibraryID: params.libraryId,
            mode: params.mode || 'code',
            topic: params.topic,
            page: params.page || 1
          })
        });

        if (!docsResponse.ok) {
          throw new Error(`Context7 get-library-docs failed: ${docsResponse.status}`);
        }

        const docsData = await docsResponse.json();
        return { success: true, data: docsData, operation: 'get-library-docs' };
      }

      default:
        throw new Error(`Unsupported Context7 operation: ${operation}`);
    }
  };

  // GitHub MCP handler
  const handleGitHub = async (operation, params) => {
    const baseUrl = import.meta.env?.REACT_APP_GITHUB_URL || 'http://localhost:3003';

    switch (operation) {
      case 'search_code': {
        const searchResponse = await fetch(`${baseUrl}/search_code`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            q: params.query,
            language: params.language || 'javascript',
            sort: params.sort || 'best-match',
            order: params.order || 'desc'
          })
        });

        if (!searchResponse.ok) {
          throw new Error(`GitHub search_code failed: ${searchResponse.status}`);
        }

        const searchData = await searchResponse.json();
        return { success: true, data: searchData, operation: 'search_code' };
      }

      case 'search_repositories': {
        const repoResponse = await fetch(`${baseUrl}/search_repositories`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            q: params.query,
            sort: params.sort || 'stars',
            order: params.order || 'desc'
          })
        });

        if (!repoResponse.ok) {
          throw new Error(`GitHub search_repositories failed: ${repoResponse.status}`);
        }

        const repoData = await repoResponse.json();
        return { success: true, data: repoData, operation: 'search_repositories' };
      }

      default:
        throw new Error(`Unsupported GitHub operation: ${operation}`);
    }
  };

  // FireCrawl MCP handler
  const handleFireCrawl = async (operation, params) => {
    const baseUrl = import.meta.env?.REACT_APP_FIRECRAWL_URL || 'http://localhost:3004';

    switch (operation) {
      case 'firecrawl_search': {
        const searchResponse = await fetch(`${baseUrl}/firecrawl_search`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            query: params.query,
            limit: params.limit || 10,
            timeRange: params.timeRange || 'last 30 days'
          })
        });

        if (!searchResponse.ok) {
          throw new Error(`FireCrawl search failed: ${searchResponse.status}`);
        }

        const searchData = await searchResponse.json();
        return { success: true, data: searchData, operation: 'firecrawl_search' };
      }

      case 'firecrawl_extract': {
        const extractResponse = await fetch(`${baseUrl}/firecrawl_extract`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            urls: params.urls,
            prompt: params.prompt,
            schema: params.schema
          })
        });

        if (!extractResponse.ok) {
          throw new Error(`FireCrawl extract failed: ${extractResponse.status}`);
        }

        const extractData = await extractResponse.json();
        return { success: true, data: extractData, operation: 'firecrawl_extract' };
      }

      default:
        throw new Error(`Unsupported FireCrawl operation: ${operation}`);
    }
  };

  // Batch operations for multiple MCP calls
  const batchCall = useCallback(async (operations) => {
    const results = [];

    for (const op of operations) {
      try {
        const result = await call(op.server, op.operation, op.params);
        results.push({ ...op, result, success: result.success });
      } catch (err) {
        results.push({ ...op, error: err.message, success: false });
      }
    }

    return results;
  }, [call]);

  // Get MCP server status
  const getServerStatus = useCallback(async () => {
    const servers = Object.keys(MIGRATION_CONFIG.mcpTools);
    const status = {};

    for (const server of servers) {
      try {
        const serverUrl = import.meta.env?.[`REACT_APP_${server.toUpperCase()}_URL`]
          || `http://localhost:300${servers.indexOf(server) + 1}`;

        const response = await fetch(`${serverUrl}/health`, {
          signal: AbortSignal.timeout(5000)
        });
        status[server] = response.ok;
      } catch {
        status[server] = false;
      }
    }

    return status;
  }, []);

  return {
    call,
    batchCall,
    getServerStatus,
    isLoading,
    lastResult,
    error
  };
}

export default useMcpTool;