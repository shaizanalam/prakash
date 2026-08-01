import React from 'react';
import { ARTIST_INFO } from '../data/artworks';
import { BookOpen, Quote } from 'lucide-react';

export default function ArtistStory() {
  return (
    <section id="story" className="py-28 px-6 lg:px-12 bg-[#faf9f6] text-[#121316] relative border-t border-[#e7e4dc]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Studio Image */}
        <div className="lg:col-span-5 relative space-y-4">
          <div className="rounded-2xl overflow-hidden border border-[#e7e4dc] bg-white p-3 shadow-sm">
            <img 
              src="/images/prakash_artist_studio.png" 
              alt="Prakash Chand in Raipur Studio"
              className="w-full h-full object-cover max-h-[480px] rounded-xl"
            />
          </div>
          <div className="flex justify-between items-center text-[10px] font-mono text-[#737680] uppercase tracking-widest px-1">
            <span>Raipur Studio Archive</span>
            <span>Est. 2012</span>
          </div>
        </div>

        {/* Right Monograph Narrative */}
        <div className="lg:col-span-7 space-y-8">
          
          <div className="space-y-3">
            <span className="text-[10px] text-[#737680] font-mono uppercase tracking-widest flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5 text-[#b89248]" /> MONOGRAPH BIOGRAPHY
            </span>
            <h2 className="text-4xl sm:text-6xl font-serif text-[#121316] leading-tight">
              Manipur Roots to <br />
              <span className="italic text-[#b89248]">Raipur Modernism</span>
            </h2>
          </div>

          <p className="text-[#737680] text-base font-light leading-relaxed">
            {ARTIST_INFO.bio}
          </p>

          <div className="p-6 rounded-2xl bg-[#f2efe9] border-l-2 border-[#b89248] space-y-2">
            <Quote className="w-5 h-5 text-[#b89248]" />
            <p className="font-serif italic text-[#121316] text-base">
              "Living in Raipur gives my canvases space and light, while the spirit of Manipur's Loktak lake fills every brushstroke."
            </p>
            <span className="block text-[10px] font-mono text-[#b89248] uppercase tracking-widest mt-2">
              — PRAKASH CHAND
            </span>
          </div>

          {/* Timeline */}
          <div className="space-y-4 pt-2">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#737680]">
              EXHIBITION HISTORY & RECOGNITION
            </h4>
            <div className="space-y-3">
              {ARTIST_INFO.exhibitions.map((ex, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-xl bg-white border border-[#e7e4dc]">
                  <span className="text-xl font-serif text-[#b89248]">{ex.year}</span>
                  <div>
                    <h5 className="text-sm font-semibold text-[#121316]">{ex.title} ({ex.location})</h5>
                    <p className="text-xs text-[#737680] font-light mt-0.5">{ex.result}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
