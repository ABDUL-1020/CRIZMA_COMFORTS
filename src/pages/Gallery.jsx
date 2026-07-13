import React, { useState } from 'react';

function Gallery() {
  // Lahore Furniture Premium Showroom Style Catalog Data (No Watermarks)
  const premiumHeritageItems = [
    {
      id: "CRIZMA-01",
      title: "Imperial Onyx Gold Master Suite",
      wood: "Premium Selected Ash Wood & Teak",
      finish: "Onyx Polish with Matte Gold Accents",
      desc: "A jaw-dropping contemporary-classic luxury king bed set. Inspired by Lahore's elite bridal catalog setups, it features heavy geometric crown cushioning, matching dual-drawer sleek side tables, and a majestic vanity console.",
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800&auto=format&fit=crop" 
    },
    {
      id: "CRIZMA-02",
      title: "Milano Velvet Modern Luxury Bed Set",
      wood: "Seasoned Solid Timber Framework",
      finish: "Plush Velvet Tufting & Brass Trim",
      desc: "High-end European fusion bedroom set exhibiting vertical channel tufted backrests. Perfect showroom studio lighting setup accompanied by custom tailored upholstery finish.",
      image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "CRIZMA-03",
      title: "Imperial Gold Baroque Masterpiece",
      wood: "Hand-Carved Mature Sagwaan Base",
      finish: "Ivory Base coat with 24k Champagne Gold Leafing",
      desc: "Pure luxury formal drawing room setup. Sculpted with fluid hand-carved baroque contours, button-tufted upholstery, and highback regal architecture matching high-end catalogs.",
      image: "https://images.unsplash.com/photo-1634712282287-14ed57b9cc89?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "CRIZMA-04",
      title: "Urban Royal Walnut Dining Suite",
      wood: "Aged Walnut & Engineered Timber Inlays",
      finish: "High-Gloss Polyurethane Protective Glaze",
      desc: "Premium 8-seater luxury showroom dining table setup. Chairs feature clean structural lines accented with rich fabrics, rendering a seamless elite dining experience.",
      image: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "CRIZMA-05",
      title: "Heritage Oak Sculpted Lounge Setup",
      wood: "Premium Royal Oak Timber",
      finish: "Antique Weathered Natural Oak Stain",
      desc: "Exquisite hand-finished lounge lounge configuration boasting raw artisanal textures perfectly mixed with modern high-end upholstery styles.",
      image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "CRIZMA-06",
      title: "Cloud-Tufted Bouclé Masterpiece Suite",
      wood: "Reinforced Solid Hardwood Internal Core",
      finish: "Premium Cream Bouclé Fabric Inlay",
      desc: "The absolute trendsetter of 2026 luxury homes. Minimalist organically curved structural profile lined with premium luxury bouclé texture, creating a serene showroom layout.",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop"
    }
  ];

  const [activeArticle, setActiveArticle] = useState(null);

  return (
    <div className="py-16 relative">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-normal text-wood-dark uppercase tracking-[0.25em]">
          HERITAGE <span className="text-gold-deep">COLLECTIONS</span>
        </h2>
        <p className="text-xs text-terracotta tracking-widest font-mono mt-2 uppercase">
           Karachi's Finest Hand-Sculptured Woodwork
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {premiumHeritageItems.map((article) => (
          <div 
            key={article.id}
            onClick={() => setActiveArticle(article)}
            className="bg-white border border-gold-light/40 rounded-none overflow-hidden shadow-sm hover:shadow-xl hover:border-gold-deep transition-all duration-300 cursor-pointer group flex flex-col justify-between"
          >
            {/* Image Box */}
            <div className="w-full h-[260px] bg-wood-dark/5 overflow-hidden relative">
              <img 
                src={article.image} 
                alt={article.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-95 group-hover:brightness-100"
              />
              <span className="absolute top-3 left-3 bg-wood-dark text-white font-mono text-[9px] font-bold px-2.5 py-1 tracking-wider shadow-sm">
                {article.id}
              </span>
            </div>

            {/* Content Details */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-terracotta font-bold">
                  {article.wood}
                </span>
                <h3 className="text-base font-bold text-wood-dark mt-1 group-hover:text-gold-deep transition-colors line-clamp-1">
                  {article.title}
                </h3>
                <p className="text-xs text-wood-dark/70 mt-2 line-clamp-2 font-light leading-relaxed">
                  {article.desc}
                </p>
              </div>
              
              <div className="mt-4 pt-3 border-t border-gold-light/20 flex justify-between items-center text-[10px] font-mono font-bold text-gold-deep tracking-wider uppercase">
                <span>VIEW EXCLUSIVE FULL DETAILS</span>
                <span>→</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ================= DETAILED ZOOM-VIEW MODAL OVERLAY ================= */}
      {activeArticle && (
        <div className="fixed inset-0 bg-wood-dark/80 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-6 animate-fadeIn">
          <div className="bg-ivory border-2 border-gold-deep max-w-[950px] w-full grid grid-cols-1 md:grid-cols-12 shadow-2xl relative rounded-none max-h-[90vh] md:max-h-[600px] overflow-y-auto md:overflow-hidden">
            
            <button 
              onClick={() => setActiveArticle(null)}
              className="absolute top-4 right-4 z-20 bg-wood-dark text-ivory w-9 h-9 flex items-center justify-center font-mono hover:bg-gold-deep transition-colors text-sm shadow-md"
            >
              ✕
            </button>

            {/* Left Big View */}
            <div className="md:col-span-7 w-full h-[320px] md:h-full bg-zinc-950">
              <img 
                src={activeArticle.image} 
                alt={activeArticle.title} 
                className="w-full h-full object-cover shadow-inner"
              />
            </div>

            {/* Right Panel */}
            <div className="md:col-span-5 p-8 flex flex-col justify-between bg-white border-t-2 md:border-t-0 md:border-l-2 border-gold-light/40">
              <div>
                <span className="text-[10px] font-mono tracking-[0.3em] text-terracotta font-bold uppercase block mb-2">
                   EXCLUSIVE CATALOGUE: {activeArticle.id}
                </span>
                <h3 className="text-2xl font-normal text-wood-dark tracking-tight uppercase border-b border-gold-light/60 pb-3 mb-4 leading-tight">
                  {activeArticle.title}
                </h3>

                <div className="space-y-4 my-5 bg-ivory/30 p-4 border border-gold-light/20">
                  <div>
                    <span className="font-bold uppercase tracking-widest text-wood-dark font-mono block text-[9px] text-terracotta">
                      Core Timber Base
                    </span>
                    <p className="text-wood-dark text-sm italic font-medium mt-0.5">{activeArticle.wood}</p>
                  </div>
                  <div>
                    <span className="font-bold uppercase tracking-widest text-wood-dark font-mono block text-[9px] text-terracotta">
                      Artisanal Finish Layer
                    </span>
                    <p className="text-wood-dark text-sm italic font-medium mt-0.5">{activeArticle.finish}</p>
                  </div>
                </div>

                <div className="mt-5">
                  <span className="font-bold uppercase tracking-widest text-wood-dark font-mono block text-[9px] mb-1">
                    Design Commentary
                  </span>
                  <p className="text-xs md:text-sm text-wood-dark/80 font-light leading-relaxed font-sans text-justify">
                    {activeArticle.desc}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-gold-light/40 flex items-center justify-between gap-4">
                <button 
                  onClick={() => {
                    alert(`Your request for "${activeArticle.title}" has been registered.`);
                    setActiveArticle(null);
                  }}
                  className="w-full bg-wood-dark text-white font-bold px-6 py-3.5 text-xs tracking-widest uppercase hover:bg-gold-deep transition-all shadow-md font-mono"
                >
                  REQUEST SHOWROOM QUOTE
                </button>
              </div>

            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;