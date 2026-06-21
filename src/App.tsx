import React, { Suspense, useState, useEffect } from 'react';
import './particles.css';
import Header from './components/Header';
import Hero from './components/Hero';

// Lazy load below-the-fold components
const PingChecker = React.lazy(() => import('./components/PingChecker'));
const Features = React.lazy(() => import('./components/Features'));
const Pricing = React.lazy(() => import('./components/Pricing'));
const FAQ = React.lazy(() => import('./components/FAQ'));
const Footer = React.lazy(() => import('./components/Footer'));
const ParticlesBackground = React.lazy(() => import('./components/ParticlesBackground'));
const LegalPage = React.lazy(() => import('./components/LegalPage'));

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => setCurrentPath(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const isLegal = currentPath === '#/legal';
  return (
    <div className="app-container">
      <Suspense fallback={null}>
        <ParticlesBackground />
      </Suspense>
      
      <Header />
      <main>
        {isLegal ? (
          <Suspense fallback={<div style={{ minHeight: '100vh' }}></div>}>
            <LegalPage />
          </Suspense>
        ) : (
          <>
            <Hero />
            <Suspense fallback={<div style={{ minHeight: '100vh' }}></div>}>
              <PingChecker />
              <Features />
              <Pricing />
              {/* <FAQ /> */}
            </Suspense>
          </>
        )}
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
