import React from 'react';
import { Award, ShoppingBag } from 'lucide-react';
import { ARTWORKS } from '../data/artworks';

export default function DelhiFeatureSection({ onAddToCart }) {
  const delhiArtwork = ARTWORKS[0];

  return (
    <section id="delhi-feature" className="py-28 px-6 lg:px-12 bg-[#f2efe9] text-[#121316] relative border-t border-[#e7e4dc]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Column: Artwork Image */}
        <div className="lg:col-span-6 relative">
          <div className="rounded-2xl overflow-hidden border border-[#e7e4dc] bg-white p-3 shadow-sm">
            <img 
              src={delhiArtwork.image} 
              alt={delhiArtwork.title}
              className="w-full h-full object-cover max-h-[500px] rounded-xl"
            />
          </div>
        </div>

        {/* Right Column: Narrative */}
        <div className="lg:col-span-6 space-y-6">
          <div className="text-[10px] text-[#737680] font-mono uppercase tracking-widest flex items-center gap-2">
            <Award className="w-3.5 h-3.5 text-[#b89248]" /> NEW DELHI FINE ART GALLERY SHOWCASE
          </div>

          <h2 className="text-4xl sm:text-5xl font-serif text-[#121316] leading-tight">
            The Delhi Exhibition <br />
            <span className="italic text-[#b89248]">₹60,000 Acclaim</span>
          </h2>

          <p className="text-[#737680] text-base font-light leading-relaxed">
            Exhibited at the New Delhi Fine Art Gallery, <strong className="text-[#121316] font-normal">Golden Horizon of Loktak</strong> captivated collectors with its fusion of Manipur's floating lotus ecosystems and heavy 24K gold leaf impasto. The piece was acquired for ₹60,000 by a private collector.
          </p>

          <div className="p-6 rounded-2xl bg-white border border-[#e7e4dc] space-y-2 font-serif italic text-[#121316] text-sm">
            "{delhiArtwork.audioQuote}"
            <span className="block text-xs font-mono not-italic text-[#b89248] uppercase tracking-widest mt-2">
              — PRAKASH CHAND
            </span>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[#e7e4dc]">
            <div>
              <span className="text-[10px] text-[#737680] block uppercase font-mono">Framed Fine Art Print</span>
              <span className="text-3xl font-serif text-[#121316]">₹{delhiArtwork.printPrice.toLocaleString('en-IN')}</span>
            </div>

            <button
              onClick={() => onAddToCart(delhiArtwork, 'print')}
              className="btn-minimal cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 inline mr-2" /> Order Museum Print
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
