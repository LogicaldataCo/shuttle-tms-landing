import React, { useState } from 'react';
import { BookOpen, AlertTriangle, Lightbulb, Settings, X } from 'lucide-react';
import { useDocumentation } from '../../hooks/useDocumentation';
import { useProactiveAssistance } from '../../hooks/useProactiveAssistance';

/**
 * Intelligent Assistant Panel
 *
 * Comprehensive AI assistance panel that integrates:
 * - Documentation lookup
 * - Error analysis and recovery
 * - Proactive suggestions
 * - Development workflow optimization
 */
const AssistantPanel = ({ context = {}, isVisible = true, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [currentError] = useState(null);

  // Initialize assistance systems
  const documentation = useDocumentation(context);
  const assistance = useProactiveAssistance(context);

  // Execute recovery action
  const executeRecoveryAction = async (action) => {
    try {
      switch (action.type) {
        case 'command':
          // This would integrate with MCP terminal commands
          console.log(`Executing command: ${action.command}`);
          break;
        case 'search':
          // This would integrate with MCP documentation search
          console.log(`Searching ${action.source} for: ${action.query}`);
          break;
        case 'read':
          // This would read the specified file
          console.log(`Reading file: ${action.file}`);
          break;
        default:
          console.log(`Unknown action type: ${action.type}`);
      }
    } catch (error) {
      console.error('Error executing recovery action:', error);
    }
  };

  // Get icon for suggestion type
  const getSuggestionIcon = (type) => {
    switch (type) {
      case 'performance': return '⚡';
      case 'optimization': return '🔧';
      case 'quality': return '✨';
      case 'architecture': return '🏗️';
      case 'testing': return '🧪';
      case 'validation': return '✅';
      case 'data-integrity': return '🛡️';
      case 'workflow': return '📋';
      default: return '💡';
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed right-4 top-20 w-96 max-h-[calc(100vh-6rem)] bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <Settings size={16} className="text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              TMS Assistant
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Intelligent Development Support
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
        >
          <X size={16} className="text-gray-500" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 dark:border-gray-700">
        {[
          { id: 'overview', label: 'Overview', icon: Lightbulb },
          { id: 'docs', label: 'Docs', icon: BookOpen },
          { id: 'suggestions', label: 'Suggestions', icon: Lightbulb },
          { id: 'errors', label: 'Errors', icon: AlertTriangle }
        ].map(({ id, label, icon }) => {
          const Icon = icon;
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex-1 flex items-center justify-center gap-1 py-3 px-2 text-sm font-medium transition-colors ${
                activeTab === id
                  ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              <Icon size={14} />
              {label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto max-h-96">
        {activeTab === 'overview' && (
          <div className="p-4 space-y-4">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              <p className="mb-2">Current Context:</p>
              <div className="bg-gray-50 dark:bg-gray-900/50 rounded p-2 text-xs">
                {context.currentFile && <p>File: {context.currentFile}</p>}
                {context.userQuery && <p>Query: {context.userQuery}</p>}
                {context.keywords?.length > 0 && (
                  <p>Keywords: {context.keywords.join(', ')}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-blue-50 dark:bg-blue-950/20 p-2 rounded">
                <div className="font-medium text-blue-700 dark:text-blue-400">
                  {documentation.suggestions.length}
                </div>
                <div className="text-blue-600 dark:text-blue-500">Doc Suggestions</div>
              </div>
              <div className="bg-green-50 dark:bg-green-950/20 p-2 rounded">
                <div className="font-medium text-green-700 dark:text-green-400">
                  {assistance.suggestions.length}
                </div>
                <div className="text-green-600 dark:text-green-500">AI Suggestions</div>
              </div>
            </div>

            {(documentation.isLoading || assistance.isAnalyzing) && (
              <div className="text-center py-4">
                <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                <p className="text-xs text-gray-500 mt-1">Analyzing...</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'docs' && (
          <div className="p-4 space-y-3">
            {documentation.suggestions.length === 0 ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <BookOpen size={24} className="mx-auto mb-2 opacity-50" />
                <p className="text-sm">No documentation suggestions available</p>
                <p className="text-xs">Try writing some code or asking a question</p>
              </div>
            ) : (
              documentation.suggestions.map((suggestion, index) => (
                <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-3">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-sm text-gray-900 dark:text-white">
                      {suggestion.title}
                    </h4>
                    <span className={`text-xs px-2 py-1 rounded ${
                      suggestion.relevance === 'high'
                        ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                        : 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400'
                    }`}>
                      {suggestion.relevance}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                    {suggestion.description}
                  </p>
                  <button
                    onClick={() => suggestion.action && suggestion.action()}
                    className="text-xs bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-400 px-2 py-1 rounded hover:bg-blue-100 dark:hover:bg-blue-950/30"
                  >
                    View Documentation
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'suggestions' && (
          <div className="p-4 space-y-3">
            {assistance.suggestions.length === 0 ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <Lightbulb size={24} className="mx-auto mb-2 opacity-50" />
                <p className="text-sm">No suggestions available</p>
                <p className="text-xs">Continue working to generate insights</p>
              </div>
            ) : (
              assistance.suggestions.map((suggestion, index) => (
                <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-3">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{getSuggestionIcon(suggestion.type)}</span>
                      <h4 className="font-medium text-sm text-gray-900 dark:text-white">
                        {suggestion.title}
                      </h4>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded font-medium ${
                      suggestion.priority === 'high'
                        ? 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400'
                        : suggestion.priority === 'medium'
                        ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400'
                        : 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                    }`}>
                      {suggestion.priority}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                    {suggestion.description}
                  </p>
                  <div className="flex gap-2">
                    <button className="text-xs bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-400 px-2 py-1 rounded hover:bg-blue-100 dark:hover:bg-blue-950/30">
                      Apply
                    </button>
                    <button className="text-xs bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                      Dismiss
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'errors' && (
          <div className="p-4 space-y-3">
            {!currentError ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <AlertTriangle size={24} className="mx-auto mb-2 opacity-50" />
                <p className="text-sm">No errors to analyze</p>
                <p className="text-xs">Errors will appear here when detected</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="border border-red-200 dark:border-red-800 rounded-lg p-3 bg-red-50 dark:bg-red-950/10">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle size={16} className="text-red-600 dark:text-red-400" />
                    <h4 className="font-medium text-sm text-red-900 dark:text-red-100">
                      Error Analysis
                    </h4>
                  </div>
                  <p className="text-xs text-red-800 dark:text-red-200 mb-2">
                    {currentError.error}
                  </p>
                  <div className="flex gap-2 mb-2">
                    <span className="text-xs bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400 px-2 py-1 rounded">
                      {currentError.category}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded ${
                      currentError.severity === 'high'
                        ? 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400'
                        : 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400'
                    }`}>
                      {currentError.severity} severity
                    </span>
                  </div>
                </div>

                {currentError.suggestions?.length > 0 && (
                  <div>
                    <h5 className="font-medium text-sm text-gray-900 dark:text-white mb-2">
                      Suggestions:
                    </h5>
                    <ul className="space-y-1">
                      {currentError.suggestions.map((suggestion, index) => (
                        <li key={index} className="text-xs text-gray-600 dark:text-gray-400 flex items-start gap-2">
                          <span className="text-blue-500 mt-1">•</span>
                          {suggestion}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {currentError.recoveryActions?.length > 0 && (
                  <div>
                    <h5 className="font-medium text-sm text-gray-900 dark:text-white mb-2">
                      Recovery Actions:
                    </h5>
                    <div className="space-y-2">
                      {currentError.recoveryActions.map((action, index) => (
                        <button
                          key={index}
                          onClick={() => executeRecoveryAction(action)}
                          className="w-full text-left text-xs bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-400 p-2 rounded hover:bg-blue-100 dark:hover:bg-blue-950/30"
                        >
                          {action.description || action.type}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AssistantPanel;
