import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import './App.css';

// Lazy load page components for code splitting and performance
const HomePage = lazy(() => import('./pages/HomePage'));
const BuySellPage = lazy(() => import('./pages/BuySellPage'));
const AppraisalsPage = lazy(() => import('./pages/AppraisalsPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const AreasPage = lazy(() => import('./pages/AreasPage'));
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage'));
const ResourcesPage = lazy(() => import('./pages/ResourcesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

// Loading fallback component
const PageLoader = () => (
  <div className="min-h-screen bg-sand flex items-center justify-center">
    <div className="text-center">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-taupe text-sm">Loading...</p>
    </div>
  </div>
);

function App() {
  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0);
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-sand">
        <div className="grain-overlay" />
        <Header />
        <main>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Default route – Home is the true landing page */}
              <Route path="/" element={<HomePage />} />

              {/* Main site pages */}
              <Route path="/buy-sell" element={<BuySellPage />} />
              <Route path="/appraisals" element={<AppraisalsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/areas" element={<AreasPage />} />
              <Route path="/testimonials" element={<TestimonialsPage />} />
              <Route path="/resources" element={<ResourcesPage />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* Fallback: any unknown URL also shows the Home page */}
              <Route path="*" element={<HomePage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
