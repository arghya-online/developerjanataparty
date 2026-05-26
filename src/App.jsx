import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

// Import Global Components
import GrainOverlay from './components/GrainOverlay';
import MarqueeTicker from './components/MarqueeTicker';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Import Pages
import Home from './pages/Home';
import Manifesto from './pages/Manifesto';
import Ministries from './pages/Ministries';
import AIWelfare from './pages/AIWelfare';
import Census from './pages/Census';
import Join from './pages/Join';
import Elections from './pages/Elections';
import Press from './pages/Press';
import Contact from './pages/Contact';

// Scroll to Top helper on route changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      {/* Cinematic Overlays */}
      <GrainOverlay />
      
      {/* Header tickers & Navigation */}
      <MarqueeTicker />
      <Navbar />

      <ScrollToTop />

      {/* Main Pages Content */}
      <main className="flex-grow flex flex-col justify-start">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/manifesto" element={<Manifesto />} />
          <Route path="/ministries" element={<Ministries />} />
          <Route path="/ai-welfare" element={<AIWelfare />} />
          <Route path="/census" element={<Census />} />
          <Route path="/join" element={<Join />} />
          <Route path="/elections" element={<Elections />} />
          <Route path="/press" element={<Press />} />
          <Route path="/contact" element={<Contact />} />
          {/* Fallback route */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      {/* Cinematic Footer */}
      <Footer />
    </>
  );
}
