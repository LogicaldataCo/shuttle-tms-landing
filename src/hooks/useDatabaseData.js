import { useState, useEffect } from 'react';
import { mockDatabases } from '../data/mockData';

// Custom hook for database management
// Next.js-ready: Can be easily converted to SWR or React Query

export function useDatabaseData() {
  const [databases, setDatabases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDatabases = async () => {
      try {
        // In production, this would call: await architectAPI.getDatabases()
        // For now, using mock data with simulated delay
        await new Promise(resolve => setTimeout(resolve, 300));

        setDatabases(mockDatabases);
        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    };

    fetchDatabases();
  }, []);

  // Get database by ID
  const getDatabaseById = (id) => {
    return databases.find(db => db.id === id);
  };

  // Get database schema by ID
  const getDatabaseSchema = (id) => {
    const db = getDatabaseById(id);
    return db ? db.schema : null;
  };

  // Get database statistics
  const getDatabaseStats = () => {
    return {
      totalDatabases: databases.length,
      totalRecords: databases.reduce((sum, db) => sum + db.recordCount, 0),
      healthyCount: databases.filter(db => db.status === 'healthy').length,
      totalFields: databases.reduce((sum, db) => sum + (db.schema?.fields?.length || 0), 0)
    };
  };

  // Get database relationships
  const getDatabaseRelationships = (id) => {
    const db = getDatabaseById(id);
    if (!db?.schema?.relationships) return [];

    return db.schema.relationships.map(rel => ({
      ...rel,
      fromDatabase: id,
      toDatabase: rel.to,
      description: `${id} ${rel.type} ${rel.to} (${rel.field})`
    }));
  };

  // Get all relationships across databases
  const getAllRelationships = () => {
    const allRelationships = [];

    databases.forEach(db => {
      const relationships = getDatabaseRelationships(db.id);
      allRelationships.push(...relationships);
    });

    return allRelationships;
  };

  return {
    databases,
    loading,
    error,
    getDatabaseById,
    getDatabaseSchema,
    getDatabaseStats,
    getDatabaseRelationships,
    getAllRelationships,
    refresh: () => {
      setLoading(true);
      setError(null);
      // Trigger refetch - in production this would call the API again
      setTimeout(() => {
        setDatabases(mockDatabases);
        setLoading(false);
      }, 300);
    }
  };
}
