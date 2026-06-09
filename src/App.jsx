import React, { Suspense } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Timeline from './components/Timeline';
import ROICalculator from './components/ROICalculator';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { RouterProvider, DarkModeProvider, useRouter } from './context';
import './App.css';

// Code splitting for heavy pages
const ArchitectDashboard = React.lazy(() => import('./pages/architect/index'));
const BookingPage = React.lazy(() => import('./pages/booking/BookingPage'));

// Loading fallback component
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    <p className="ml-3 text-gray-600 dark:text-gray-400">Loading...</p>
  </div>
);

// Main App component that renders based on route
function AppContent() {
  const { currentRoute } = useRouter();

  // Render different pages based on route
  const renderPage = () => {
    switch (currentRoute) {
      case 'architect':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <ArchitectDashboard />
          </Suspense>
        );
      case 'booking':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <BookingPage />
          </Suspense>
        );
      case 'home':
      default:
        return (
          <div className="min-h-screen">
            <Header />
            <main>
              <Hero />
              <Pricing />
              <Features />
              <Timeline />
              <ROICalculator />
              <ContactForm />
              <Footer />
            </main>
          </div>
        );
    }
  };

  return renderPage();
}

function App() {
  return (
    <RouterProvider>
      <DarkModeProvider>
        <AppContent />
      </DarkModeProvider>
    </RouterProvider>
  );
}

export default App;