import React, { useState } from 'react';
import { MessageSquare, CheckCircle2 } from 'lucide-react';

export default function CommissionForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'Delhi',
    budget: '₹50,000 - ₹80,000',
    dimensions: '36 x 48 inches (Living Room)',
    theme: 'Manipur Nature & Gold Leaf',
    notes: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    const message = `Hello Prakash Chand! I would like to commission a custom fine art painting:
• Name: ${formData.name}
• City: ${formData.city}
• Budget Range: ${formData.budget}
• Preferred Dimensions: ${formData.dimensions}
• Theme: ${formData.theme}
• Notes: ${formData.notes || 'None'}`;

    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="commission" className="py-28 px-6 lg:px-12 bg-[#f2efe9] text-[#121316] relative border-t border-[#e7e4dc]">
      <div className="max-w-4xl mx-auto space-y-10">
        
        <div className="text-center space-y-3">
          <span className="text-[10px] text-[#737680] font-mono uppercase tracking-widest block">
            BESPOKE STUDIO COMMISSIONS
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif text-[#121316]">
            Commission a <span className="italic text-[#b89248]">Custom Canvas</span>
          </h2>
          <p className="text-[#737680] text-xs sm:text-sm font-light max-w-lg mx-auto">
            Collaborate directly with Prakash Chand to paint a masterwork tailored to your space.
          </p>
        </div>

        {isSubmitted ? (
          <div className="p-8 rounded-2xl bg-white border border-[#b89248] text-center space-y-4 shadow-sm">
            <CheckCircle2 className="w-12 h-12 text-[#b89248] mx-auto" />
            <h3 className="text-2xl font-serif text-[#121316]">Commission Request Sent</h3>
            <p className="text-xs text-[#737680]">
              Direct WhatsApp link launched to connect with Prakash Chand's studio in Raipur.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white border border-[#e7e4dc] p-8 sm:p-12 rounded-3xl space-y-6 shadow-sm">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-[#737680]">Full Name</label>
                <input 
                  type="text" required placeholder="e.g. Vikramaditya Sharma"
                  value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#faf9f6] border border-[#e7e4dc] rounded-xl p-3.5 text-xs text-[#121316] focus:border-[#b89248] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-[#737680]">City / Location</label>
                <input 
                  type="text" required placeholder="e.g. Delhi NCR, Mumbai, Raipur"
                  value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full bg-[#faf9f6] border border-[#e7e4dc] rounded-xl p-3.5 text-xs text-[#121316] focus:border-[#b89248] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-[#737680]">WhatsApp / Phone</label>
                <input 
                  type="tel" required placeholder="+91 98765 43210"
                  value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-[#faf9f6] border border-[#e7e4dc] rounded-xl p-3.5 text-xs text-[#121316] focus:border-[#b89248] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-[#737680]">Email Address</label>
                <input 
                  type="email" required placeholder="name@domain.com"
                  value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#faf9f6] border border-[#e7e4dc] rounded-xl p-3.5 text-xs text-[#121316] focus:border-[#b89248] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-[#b89248]">Target Budget</label>
                <select
                  value={formData.budget} onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="w-full bg-[#faf9f6] border border-[#e7e4dc] rounded-xl p-3 text-xs text-[#121316] focus:border-[#b89248] focus:outline-none"
                >
                  <option value="₹35,000 - ₹50,000">₹35,000 - ₹50,000</option>
                  <option value="₹50,000 - ₹80,000">₹50,000 - ₹80,000 (Recommended)</option>
                  <option value="₹80,000 - ₹1,50,000">₹80,000 - ₹1,50,000 (Statement Piece)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-[#b89248]">Canvas Scale</label>
                <select
                  value={formData.dimensions} onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                  className="w-full bg-[#faf9f6] border border-[#e7e4dc] rounded-xl p-3 text-xs text-[#121316] focus:border-[#b89248] focus:outline-none"
                >
                  <option value="24 x 36 inches">24 x 36 inches</option>
                  <option value="36 x 48 inches (Living Room)">36 x 48 inches (Living Room Standard)</option>
                  <option value="48 x 60 inches (Grand Wall)">48 x 60 inches (Grand Wall)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-[#b89248]">Theme Palette</label>
                <select
                  value={formData.theme} onChange={(e) => setFormData({ ...formData, theme: e.target.value })}
                  className="w-full bg-[#faf9f6] border border-[#e7e4dc] rounded-xl p-3 text-xs text-[#121316] focus:border-[#b89248] focus:outline-none"
                >
                  <option value="Manipur Nature & Gold Leaf">Manipur Nature & 24K Gold Leaf</option>
                  <option value="Terracotta & Embers Abstract">Terracotta & Embers (Raipur)</option>
                  <option value="Delhi Exhibition Expressionism">Delhi Exhibition Expressionism</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-full bg-[#121316] hover:bg-[#b89248] text-white font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" /> Send Direct Studio WhatsApp Request
            </button>

          </form>
        )}

      </div>
    </section>
  );
}
