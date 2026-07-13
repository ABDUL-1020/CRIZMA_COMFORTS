import React from 'react';

function About() {
  return (
    <div className="py-20 text-center max-w-[650px] mx-auto">
      <h2 className="text-3xl font-normal text-wood-dark uppercase tracking-[0.2em]">OUR <span className="text-gold-deep">HERITAGE</span></h2>
      <p className="text-xs text-terracotta font-mono tracking-widest uppercase mt-2">// ARTISANAL ORIGINS</p>
      <p className="mt-8 text-wood-dark/80 text-sm leading-relaxed font-light">
        Born in the vibrant heart of Karachi, Crizma Comforts preserves centuries-old subcontinental woodcraft legacy. Our master craftsmen interpret classical motifs with absolute fidelity, producing structures that serve as functional luxury art.
      </p>
      <div className="mt-12 p-8 border border-gold-light bg-gold-light/10 shadow-inner">
        <h4 className="text-xs tracking-[0.2em] uppercase font-bold text-wood-dark">AUTHENTICITY COMMITTED</h4>
        <p className="text-xs text-terracotta mt-2 font-mono">Zero synthetic wood substitute policy. Only pure dense solid timbers.</p>
      </div>
    </div>
  );
}

export default About;