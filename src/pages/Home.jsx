import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="py-24 text-center max-w-[750px] mx-auto relative">
      <span className="text-xs uppercase tracking-[0.5em] text-terracotta font-bold block mb-4"> ARCHITECTURAL INTEGRITY</span>
      <h2 className="text-4xl md:text-7xl font-normal text-wood-dark uppercase tracking-tight leading-none mb-6">
        Timeless Handcrafted <br />
        <span className="font-light italic text-gold-deep">Masterpieces</span>
      </h2>
      
      {/* Absolute Beautiful Cursive Joining Sub-text requested */}
      <p className="text-terracotta text-3xl md:text-5xl font-joining-script font-normal my-6 select-none leading-relaxed px-4">
        “The Art of Living Beautifully”
      </p>
      
      <p className="mt-8 text-wood-dark/80 text-sm md:text-base leading-relaxed font-light max-w-[580px] mx-auto">
        Karachi's premier atelier for custom solid wood luxury furniture. Every piece is precision carved from seasoned Teak and premium Walnut, engineered to outlast generations.
      </p>
      <div className="mt-12">
        <Link to="/gallery" className="bg-wood-dark text-ivory border border-wood-dark hover:bg-transparent hover:text-wood-dark hover:border-gold-deep px-10 py-4 text-xs tracking-[0.25em] font-bold transition-all shadow-md">
          VIEW EXCLUSIVE SUITES
        </Link>
      </div>
    </div>
  );
}

export default Home;