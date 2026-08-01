import React from 'react';
import { Star, Quote, ShieldCheck } from 'lucide-react';

export default function CollectorReviews() {
  const reviews = [
    {
      name: "Siddharth Oberoi",
      role: "Art Collector & Interior Consultant",
      location: "New Delhi",
      quote: "Acquired Prakash's showcase painting at the Delhi Art Expo for ₹60,000. The way he merges 24K gold leaf with Loktak Lake's floating biomass textures is breathtaking. It is the pride of our living room in Vasant Vihar.",
      artwork: "Golden Horizon of Loktak",
      rating: 5
    },
    {
      name: "Meenakshi Sundaram",
      role: "Corporate Art Patron",
      location: "Mumbai",
      quote: "Ordered 'Mystic Echoes of Manipur' directly from his website. The painting arrived in museum-grade packaging with a signed certificate. The violet and emerald mountain mists bring such serene energy.",
      artwork: "Mystic Echoes of Manipur",
      rating: 5
    },
    {
      name: "Anand & Priya Verma",
      role: "Home Owners",
      location: "Raipur",
      quote: "We commissioned a custom 48x60 inch terracotta statement piece for our double-height hall in Raipur. Working with Prakash Chand was an absolute joy—he truly understands space and emotion.",
      artwork: "Custom Terracotta Symphony",
      rating: 5
    }
  ];

  return (
    <section className="py-28 px-6 lg:px-12 bg-[#f9f7f2] text-[#141416] relative border-t border-[#141416]/10">
      <div className="max-w-7xl mx-auto space-y-12">
        
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="archive-stamp flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#c88f39]" /> VERIFIED COLLECTOR TESTIMONIALS
          </span>
          <h2 className="text-4xl font-serif font-bold text-[#141416]">
            Trusted by Patrons in <span className="italic text-[#c88f39]">Delhi, Mumbai & Raipur</span>
          </h2>
          <p className="text-[#6e717c] text-xs sm:text-sm font-light">
            Read what collectors and art consultants say about Prakash Chand's original canvases and exhibition works.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div 
              key={idx}
              className="vintage-card p-8 rounded-2xl flex flex-col justify-between space-y-6 relative"
            >
              <Quote className="w-8 h-8 text-[#c88f39]/20 absolute top-6 right-6 pointer-events-none" />

              <div className="space-y-4">
                <div className="flex gap-1 text-[#c88f39]">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#c88f39]" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-[#141416]/80 italic font-serif leading-relaxed">
                  "{rev.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#141416]/10">
                <h4 className="text-sm font-bold text-[#141416]">{rev.name}</h4>
                <p className="text-xs text-[#c88f39] font-medium">{rev.role} • {rev.location}</p>
                <span className="text-[11px] text-[#6e717c] mt-1 block">Acquired: {rev.artwork}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
