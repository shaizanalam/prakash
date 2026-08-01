import React, { useState } from 'react';
import { ARTWORKS } from '../data/artworks';
import { ShoppingBag, Eye, Search } from 'lucide-react';

export default function Gallery({ onSelectArtwork, onQuickWallView, onAddToCart }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Delhi Exhibition', 'Manipur Heritage', 'Raipur Contemporary'];

  const filteredArtworks = ARTWORKS.filter(art => {
    const matchesCategory = selectedCategory === 'All' || art.category === selectedCategory;
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.medium.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="gallery" className="py-28 px-6 lg:px-12 bg-[#faf9f6] text-[#121316] relative border-t border-[#e7e4dc]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#e7e4dc] pb-8">
          <div>
            <span className="text-[10px] text-[#737680] font-mono tracking-widest uppercase block mb-2">
              CURATED CATALOGUE
            </span>
            <h2 className="text-4xl sm:text-6xl font-serif text-[#121316]">
              Original Canvas <span className="italic text-[#b89248]">Collection</span>
            </h2>
            <p className="text-[#737680] font-light text-sm sm:text-base mt-2 max-w-xl">
              Original canvases and museum prints packaged with personally signed Certificates of Authenticity.
            </p>
          </div>

          <div className="w-full md:w-72 relative">
            <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-[#737680]" />
            <input 
              type="text"
              placeholder="Search title, medium..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#e7e4dc] rounded-full pl-10 pr-4 py-2.5 text-xs text-[#121316] focus:border-[#b89248] focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-mono uppercase tracking-widest transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#121316] text-white font-semibold'
                  : 'bg-white border border-[#e7e4dc] text-[#737680] hover:text-[#121316]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArtworks.map((art) => (
            <div 
              key={art.id}
              className="minimal-card rounded-2xl overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[4/3] bg-[#f2efe9] overflow-hidden">
                  <img 
                    src={art.image} 
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  <div className="absolute top-3 left-3 bg-[#121316] text-white text-[9px] uppercase tracking-widest px-3 py-1 rounded-full font-mono">
                    {art.category}
                  </div>

                  <div className="absolute inset-0 bg-[#121316]/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 p-4">
                    <button
                      onClick={() => onSelectArtwork(art)}
                      className="px-4 py-2 rounded-full bg-[#b89248] text-white text-xs font-bold flex items-center gap-1.5 hover:bg-white hover:text-black transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" /> Inspect 3D
                    </button>
                    <button
                      onClick={() => onQuickWallView(art)}
                      className="px-4 py-2 rounded-full bg-white text-[#121316] text-xs font-bold hover:bg-[#b89248] hover:text-white transition-colors"
                    >
                      View in Room
                    </button>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <span className="text-[10px] text-[#737680] font-mono tracking-widest">
                    {art.dimensions} • {art.year}
                  </span>

                  <h3 className="text-2xl font-serif text-[#121316] group-hover:text-[#b89248] transition-colors">
                    {art.title}
                  </h3>

                  <p className="text-xs text-[#737680] font-light italic">
                    {art.medium}
                  </p>

                  <p className="text-xs text-[#737680] font-light line-clamp-2 leading-relaxed">
                    {art.story}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-[#e7e4dc] mt-4 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#737680] uppercase tracking-widest block font-mono">Original Canvas</span>
                  <span className="text-2xl font-serif text-[#121316]">
                    ₹{art.price.toLocaleString('en-IN')}
                  </span>
                </div>

                <button
                  onClick={() => onAddToCart(art, art.originalAvailable ? 'original' : 'print')}
                  className="px-5 py-2.5 rounded-full bg-[#121316] hover:bg-[#b89248] text-white text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5 inline mr-1" /> Add
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
