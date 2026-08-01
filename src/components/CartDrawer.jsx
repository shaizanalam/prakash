import React, { useState } from 'react';
import { X, Trash2, ShieldCheck, ShoppingBag, ArrowRight, CheckCircle2, CreditCard } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onClearCart }) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const [customerDetails, setCustomerDetails] = useState({
    name: '',
    phone: '',
    address: '',
    city: 'Delhi',
    notes: ''
  });

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => {
    const price = item.type === 'original' ? item.price : item.printPrice;
    return acc + price * item.quantity;
  }, 0);

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    
    try {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    } catch(e) {}

    setCheckoutSuccess(true);

    const orderList = cartItems.map(i => 
      `• ${i.title} (${i.type === 'original' ? 'Original Canvas' : 'Framed Print'}) - ₹${(i.type === 'original' ? i.price : i.printPrice).toLocaleString('en-IN')}`
    ).join('\n');

    const whatsappText = `Art Order Inquiry - Prakash Chand Fine Art:
Name: ${customerDetails.name}
Phone: ${customerDetails.phone}
Address: ${customerDetails.address}, ${customerDetails.city}

Cart Items:
${orderList}

Total Amount: ₹${subtotal.toLocaleString('en-IN')}
Shipping: Free Insured Express`;

    setTimeout(() => {
      window.open(`https://wa.me/919876543210?text=${encodeURIComponent(whatsappText)}`, '_blank');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-sm flex justify-end">
      
      <div className="w-full max-w-md bg-[#f9f7f2] border-l border-[#141416]/15 text-[#141416] flex flex-col h-full shadow-2xl relative">
        
        {/* Header */}
        <div className="p-6 border-b border-[#141416]/10 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#c88f39]" />
            <h3 className="text-xl font-serif font-bold text-[#141416]">Your Art Collection</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-full text-[#6e717c] hover:text-[#141416] hover:bg-[#f3efe6] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {checkoutSuccess ? (
          <div className="p-8 text-center space-y-4 my-auto">
            <CheckCircle2 className="w-16 h-16 text-[#c88f39] mx-auto animate-bounce" />
            <h4 className="text-2xl font-serif font-bold text-[#141416]">Order Inquiry Sent!</h4>
            <p className="text-xs text-[#6e717c]">
              Thank you {customerDetails.name}! Direct WhatsApp link launched to connect with Prakash Chand's gallery manager.
            </p>
            <button 
              onClick={() => {
                setCheckoutSuccess(false);
                setIsCheckingOut(false);
                onClearCart();
                onClose();
              }}
              className="px-6 py-2.5 rounded-full bg-[#141416] text-white font-bold text-xs uppercase tracking-widest"
            >
              Continue Browsing
            </button>
          </div>
        ) : isCheckingOut ? (
          <form onSubmit={handleCheckoutSubmit} className="p-6 flex-1 overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#141416]/10">
              <h4 className="archive-stamp text-[#c88f39]">Delivery Details</h4>
              <button 
                type="button"
                onClick={() => setIsCheckingOut(false)}
                className="text-xs text-[#6e717c] hover:underline"
              >
                ← Back to Cart
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="archive-stamp text-[10px]">Full Name</label>
                <input 
                  type="text" required placeholder="e.g. Ramesh Kumar"
                  value={customerDetails.name}
                  onChange={(e) => setCustomerDetails({ ...customerDetails, name: e.target.value })}
                  className="w-full bg-white border border-[#141416]/15 rounded-xl p-3 text-xs text-[#141416] focus:border-[#c88f39] focus:outline-none mt-1"
                />
              </div>

              <div>
                <label className="archive-stamp text-[10px]">WhatsApp Number</label>
                <input 
                  type="tel" required placeholder="+91 98765 43210"
                  value={customerDetails.phone}
                  onChange={(e) => setCustomerDetails({ ...customerDetails, phone: e.target.value })}
                  className="w-full bg-white border border-[#141416]/15 rounded-xl p-3 text-xs text-[#141416] focus:border-[#c88f39] focus:outline-none mt-1"
                />
              </div>

              <div>
                <label className="archive-stamp text-[10px]">Delivery Address</label>
                <textarea 
                  rows={2} required placeholder="Street, Apartment, City, Pincode"
                  value={customerDetails.address}
                  onChange={(e) => setCustomerDetails({ ...customerDetails, address: e.target.value })}
                  className="w-full bg-white border border-[#141416]/15 rounded-xl p-3 text-xs text-[#141416] focus:border-[#c88f39] focus:outline-none mt-1"
                ></textarea>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#141416]/10 text-xs space-y-1">
              <div className="flex justify-between font-bold text-[#141416]">
                <span>Total Amount:</span>
                <span className="text-[#c88f39]">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <p className="text-[11px] text-[#6e717c]">Includes Signed Certificate of Authenticity & Free Shipping.</p>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-full bg-[#141416] hover:bg-[#c88f39] text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
            >
              <CreditCard className="w-4 h-4" /> Confirm Order via WhatsApp
            </button>
          </form>
        ) : (
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="py-20 text-center space-y-3">
                <ShoppingBag className="w-12 h-12 text-[#6e717c] mx-auto" />
                <p className="text-sm text-[#6e717c] font-light">Your shopping cart is empty.</p>
              </div>
            ) : (
              cartItems.map((item, idx) => {
                const itemPrice = item.type === 'original' ? item.price : item.printPrice;
                return (
                  <div key={idx} className="flex gap-4 p-3 rounded-xl bg-white border border-[#141416]/10 items-center">
                    <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded-lg" />
                    <div className="flex-1 space-y-1">
                      <h4 className="text-sm font-serif font-bold text-[#141416]">{item.title}</h4>
                      <p className="text-[11px] text-[#c88f39] font-medium">
                        {item.type === 'original' ? 'Original Canvas' : 'Framed Print'}
                      </p>
                      <span className="text-xs font-serif font-bold text-[#141416] block">
                        ₹{itemPrice.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <button 
                      onClick={() => onRemoveItem(idx)}
                      className="p-1.5 text-[#6e717c] hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Footer Summary */}
        {!isCheckingOut && !checkoutSuccess && cartItems.length > 0 && (
          <div className="p-6 border-t border-[#141416]/10 bg-white space-y-4">
            <div className="space-y-1.5 text-xs text-[#141416]">
              <div className="flex justify-between">
                <span className="font-medium">Subtotal</span>
                <span className="font-serif font-bold text-[#c88f39] text-lg">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-[#6e717c]">
                <span>Transit Insurance</span>
                <span className="text-emerald-600 font-bold">FREE</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] text-[#6e717c] bg-[#f9f7f2] p-2.5 rounded-lg border border-[#141416]/10">
              <ShieldCheck className="w-4 h-4 text-[#c88f39] shrink-0" />
              <span>Includes signed Certificate of Authenticity by Prakash Chand.</span>
            </div>

            <button
              onClick={() => setIsCheckingOut(true)}
              className="w-full py-4 rounded-full bg-[#141416] hover:bg-[#c88f39] text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <span>Proceed to Collector Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>

    </div>
  );
}
