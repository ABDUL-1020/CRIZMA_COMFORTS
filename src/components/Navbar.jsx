import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="border-b border-gold-light/60 py-6 px-6 md:px-[10%] bg-ivory/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <Link to="/" className="text-center md:text-left select-none group">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-[0.25em] text-wood-dark uppercase">
            CRIZMA <span className="text-gold-deep group-hover:text-terracotta transition-colors">COMFORTS</span>
          </h1>
          <p className="text-[10px] uppercase tracking-[0.4em] text-terracotta font-mono mt-1">Karachi</p>
        </Link>
        <div className="flex gap-8 text-xs tracking-[0.2em] font-bold text-wood-dark/90">
          <Link to="/" className="hover:text-gold-deep transition-colors">HOME</Link>
          <Link to="/about" className="hover:text-gold-deep transition-colors">HERITAGE</Link>
          <Link to="/services" className="hover:text-gold-deep transition-colors">BESPOKE</Link>
          <Link to="/gallery" className="hover:text-gold-deep transition-colors">COLLECTIONS</Link>
          <Link to="/contact" className="hover:text-gold-deep transition-colors">CONCIERGE</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;