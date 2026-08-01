import React, { useEffect, useRef } from 'react';

export default function ParallaxCanvasContainer({ scrollProgress = 0 }) {
  const layerRef = useRef(null);

  return (
    <div 
      ref={layerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* Floating Parallax Background Accents */}
      <div 
        className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-[#c88f39]/5 filter blur-3xl transition-transform duration-700 pointer-events-none"
        style={{ transform: `translateY(${scrollProgress * 200}px)` }}
      />
      <div 
        className="absolute top-1/2 -right-20 w-96 h-96 rounded-full bg-[#9e4429]/5 filter blur-3xl transition-transform duration-700 pointer-events-none"
        style={{ transform: `translateY(-${scrollProgress * 150}px)` }}
      />
      <div 
        className="absolute bottom-10 left-1/3 w-96 h-96 rounded-full bg-[#1d4e43]/5 filter blur-3xl transition-transform duration-700 pointer-events-none"
        style={{ transform: `translateY(${scrollProgress * 100}px)` }}
      />
    </div>
  );
}
