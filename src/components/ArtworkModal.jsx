import React, { useState } from 'react';
import { X, Volume2, ShieldCheck, ShoppingBag, Eye, Award, CheckCircle, Sparkles, Play, Pause, Rotate3d } from 'lucide-react';
import ThreeArtCanvas from './ThreeArtCanvas';

export default function ArtworkModal({ artwork, onClose, onAddToCart, onOpenWallView }) {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [purchaseType, setPurchaseType] = useState(artwork?.originalAvailable ? 'original' : 'print');
  const [viewMode, setViewMode] = useState('3d'); // '3d' | '2d'

  if (!artwork) return null;

  const currentPrice = purchaseType === 'original' && artwork.originalAvailable 
    ? artwork.price 
    : artwork.printPrice;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md overflow-y-auto">
      
      {/* Modal Card Container */}
      <div className="relative w-full max-w-5xl rounded-2xl bg-zinc-900 border border-amber-500/30 overflow-hidden shadow-2xl my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 text-gray-300 hover:text-white hover:bg-black transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Column: Interactive 3D WebGL Canvas Inspector */}
          <div className="lg:col-span-7 bg-zinc-950 p-6 flex flex-col justify-between relative min-h-[420px] sm:min-h-[520px]">
            
            {/* View Mode Switcher */}
            <div className="flex items-center justify-between mb-4 z-10">
              <span className="text-xs text-amber-400 font-semibold uppercase tracking-widest flex items-center gap-1.5">
                <Rotate3d className="w-4 h-4" /> 3D WebGL Canvas View
              </span>

              <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-full p-1 text-xs">
                <button
                  onClick={() => setViewMode('3d')}
                  className={`px-3 py-1 rounded-full transition-colors ${viewMode === '3d' ? 'bg-amber-500 text-black font-bold' : 'text-gray-400 hover:text-white'}`}
                >
                  3D View
                </button>
                <button
                  onClick={() => setViewMode('2d')}
                  className={`px-3 py-1 rounded-full transition-colors ${viewMode === '2d' ? 'bg-amber-500 text-black font-bold' : 'text-gray-400 hover:text-white'}`}
                >
                  Flat View
                </button>
              </div>
            </div>

            {/* Canvas Stage */}
            <div className="relative flex-1 flex items-center justify-center">
              {viewMode === '3d' ? (
                <ThreeArtCanvas 
                  imageUrl={artwork.image}
                  title={artwork.title}
                  frameStyle="gold"
                  aspect={1.33}
                />
              ) : (
                <img 
                  src={artwork.image} 
                  alt={artwork.title}
                  className="max-h-[400px] object-contain rounded-lg shadow-2xl"
                />
              )}
            </div>

            {/* Audio Voice Note Simulator */}
            <div className="w-full mt-4 bg-amber-500/10 border border-amber-500/30 rounded-xl p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                  className="w-9 h-9 rounded-full bg-amber-500 text-black flex items-center justify-center font-bold hover:scale-105 transition-transform"
                >
                  {isPlayingAudio ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>
                <div>
                  <h4 className="text-[11px] font-semibold text-amber-300 uppercase tracking-wider">
                    Artist Voice Note ({artwork.audioNoteDuration})
                  </h4>
                  <p className="text-xs text-gray-300 italic font-serif">
                    "{artwork.audioQuote}"
                  </p>
                </div>
              </div>
              <Volume2 className={`w-5 h-5 ${isPlayingAudio ? 'text-amber-400 animate-pulse' : 'text-gray-500'}`} />
            </div>

          </div>

          {/* Right Column: Complete Details & Acquisition Form */}
          <div className="lg:col-span-5 p-6 sm:p-8 space-y-6 flex flex-col justify-between">
            
            <div className="space-y-4">
              
              {/* Category & Status */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-sans text-amber-400 font-bold uppercase tracking-widest">
                  {artwork.category}
                </span>
                <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 font-medium">
                  {artwork.status}
                </span>
              </div>

              {/* Title & Medium */}
              <div>
                <h3 className="text-3xl font-serif font-bold text-white leading-tight">
                  {artwork.title}
                </h3>
                <p className="text-xs text-amber-300/80 font-sans mt-1">
                  {artwork.subtitle}
                </p>
              </div>

              {/* Story */}
              <p className="text-xs text-gray-300 leading-relaxed font-light">
                {artwork.story}
              </p>

              {/* Artwork Specifications Table */}
              <div className="bg-zinc-950/80 rounded-xl p-4 border border-zinc-800 space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-zinc-800">
                  <span className="text-gray-400">Medium</span>
                  <span className="text-white font-medium">{artwork.medium}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-zinc-800">
                  <span className="text-gray-400">Dimensions</span>
                  <span className="text-white font-medium">{artwork.dimensions}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-zinc-800">
                  <span className="text-gray-400">Year Created</span>
                  <span className="text-white font-medium">{artwork.year}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-gray-400">Authenticity Certificate</span>
                  <span className="text-amber-400 font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 inline" /> Signed by Prakash
                  </span>
                </div>
              </div>

              {/* Format Selection (Original Canvas vs Fine Art Print) */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">
                  Select Format:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setPurchaseType('original')}
                    disabled={!artwork.originalAvailable}
                    className={`p-3 rounded-xl border text-left text-xs font-medium transition-all ${
                      purchaseType === 'original' && artwork.originalAvailable
                        ? 'border-amber-400 bg-amber-500/10 text-amber-200 font-bold'
                        : artwork.originalAvailable
                          ? 'border-zinc-800 bg-zinc-950 text-gray-400'
                          : 'border-zinc-800 bg-zinc-950/40 text-gray-600 cursor-not-allowed line-through'
                    }`}
                  >
                    <div className="font-bold">Original Canvas</div>
                    <div className="text-[11px] text-amber-400 font-serif">₹{artwork.price.toLocaleString('en-IN')}</div>
                  </button>

                  <button
                    onClick={() => setPurchaseType('print')}
                    className={`p-3 rounded-xl border text-left text-xs font-medium transition-all ${
                      purchaseType === 'print' || !artwork.originalAvailable
                        ? 'border-amber-400 bg-amber-500/10 text-amber-200 font-bold'
                        : 'border-zinc-800 bg-zinc-950 text-gray-400'
                    }`}
                  >
                    <div className="font-bold">Framed Print</div>
                    <div className="text-[11px] text-amber-400 font-serif">₹{artwork.printPrice.toLocaleString('en-IN')}</div>
                  </button>
                </div>
              </div>

            </div>

            {/* Price & Action Buttons */}
            <div className="space-y-3 pt-4 border-t border-zinc-800">
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-gray-400">Total Investment</span>
                <span className="text-3xl font-serif font-bold text-amber-400">
                  ₹{currentPrice.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    onAddToCart(artwork, purchaseType);
                    onClose();
                  }}
                  className="flex-1 py-3.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" /> Add to Cart
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onOpenWallView(artwork);
                  }}
                  className="px-4 py-3.5 rounded-full bg-zinc-950 border border-amber-500/30 text-amber-300 text-xs font-semibold hover:border-amber-400 transition-colors"
                >
                  View on Wall
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
