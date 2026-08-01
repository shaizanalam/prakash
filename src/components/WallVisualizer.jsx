import React, { useState } from 'react';
import { ARTWORKS } from '../data/artworks';
import { ShoppingBag, Check } from 'lucide-react';

export default function WallVisualizer({ activeArtwork, onAddToCart }) {
  const [selectedArt, setSelectedArt] = useState(activeArtwork || ARTWORKS[0]);
  const [wallColor, setWallColor] = useState('room-wall-linen');

  const wallColors = [
    { id: 'room-wall-linen', name: 'Archival Linen', bg: 'bg-[#eae6dc]' },
    { id: 'room-wall-charcoal', name: 'Quiet Charcoal', bg: 'bg-[#18181a]' },
    { id: 'room-wall-emerald', name: 'Loktak Emerald', bg: 'bg-[#1d4e43]' },
    { id: 'room-wall-terracotta', name: 'Raipur Terracotta', bg: 'bg-[#9e4429]' },
  ];

  return (
    <section id="wall" className="py-28 px-6 lg:px-12 bg-[#f2efe9] text-[#121316] relative border-t border-[#e7e4dc]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-[10px] text-[#737680] font-mono uppercase tracking-widest block">
            ROOM VISUALIZER
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif text-[#121316]">
            Interactive <span className="italic text-[#b89248]">Room Wall</span> Simulator
          </h2>
          <p className="text-[#737680] text-xs sm:text-sm font-light">
            Test how Prakash Chand's original canvases fit into living room and gallery space wall settings.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-4 bg-white border border-[#e7e4dc] rounded-2xl p-6 space-y-6">
            
            <div className="space-y-2">
              <label className="text-xs uppercase font-mono text-[#b89248] tracking-widest block">
                1. Select Painting
              </label>
              <select 
                value={selectedArt.id}
                onChange={(e) => {
                  const art = ARTWORKS.find(a => a.id === e.target.value);
                  if (art) setSelectedArt(art);
                }}
                className="w-full bg-[#faf9f6] border border-[#e7e4dc] rounded-xl p-3 text-xs text-[#121316] focus:outline-none focus:border-[#b89248] font-serif text-sm"
              >
                {ARTWORKS.map(art => (
                  <option key={art.id} value={art.id}>
                    {art.title} ({art.dimensions}) - ₹{art.price.toLocaleString('en-IN')}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-3">
              <label className="text-xs uppercase font-mono text-[#b89248] tracking-widest block">
                2. Living Room Wall Finish
              </label>
              <div className="grid grid-cols-4 gap-2">
                {wallColors.map(wc => (
                  <button
                    key={wc.id}
                    onClick={() => setWallColor(wc.id)}
                    title={wc.name}
                    className={`h-10 rounded-xl ${wc.bg} border transition-transform cursor-pointer flex items-center justify-center ${
                      wallColor === wc.id ? 'border-[#b89248] scale-105 shadow-sm' : 'border-transparent opacity-80'
                    }`}
                  >
                    {wallColor === wc.id && <Check className={`w-4 h-4 ${wc.id === 'room-wall-linen' ? 'text-black' : 'text-white'}`} />}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#e7e4dc] space-y-3">
              <div className="flex justify-between items-baseline">
                <span className="font-serif text-lg text-[#121316]">{selectedArt.title}</span>
                <span className="font-serif text-[#b89248] font-semibold text-xl">₹{selectedArt.price.toLocaleString('en-IN')}</span>
              </div>

              <button
                onClick={() => onAddToCart(selectedArt, 'original')}
                className="w-full py-3 rounded-full bg-[#121316] hover:bg-[#b89248] text-white font-semibold text-xs uppercase tracking-widest cursor-pointer transition-colors"
              >
                <ShoppingBag className="w-4 h-4 inline mr-1" /> Add Artwork to Cart
              </button>
            </div>

          </div>

          <div className="lg:col-span-8">
            <div className={`relative min-h-[460px] sm:min-h-[520px] rounded-2xl ${wallColor} border border-[#e7e4dc] p-8 sm:p-12 flex items-center justify-center transition-colors duration-500 shadow-sm overflow-hidden`}>
              
              <div className="relative z-10 max-w-sm sm:max-w-md">
                <div className="rounded-lg overflow-hidden border-[10px] border-[#b89248] shadow-2xl">
                  <img 
                    src={selectedArt.image} 
                    alt={selectedArt.title}
                    className="w-full max-h-[380px] object-cover"
                  />
                </div>

                <div className="mt-4 text-center">
                  <span className="inline-block bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs text-[#121316] font-serif border border-[#e7e4dc]">
                    "{selectedArt.title}" • {selectedArt.dimensions}
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
