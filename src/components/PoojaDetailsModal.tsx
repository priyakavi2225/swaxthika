import React, { useState } from 'react';
import { PoojaSet } from '../types';
import { X, CheckCircle2, Sparkles, Plus, Minus, Info, ShoppingBag } from 'lucide-react';

interface PoojaDetailsModalProps {
  poojaSet: PoojaSet | null;
  qty: number;
  onUpdateQty: (delta: number) => void;
  onClose: () => void;
  onBuy?: () => void;
}

export const PoojaDetailsModal: React.FC<PoojaDetailsModalProps> = ({
  poojaSet,
  qty,
  onUpdateQty,
  onClose,
  onBuy
}) => {
  const [showConfirm, setShowConfirm] = useState(false);

  if (!poojaSet) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center animate-fadeIn p-0">
      <div className="bg-[#FBF4E7] w-full h-full md:flex text-[#3B2A22] relative overflow-hidden">
        
        {/* Left Side: Full Image */}
        <div className="relative w-full md:w-1/2 lg:w-2/5 h-64 md:h-full bg-[#3B2A22] shrink-0">
          <img 
            src={poojaSet.image} 
            alt={poojaSet.title}
            onError={(e) => {
              e.currentTarget.src = 'https://images.unsplash.com/photo-1609342124318-7b99c0d7506c?q=80&w=800&auto=format&fit=crop';
            }}
            className="w-full h-full object-cover"
          />

          {/* Mobile Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 md:hidden bg-black/60 hover:bg-black/90 text-white p-2 rounded-full border border-white/20 transition-all z-10 shadow-lg"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 md:bottom-10 left-6 md:left-10 right-6 text-white space-y-2 drop-shadow-md">
            <span className="bg-[#5C1A1A] text-white text-[10px] md:text-xs font-bold px-3 py-1 rounded uppercase tracking-wider inline-block shadow-sm">
              {poojaSet.category}
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-5xl text-[#FBF4E7] leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              {poojaSet.title}
            </h2>
            <div className="flex items-center space-x-2 text-white/90 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
              <Sparkles className="w-5 h-5 text-[#C79A3B]" />
              <span className="font-bold text-lg md:text-xl text-[#C79A3B]">₹{poojaSet.price}</span>
            </div>
          </div>
        </div>

        {/* Right Side: Scrollable Details */}
        <div className="w-full md:w-1/2 lg:w-3/5 h-[calc(100%-16rem)] md:h-full flex flex-col relative">
          
          {/* Desktop Close Button */}
          <button
            onClick={onClose}
            className="hidden md:flex absolute top-6 right-6 bg-white hover:bg-gray-100 text-[#3B2A22] p-2.5 rounded-full shadow-md transition-all z-10 border border-[#C79A3B]/30"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Scrollable Content Area */}
          <div className="p-6 md:p-8 lg:p-12 overflow-y-auto flex-1 space-y-8 md:space-y-10 custom-scrollbar">
            
            {/* Description */}
            <div className="space-y-4 bg-white p-6 md:p-8 rounded-xl border border-[#C79A3B]/30 shadow-sm">
              <h3 className="font-heading font-bold text-lg md:text-xl text-[#5C1A1A] flex items-center space-x-2 border-b border-[#C79A3B]/20 pb-3">
                <Info className="w-5 h-5 text-[#A6231A]" />
                <span>Product Details & Significance</span>
              </h3>
              <p className="text-sm md:text-base text-[#6E655D] leading-relaxed">
                {poojaSet.description}
              </p>
            </div>

            {/* Pack Contents */}
            <div className="space-y-4 bg-[#FBF4E7] p-6 md:p-8 rounded-xl border border-[#C79A3B]/30 shadow-sm">
              <h3 className="font-heading font-bold text-lg md:text-xl text-[#5C1A1A] flex items-center space-x-2 border-b border-[#C79A3B]/20 pb-3">
                <CheckCircle2 className="w-5 h-5 text-[#A6231A]" />
                <span>What's Included in the Kit</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(poojaSet.includedItems || []).map((item, idx) => (
                  <div key={idx} className="bg-white p-3.5 rounded-lg border border-[#C79A3B]/20 flex items-center space-x-2 shadow-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#3E7B4F] shrink-0" />
                    <span className="font-semibold text-sm text-[#3B2A22]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Sticky CTA Footer */}
          <div className="p-4 md:p-6 lg:p-8 bg-white border-t border-[#C79A3B]/30 flex items-center justify-between gap-4 sticky bottom-0 z-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
            <div>
              <span className="text-xs md:text-sm text-[#6E655D] font-bold uppercase block">Pooja Offering</span>
              <span className="font-heading font-bold text-[#A6231A] text-lg md:text-xl">₹{poojaSet.price} per kit</span>
            </div>

            <div className="flex gap-3 shrink-0 items-center">
              {qty > 0 ? (
                <>
                  <div className="flex items-center space-x-3 bg-[#FBF4E7] p-1.5 rounded-xl border-2 border-[#A6231A] shadow-md">
                    <button
                      onClick={() => onUpdateQty(-1)}
                      className="w-10 h-10 rounded-lg bg-white text-[#5C1A1A] font-bold shadow-sm flex items-center justify-center hover:bg-gray-100 transition-colors"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <span className="font-heading font-bold text-lg text-[#A6231A] px-2 min-w-[20px] text-center">{qty}</span>
                    <button
                      onClick={() => onUpdateQty(1)}
                      className="w-10 h-10 rounded-lg bg-[#A6231A] text-white font-bold shadow-sm flex items-center justify-center hover:bg-[#801B14] transition-colors"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                  <button
                    onClick={() => setShowConfirm(true)}
                    className="sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white px-6 md:px-8 py-3.5 rounded-xl text-sm md:text-base font-bold shadow-xl flex items-center space-x-2 animate-fadeIn"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    <span>Buy Now</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={() => onUpdateQty(1)}
                  className="sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white px-6 md:px-8 py-3.5 rounded-xl text-sm md:text-base font-bold border border-[#C79A3B]/40 shadow-xl flex items-center space-x-2"
                >
                  <Plus className="w-5 h-5 text-[#C79A3B]" />
                  <span>Add to Cart</span>
                </button>
              )}
            </div>
          </div>

        </div>
        
        {/* Confirmation Overlay (Small Card) */}
        {showConfirm && (
          <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
            <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl border border-[#C79A3B]/30 transform transition-all">
              <div className="p-6 text-center space-y-4">
                <div className="w-16 h-16 bg-[#FBF4E7] rounded-full mx-auto flex items-center justify-center border-2 border-[#C79A3B]/30">
                  <ShoppingBag className="w-8 h-8 text-[#A6231A]" />
                </div>
                <h3 className="font-heading font-extrabold text-2xl text-[#5C1A1A]">Confirm Purchase</h3>
                <div className="bg-[#FBF4E7] p-4 rounded-xl text-left border border-[#C79A3B]/30">
                  <p className="text-sm text-[#3B2A22] font-semibold flex justify-between">
                    <span>{poojaSet.title}</span>
                    <span>x {qty}</span>
                  </p>
                  <div className="h-px bg-[#C79A3B]/30 my-3"></div>
                  <p className="text-base font-bold text-[#A6231A] flex justify-between">
                    <span>Total Amount:</span>
                    <span>₹{qty * poojaSet.price}</span>
                  </p>
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setShowConfirm(false)}
                    className="flex-1 px-4 py-3 bg-gray-100 text-[#3B2A22] rounded-xl font-bold hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      setShowConfirm(false);
                      if (onBuy) onBuy();
                    }}
                    className="flex-1 px-4 py-3 bg-[#A6231A] text-white rounded-xl font-bold hover:bg-[#801B14] transition-colors sacred-btn"
                  >
                    Confirm Order
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
