import React from 'react';

function Contact() {
  return (
    <div className="py-16 max-w-[480px] mx-auto">
      <h2 className="text-3xl font-normal text-wood-dark uppercase tracking-[0.2em] text-center mb-10">THE <span className="text-gold-deep">CONCIERGE</span></h2>
      <form onSubmit={(e) => e.preventDefault()} className="space-y-5 bg-white p-8 border border-gold-light/40 shadow-md">
        <div>
          <label className="block text-[10px] tracking-[0.2em] text-wood-dark uppercase font-bold mb-2">Patron Identity (Name)</label>
          <input type="text" className="w-full bg-ivory border border-gold-light/60 p-3 text-xs focus:outline-none focus:border-gold-deep" placeholder="M. Ali Jinnah" />
        </div>
        <div>
          <label className="block text-[10px] tracking-[0.2em] text-wood-dark uppercase font-bold mb-2">Showroom Consultation Point</label>
          <select className="w-full bg-ivory border border-gold-light/60 p-3 text-xs focus:outline-none focus:border-gold-deep text-wood-dark">
            <option>Nursery Main Showroom, Karachi</option>
            <option>Arambagh Classical Atelier, Karachi</option>
          </select>
        </div>
        <button className="w-full bg-wood-dark text-white font-bold py-3.5 text-xs tracking-widest uppercase hover:bg-gold-deep transition-colors shadow">
          BOOK PRIVATE VIEWING
        </button>
      </form>
    </div>
  );
}

export default Contact;