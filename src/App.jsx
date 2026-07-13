import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="bg-ivory min-h-screen text-wood-dark font-classic-serif flex flex-col justify-between relative overflow-x-hidden selection:bg-gold-deep selection:text-white">
        
        {/* ================= BACKGROUND ARCHITECTURE LAYER ================= */}
        {/* LEFT: Roman Pillar Structure (Built purely out of CSS Color Palette combos) */}
        <div className="hidden lg:flex fixed left-0 top-0 h-full w-[80px] flex-col items-center justify-between py-24 opacity-60 pointer-events-none z-0">
          {/* Capital/Top of Pillar */}
          <div className="w-14 h-4 bg-gold-deep border-b-2 border-wood-dark shadow-sm"></div>
          {/* Shaft (Fluted Lines) */}
          <div className="flex gap-1.5 h-full w-10 border-x border-terracotta/30 px-1 bg-gold-light/20">
            <div className="w-full bg-gold-deep/40 h-full"></div>
            <div className="w-full bg-gold-deep/20 h-full"></div>
            <div className="w-full bg-gold-deep/40 h-full"></div>
            <div className="w-full bg-gold-deep/20 h-full"></div>
          </div>
          {/* Base/Pedestal */}
          <div className="w-16 h-6 bg-wood-dark shadow-md"></div>
        </div>

        {/* RIGHT: Parallel Vertical Fine Lines */}
        <div className="hidden lg:flex fixed right-12 top-0 h-full w-8 gap-2 opacity-40 pointer-events-none z-0">
          <div className="w-[1px] h-full bg-terracotta"></div>
          <div className="w-[2px] h-full bg-gold-deep"></div>
          <div className="w-[1px] h-full bg-terracotta"></div>
        </div>
        {/* ================================================================= */}

        {/* Dynamic Interactive Content */}
        <div className="relative z-10 flex flex-col min-h-screen justify-between">
          <div>
            <Navbar />
            <main className="max-w-[1000px] mx-auto px-6 box-border">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </main>
          </div>
          <Footer />
        </div>

      </div>
    </Router>
  );
}

export default App;