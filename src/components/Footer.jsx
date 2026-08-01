import React from 'react';
import { Palette, MapPin, Mail, Phone, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#18181a] text-white border-t border-white/10 pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1 */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <span className="text-2xl font-serif font-bold text-white tracking-tight">
                PRAKASH CHAND
              </span>
            </div>
            <p className="text-xs text-gray-400 font-light leading-relaxed">
              Native artist of Manipur, operating his creative studio in Raipur. Featured in national Delhi exhibitions with original acquisitions up to ₹60,000.
            </p>
          </div>

          {/* Col 2 */}
          <div className="space-y-3">
            <h4 className="archive-stamp text-[#c88f39]">
              STUDIO & CONTACT
            </h4>
            <div className="text-xs text-gray-300 space-y-2">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#c88f39] shrink-0" />
                <span>Civil Lines, Raipur, Chhattisgarh 492001</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#c88f39] shrink-0" />
                <span>prakash.fineart@gmail.com</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#c88f39] shrink-0" />
                <span>+91 98765 43210 (WhatsApp Studio)</span>
              </p>
            </div>
          </div>

          {/* Col 3 */}
          <div className="space-y-3">
            <h4 className="archive-stamp text-[#c88f39]">
              MONOGRAPH SECTIONS
            </h4>
            <ul className="text-xs text-gray-300 space-y-2">
              <li><a href="#gallery" className="hover:text-[#c88f39] transition-colors">Original Canvases & Prints</a></li>
              <li><a href="#delhi-feature" className="hover:text-[#c88f39] transition-colors">Delhi Exhibition Series</a></li>
              <li><a href="#wall" className="hover:text-[#c88f39] transition-colors">3D Room Wall Simulator</a></li>
              <li><a href="#commission" className="hover:text-[#c88f39] transition-colors">Custom Commission Studio</a></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className="space-y-3">
            <h4 className="archive-stamp text-[#c88f39]">
              COLLECTOR PREVIEWS
            </h4>
            <p className="text-xs text-gray-400 font-light">
              Subscribe to receive private previews of new canvases before public exhibition.
            </p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Collector Email..." 
                className="w-full bg-white/10 border border-white/15 rounded-l-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c88f39]"
              />
              <button className="bg-[#c88f39] text-white font-bold text-xs px-4 rounded-r-xl hover:bg-white hover:text-black transition-colors cursor-pointer">
                Join
              </button>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>© {new Date().getFullYear()} Prakash Chand Fine Art. All rights reserved. Manipur & Raipur Studio.</p>
          
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-1 text-[#c88f39] hover:underline cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
