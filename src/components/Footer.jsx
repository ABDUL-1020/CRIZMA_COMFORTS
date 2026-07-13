import React from 'react';

function Footer() {
  return (
    <footer className="bg-wood-dark text-gold-light py-10 px-6 md:px-[10%] border-t-4 border-gold-deep mt-24">
      <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-6 text-xs tracking-widest">
        <div className="text-center sm:text-left">
          <p className="font-bold text-white tracking-[0.2em] text-sm">CRIZMA COMFORTS</p>
          <p className="text-gold-light/50 text-[11px] font-mono mt-1">Showrooms: Nursery & Arambagh, Karachi.</p>
        </div>
        <div className="text-center sm:text-right">
          <p className="text-ivory/80">&copy; {new Date().getFullYear()} Crizma Comforts Ltd.</p>
          <span className="text-[9px] text-gold-deep font-mono tracking-[0.2em] uppercase block mt-1"> THE ART OF LIVING BEAUTIFULLY</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;