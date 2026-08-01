import React from 'react';
import { ShoppingBag } from 'lucide-react';

export default function Header({ cartCount, onOpenCart, activeSection, setActiveSection }) {
  const navItems = [
    { id: 'hero', label: 'Monograph' },
    { id: 'delhi-feature', label: 'Delhi Exhibition' },
    { id: 'gallery', label: 'Catalogue' },
    { id: 'wall', label: 'View in Room' },
    { id: 'story', label: 'Journey' },
    { id: 'commission', label: 'Commission' },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#faf9f6]/90 backdrop-blur-md border-b border-[#e7e4dc]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div 
            onClick={() => {
              setActiveSection('hero');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="cursor-pointer group flex items-baseline gap-2"
          >
            <span className="text-2xl font-serif tracking-tight font-light text-[#121316] group-hover:text-[#b89248] transition-colors">
              PRAKASH CHAND
            </span>
            <span className="text-[10px] tracking-widest uppercase text-[#737680] font-mono hidden sm:inline">
              FINE ART
            </span>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  const el = document.getElementById(item.id);
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`text-xs tracking-widest uppercase transition-colors relative py-1 cursor-pointer ${
                  activeSection === item.id 
                    ? 'text-[#b89248] font-semibold' 
                    : 'text-[#737680] hover:text-[#121316]'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#b89248]"></span>
                )}
              </button>
            ))}
          </nav>

          {/* Cart Trigger */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 rounded-full border border-[#e7e4dc] text-[#121316] hover:bg-[#121316] hover:text-white transition-all cursor-pointer flex items-center justify-center"
            aria-label="Cart"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#b89248] text-white font-bold text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

        </div>
      </div>
    </header>
  );
}
