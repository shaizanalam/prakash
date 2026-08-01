import React from 'react';
import { Award, ShoppingBag, Eye, ShieldCheck, Star } from 'lucide-react';
import { ARTIST_INFO, ARTWORKS } from '../data/artworks';

export default function Hero({ onExploreGallery, onOpenWallVisualizer, onOpenCommission }) {
  const delhiShowcase = ARTWORKS[0];

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-20 px-6 lg:px-12 bg-[#faf9f6] text-[#121316]">
      
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Column: Monograph Copy */}
        <div className="lg:col-span-7 space-y-8">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#e7e4dc] bg-[#f2efe9] text-[#737680] text-xs font-mono tracking-widest uppercase">
            <Award className="w-3.5 h-3.5 text-[#b89248]" />
            <span>Delhi Exhibition Showcase • Sold for ₹60,000</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl sm:text-7xl font-serif tracking-tight leading-[1.08] text-[#121316]">
              Prakash Chand <br />
              <span className="italic text-[#b89248]">Fine Art Monograph</span>
            </h1>
            
            <p className="text-[#737680] text-lg sm:text-xl font-light leading-relaxed max-w-xl">
              An architectural exploration of original oil canvases, 24K gold leaf impasto, and botanical fine art. Hailing from Manipur and creating in Raipur.
            </p>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-[#e7e4dc]">
            {ARTIST_INFO.stats.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-3xl font-serif font-light text-[#121316]">
                  {stat.value}
                </div>
                <div className="text-[10px] text-[#737680] uppercase tracking-widest font-mono">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={onExploreGallery}
              className="btn-minimal cursor-pointer flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Explore Catalogue</span>
            </button>

            <button
              onClick={onOpenWallVisualizer}
              className="btn-minimal-outline cursor-pointer flex items-center gap-2"
            >
              <Eye className="w-4 h-4 text-[#b89248]" />
              <span>View in Room</span>
            </button>
          </div>

        </div>

        {/* Right Column: Featured Artwork */}
        <div className="lg:col-span-5 relative">
          <div className="minimal-card rounded-2xl p-4 space-y-4">
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#f2efe9] group">
              <img 
                src={delhiShowcase.image} 
                alt={delhiShowcase.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-300 mb-1">
                  Delhi Exhibition Showcase
                </span>
                <h3 className="text-2xl font-serif text-white">
                  {delhiShowcase.title}
                </h3>
                <p className="text-xs text-gray-300 font-light mt-1">
                  {delhiShowcase.medium} • {delhiShowcase.dimensions}
                </p>
              </div>
            </div>

            <div className="flex justify-between items-center px-2 text-xs text-[#737680]">
              <span>Framed Fine Art Prints from ₹18,500</span>
              <button 
                onClick={onExploreGallery}
                className="text-[#b89248] font-semibold hover:underline"
              >
                Inspect Artwork →
              </button>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}
