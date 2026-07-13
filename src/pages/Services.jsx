import React from 'react';

function Services() {
  const customServices = [
    { n: "01", t: "Bespoke Royal Carvings", d: "Signature master-bedroom and dining ensembles handcrafted to specific scale coordinates." },
    { n: "02", t: "Polishing & Leafing", d: "Traditional high-gloss wood staining combined with premium 24k gold leaf filigree accents." },
    { n: "03", t: "Spatial Architecture", d: "Showroom consultants design custom spatial maps to match furniture wood-tones with room layouts." }
  ];

  return (
    <div className="py-16 max-w-[850px] mx-auto">
      <h2 className="text-3xl font-normal text-wood-dark uppercase tracking-[0.2em] text-center mb-16">BESPOKE <span className="text-gold-deep">PROVISIONS</span></h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {customServices.map((s, idx) => (
          <div key={idx} className="p-8 bg-white border border-gold-light/40 shadow-sm hover:border-gold-deep transition-all">
            <span className="text-terracotta font-mono font-bold text-xs block mb-4">[{s.n}]</span>
            <h3 className="text-lg font-bold text-wood-dark mb-2">{s.t}</h3>
            <p className="text-wood-dark/70 text-xs leading-relaxed font-light">{s.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;