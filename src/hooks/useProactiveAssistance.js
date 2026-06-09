import { useState, useEffect, useCallback } from 'react';

/**
 * Proactive Assistance System
 *
 * Monitors development activity and provides intelligent suggestions
 * for improvements, optimizations, and best practices
 *
 * @param {Object} context - Current development context
 * @returns {Object} Assistance suggestions and monitoring functions
 */
export const useProactiveAssistance = (context = {}) => {
  const [suggestions, setSuggestions] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Analyze activity patterns and generate suggestions
  const analyzeActivity = useCallback(async (activities) => {
    setIsAnalyzing(true);

    try {
      const newSuggestions = [];

      // Analyze file modification patterns
      const filePatterns = analyzeFilePatterns(activities);
      newSuggestions.push(...filePatterns);

      // Analyze code quality patterns
      const codeQuality = analyzeCodeQuality(activities);
      newSuggestions.push(...codeQuality);

      // Analyze performance patterns
      const performance = analyzePerformance(activities);
      newSuggestions.push(...performance);

      // Analyze TMS-specific patterns
      const tmsPatterns = analyzeTMSPatterns(activities);
      newSuggestions.push(...tmsPatterns);

      // Analyze development workflow
      const workflow = analyzeWorkflow(activities);
      newSuggestions.push(...workflow);

      // Filter and prioritize suggestions
      const prioritized = prioritizeSuggestions(newSuggestions);

      setSuggestions(prioritized);
    } catch (error) {
      console.error('Error analyzing activity:', error);
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  // Monitor development activity
  const monitorActivity = useCallback((activity) => {
    setRecentActivity(prev => {
      const updated = [activity, ...prev].slice(0, 10); // Keep last 10 activities
      analyzeActivity(updated);
      return updated;
    });
  }, [analyzeActivity]);

  // Analyze file modification patterns
  const analyzeFilePatterns = (activities) => {
    const suggestions = [];
    const fileMods = activities.filter(a => a.type === 'file_modified');

    // Check for repeated modifications to same file
    const fileCounts = {};
    fileMods.forEach(activity => {
      fileCounts[activity.file] = (fileCounts[activity.file] || 0) + 1;
    });

    Object.entries(fileCounts).forEach(([file, count]) => {
      if (count > 3) {
        suggestions.push({
          type: 'optimization',
          priority: 'medium',
          title: 'Frequent File Modifications',
          description: `${file} has been modified ${count} times recently. Consider refactoring or breaking down the component.`,
          action: 'refactor',
          file
        });
      }
    });

    // Check for large files
    const largeFiles = fileMods.filter(a => a.size > 50000); // 50KB
    largeFiles.forEach(activity => {
      suggestions.push({
        type: 'performance',
        priority: 'high',
        title: 'Large File Detected',
        description: `${activity.file} is ${Math.round(activity.size / 1024)}KB. Consider code splitting or lazy loading.`,
        action: 'optimize',
        file: activity.file
      });
    });

    return suggestions;
  };

  // Analyze code quality patterns
  const analyzeCodeQuality = (activities) => {
    const suggestions = [];

    // Check for repeated error patterns
    const errorPatterns = activities.filter(a => a.type === 'error');
    if (errorPatterns.length > 2) {
      suggestions.push({
        type: 'quality',
        priority: 'high',
        title: 'Recurring Errors Detected',
        description: `Multiple errors occurred recently. Consider implementing error boundaries and improving error handling.`,
        action: 'fix_errors',
        errors: errorPatterns
      });
    }

    // Check for missing tests
    const componentCreations = activities.filter(a =>
      a.type === 'file_created' && a.file?.includes('component')
    );
    componentCreations.forEach(activity => {
      suggestions.push({
        type: 'testing',
        priority: 'medium',
        title: 'Consider Adding Tests',
        description: `New component ${activity.file} created. Consider adding unit tests for better code quality.`,
        action: 'add_tests',
        file: activity.file
      });
    });

    // Check for prop drilling
    const propDrilling = activities.filter(a =>
      a.type === 'code_written' && a.content?.includes('props.') &&
      a.content?.split('props.').length > 3
    );
    if (propDrilling.length > 0) {
      suggestions.push({
        type: 'architecture',
        priority: 'medium',
        title: 'Potential Prop Drilling',
        description: 'Components are receiving many props. Consider using Context API or state management.',
        action: 'refactor_context',
        files: propDrilling.map(a => a.file)
      });
    }

    return suggestions;
  };

  // Analyze performance patterns
  const analyzePerformance = (activities) => {
    const suggestions = [];

    // Check for useEffect without dependencies
    const useEffects = activities.filter(a =>
      a.type === 'code_written' && a.content?.includes('useEffect(')
    );
    useEffects.forEach(activity => {
      if (activity.content?.includes('useEffect(() => {') &&
          !activity.content?.includes('}, [')) {
        suggestions.push({
          type: 'performance',
          priority: 'high',
          title: 'useEffect Optimization Needed',
          description: 'useEffect without dependency array may cause unnecessary re-renders.',
          action: 'fix_useeffect',
          file: activity.file
        });
      }
    });

    // Check for large component renders
    const renders = activities.filter(a => a.type === 'component_render');
    if (renders.length > 10) {
      suggestions.push({
        type: 'performance',
        priority: 'medium',
        title: 'Frequent Re-renders Detected',
        description: 'Components are re-rendering frequently. Consider memoization with React.memo or useMemo.',
        action: 'optimize_renders',
        components: renders.map(r => r.component)
      });
    }

    // Check for bundle size concerns
    const imports = activities.filter(a => a.type === 'import_added');
    const heavyLibraries = ['lodash', 'moment', 'jquery'];
    const heavyImports = imports.filter(imp =>
      heavyLibraries.some(lib => imp.library?.includes(lib))
    );
    heavyImports.forEach(activity => {
      suggestions.push({
        type: 'performance',
        priority: 'medium',
        title: 'Heavy Library Import',
        description: `${activity.library} is a heavy library. Consider tree-shaking or using lighter alternatives.`,
        action: 'optimize_imports',
        library: activity.library
      });
    });

    return suggestions;
  };

  // Analyze TMS-specific patterns
  const analyzeTMSPatterns = (activities) => {
    const suggestions = [];

    // Check for data consistency
    const dataAccess = activities.filter(a =>
      a.type === 'data_access' && a.source === 'mockData'
    );
    if (dataAccess.length > 5) {
      suggestions.push({
        type: 'architecture',
        priority: 'medium',
        title: 'Heavy Mock Data Usage',
        description: 'Frequent access to mock data. Consider implementing proper data fetching and caching.',
        action: 'implement_api',
        dataAccess: dataAccess
      });
    }

    // Check for booking validation
    const bookingActivities = activities.filter(a =>
      a.content?.includes('booking') || a.content?.includes('shift')
    );
    if (bookingActivities.length > 0) {
      suggestions.push({
        type: 'validation',
        priority: 'high',
        title: 'Booking Validation Needed',
        description: 'Booking-related code detected. Ensure proper validation for dates, times, and availability.',
        action: 'add_validation',
        activities: bookingActivities
      });
    }

    // Check for driver/vehicle relationships
    const relationshipCode = activities.filter(a =>
      a.content?.includes('driver') && a.content?.includes('vehicle')
    );
    if (relationshipCode.length > 0) {
      suggestions.push({
        type: 'data-integrity',
        priority: 'medium',
        title: 'Data Relationship Validation',
        description: 'Driver-vehicle relationships detected. Ensure referential integrity and proper data validation.',
        action: 'validate_relationships',
        files: relationshipCode.map(a => a.file)
      });
    }

    return suggestions;
  };

  // Analyze development workflow
  const analyzeWorkflow = (activities) => {
    const suggestions = [];

    // Check for development best practices
    const gitActivities = activities.filter(a => a.type === 'git_commit');
    if (gitActivities.length > 0) {
      const recentCommits = gitActivities.slice(0, 5);
      const hasDescriptiveCommits = recentCommits.every(commit =>
        commit.message && commit.message.length > 10
      );

      if (!hasDescriptiveCommits) {
        suggestions.push({
          type: 'workflow',
          priority: 'low',
          title: 'Improve Commit Messages',
          description: 'Some commits have short messages. Consider writing more descriptive commit messages.',
          action: 'improve_commits',
          commits: recentCommits
        });
      }
    }

    // Check for code review opportunities
    const largeChanges = activities.filter(a =>
      a.type === 'file_modified' && a.linesChanged > 100
    );
    if (largeChanges.length > 0) {
      suggestions.push({
        type: 'workflow',
        priority: 'medium',
        title: 'Large Code Changes',
        description: 'Large code changes detected. Consider breaking them into smaller, reviewable commits.',
        action: 'break_down_changes',
        files: largeChanges.map(a => a.file)
      });
    }

    return suggestions;
  };

  // Prioritize suggestions based on importance and impact
  const prioritizeSuggestions = (suggestions) => {
    const priorityOrder = { high: 3, medium: 2, low: 1 };

    return suggestions
      .sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority])
      .slice(0, 5); // Keep top 5 suggestions
  };

  // Manual suggestion addition
  const addSuggestion = useCallback((suggestion) => {
    setSuggestions(prev => [suggestion, ...prev].slice(0, 10));
  }, []);

  // Clear suggestions
  const clearSuggestions = useCallback(() => {
    setSuggestions([]);
  }, []);

  // Get suggestions by type
  const getSuggestionsByType = useCallback((type) => {
    return suggestions.filter(s => s.type === type);
  }, [suggestions]);

  // Get suggestions by priority
  const getSuggestionsByPriority = useCallback((priority) => {
    return suggestions.filter(s => s.priority === priority);
  }, [suggestions]);

  // Auto-analyze context changes
  useEffect(() => {
    if (context.currentFile || context.userQuery || context.codeSnippet) {
      const activity = {
        type: 'context_change',
        timestamp: Date.now(),
        context: context
      };
      monitorActivity(activity);
    }
  }, [context, monitorActivity]);

  return {
    suggestions,
    recentActivity,
    isAnalyzing,
    monitorActivity,
    addSuggestion,
    clearSuggestions,
    getSuggestionsByType,
    getSuggestionsByPriority,
    analyzeActivity: () => analyzeActivity(recentActivity)
  };
};

export default useProactiveAssistance;