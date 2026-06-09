import React, { createContext, useContext, useState, useEffect } from 'react';

// Create the context
const RouterContext = createContext(null);

// Custom hook to use the router context
export function useRouter() {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return context;
}

// Supported routes
const ROUTES = {
  home: {
    path: '/',
    title: 'Home'
  },
  booking: {
    path: '/book',
    title: 'Booking'
  },
  architect: {
    path: '/architect',
    title: 'Project Architect'
  }
};

// Provider component
export function RouterProvider({ children }) {
  const [route, setRoute] = useState('home');

  // Initialize route from URL
  useEffect(() => {
    const initializeRoute = () => {
      const path = window.location.pathname;
      
      for (const [name, config] of Object.entries(ROUTES)) {
        if (path === config.path) {
          setRoute(name);
          return;
        }
      }

      // Default to home if no match
      setRoute('home');
    };

    initializeRoute();
  }, []);

  // Navigate to a specific route
  const navigate = (newRoute) => {
    if (!ROUTES[newRoute]) {
      console.warn(`Route "${newRoute}" not found, defaulting to home`);
      newRoute = 'home';
    }

    setRoute(newRoute);
    window.history.pushState({}, '', ROUTES[newRoute].path);
  };

  // Navigate back in history
  const goBack = () => {
    window.history.back();
  };

  // Listen for browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      
      for (const [name, config] of Object.entries(ROUTES)) {
        if (path === config.path) {
          setRoute(name);
          return;
        }
      }

      setRoute('home');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const value = {
    route,
    currentRoute: route,
    navigate,
    goBack,
    title: ROUTES[route].title
  };

  return (
    <RouterContext.Provider value={value}>
      {children}
    </RouterContext.Provider>
  );
}

export default RouterProvider;