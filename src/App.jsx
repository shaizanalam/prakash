import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import Header from './components/Header';
import Hero from './components/Hero';
import DelhiFeatureSection from './components/DelhiFeatureSection';
import Gallery from './components/Gallery';
import WallVisualizer from './components/WallVisualizer';
import ArtworkModal from './components/ArtworkModal';
import ArtistStory from './components/ArtistStory';
import CommissionForm from './components/CommissionForm';
import CollectorReviews from './components/CollectorReviews';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import ParallaxCanvasContainer from './components/ParallaxCanvasContainer';
import { ARTWORKS } from './data/artworks';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [inspectArtwork, setInspectArtwork] = useState(null);
  const [wallArtwork, setWallArtwork] = useState(ARTWORKS[0]);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Initialize Lenis Smooth Parallax Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function onScroll() {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = Math.min(1, Math.max(0, window.scrollY / totalScroll));
        setScrollProgress(progress);
      }
    }

    lenis.on('scroll', onScroll);

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Cart Management
  const handleAddToCart = (artwork, type = 'original') => {
    setCartItems(prev => {
      const existingIdx = prev.findIndex(item => item.id === artwork.id && item.type === type);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      } else {
        return [...prev, { ...artwork, type, quantity: 1 }];
      }
    });
    setIsCartOpen(true);
  };

  const handleRemoveItem = (index) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleQuickWallView = (artwork) => {
    setWallArtwork(artwork);
    setActiveSection('wall');
    const wallEl = document.getElementById('wall');
    if (wallEl) wallEl.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f9f7f2] text-[#141416] font-sans selection:bg-[#c88f39] selection:text-white relative">
      
      {/* Background Parallax Scroll Accent Layer */}
      <ParallaxCanvasContainer scrollProgress={scrollProgress} />

      {/* Floating Light Minimalist Header */}
      <Header 
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Hero Opening Monograph */}
      <Hero 
        onExploreGallery={() => {
          setActiveSection('gallery');
          const el = document.getElementById('gallery');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenWallVisualizer={() => {
          setActiveSection('wall');
          const el = document.getElementById('wall');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenCommission={() => {
          setActiveSection('commission');
          const el = document.getElementById('commission');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Color-Blocked Delhi Exhibition ₹60,000 Milestone Section */}
      <DelhiFeatureSection 
        onAddToCart={handleAddToCart}
      />

      {/* Minimal Vintage Fine Art Catalogue */}
      <Gallery 
        onSelectArtwork={(art) => setInspectArtwork(art)}
        onQuickWallView={handleQuickWallView}
        onAddToCart={handleAddToCart}
      />

      {/* Interactive Living Room Wall Visualizer */}
      <WallVisualizer 
        activeArtwork={wallArtwork}
        onAddToCart={handleAddToCart}
      />

      {/* Archival Monograph Journey */}
      <ArtistStory />

      {/* Bespoke Commission Request Form */}
      <CommissionForm />

      {/* Verified Collector Reviews */}
      <CollectorReviews />

      {/* Studio Footer */}
      <Footer />

      {/* Artwork Detail Inspector Modal */}
      {inspectArtwork && (
        <ArtworkModal 
          artwork={inspectArtwork}
          onClose={() => setInspectArtwork(null)}
          onAddToCart={handleAddToCart}
          onOpenWallView={handleQuickWallView}
        />
      )}

      {/* E-Commerce Shopping Cart Drawer */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

    </div>
  );
}
