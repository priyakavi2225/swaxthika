import React, { useState } from 'react';
import { PoojaSet } from '../types';
import { ShoppingBag, Plus, Minus, Star, CheckCircle2, Search, Filter, Sparkles, Check, ArrowRight } from 'lucide-react';

interface PoojaShopProps {
  poojaSets: PoojaSet[];
  openBookingFlow: () => void;
}

export const PoojaShop: React.FC<PoojaShopProps> = ({ poojaSets, openBookingFlow }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<{ [key: string]: number }>({});
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const categories = ['All', 'Archana', 'Abhishekam', 'Prasadam', 'Homam', 'Flowers & Vilvam'];

  const filteredSets = poojaSets.filter((set) => {
    const matchesCat = selectedCategory === 'All' || set.category === selectedCategory;
    const matchesSearch = set.title.toLowerCase().includes(searchTerm.toLowerCase()) || set.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) => {
      const current = prev[id] || 0;
      const next = current + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const cartItemsCount = (Object.values(cart) as number[]).reduce((a: number, b: number) => a + b, 0);
  const cartTotal = poojaSets.reduce((sum, set) => sum + (cart[set.id] || 0) * set.price, 0);

  const handleCheckout = () => {
    setCheckoutSuccess(true);
    setTimeout(() => {
      setCheckoutSuccess(false);
      setCart({});
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header Banner */}
      <div className="flex flex-col items-center justify-center text-center gap-4 mb-4">
        <div className="flex flex-col items-center">
          <span className="text-[#A6231A] text-[11px] font-bold uppercase tracking-wider">
            Sanctified Offerings
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#5C1A1A] mt-1 drop-shadow-sm flex items-center justify-center gap-3">
            <Sparkles className="w-8 h-8 text-[#C79A3B]" />
            <span>Devotional Pooja Shop & Prasadam Kits</span>
          </h1>
          <p className="text-sm font-bold text-[#5C1A1A] mt-2 max-w-2xl">
            Pure, priest-certified offerings, fresh garlands, Bilva leaves, and temple laddu prasadam packs delivered directly to your bus seat.
          </p>
        </div>

        {cartItemsCount > 0 && (
          <div className="bg-white text-[#3B2A22] p-3 rounded-xl border-2 border-[#C79A3B] shadow-lg flex items-center space-x-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold text-[#A6231A] uppercase block">{cartItemsCount} Items Selected</span>
              <span className="font-heading font-extrabold text-base text-[#5C1A1A]">Total: ₹{cartTotal}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white px-4 py-2 rounded-lg text-xs font-bold"
            >
              Order Now
            </button>
          </div>
        )}
      </div>

      {/* Checkout Success Banner */}
      {checkoutSuccess && (
        <div className="bg-[#3E7B4F] text-white p-4 rounded-xl font-bold text-xs flex items-center space-x-2 border border-white/30 animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-[#C79A3B]" />
          <span>Pooja Sets ordered successfully! Your items will be handed over by the Bus Captain at departure.</span>
        </div>
      )}

      {/* Search & Category Filter */}
      <div className="bg-white p-4 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#A6231A] absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search pooja sets, flowers, prasadam..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#FBF4E7]/60 text-xs text-[#3B2A22] rounded-lg border border-[#C79A3B]/30 focus:outline-none focus:ring-1 focus:ring-[#A6231A]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#A6231A] text-white shadow-sm'
                    : 'bg-[#FBF4E7] text-[#3B2A22] hover:bg-[#C79A3B]/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Items Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSets.map((set) => {
          const qty = cart[set.id] || 0;
          return (
            <div key={set.id} className="sacred-card bg-white rounded-xl overflow-hidden border border-[#C79A3B]/30 flex flex-col justify-between">
              
              <div className="relative h-48 bg-[#3B2A22] overflow-hidden">
                <img src={set.image} alt={set.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <span className="absolute top-3 left-3 bg-[#5C1A1A] text-white text-[10px] font-bold px-2.5 py-0.5 rounded uppercase">
                  {set.category}
                </span>
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                  <h3 className="font-heading font-bold text-base text-[#FBF4E7]">{set.title}</h3>
                  <span className="font-heading font-extrabold text-lg text-[#C79A3B]">₹{set.price}</span>
                </div>
              </div>

              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#6E655D] mb-3 leading-relaxed">{set.description}</p>
                  
                  <div className="bg-[#FBF4E7] p-2.5 rounded-lg border border-[#C79A3B]/20 space-y-1 text-xs">
                    <span className="text-[10px] font-bold text-[#5C1A1A] uppercase block">Pack Contents:</span>
                    {set.includedItems.map((item, idx) => (
                      <div key={idx} className="flex items-center space-x-1.5 text-[11px] text-[#3B2A22]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#3E7B4F] shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#C79A3B]/20 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#A6231A]">₹{set.price} per kit</span>

                  <div className="flex items-center space-x-2">
                    {qty > 0 ? (
                      <div className="flex items-center space-x-2 bg-[#FBF4E7] p-1 rounded-lg border border-[#A6231A]">
                        <button
                          onClick={() => updateCartQty(set.id, -1)}
                          className="w-7 h-7 rounded bg-white text-[#5C1A1A] font-bold text-sm shadow-sm flex items-center justify-center hover:bg-gray-100"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-heading font-bold text-sm text-[#A6231A] px-2">{qty}</span>
                        <button
                          onClick={() => updateCartQty(set.id, 1)}
                          className="w-7 h-7 rounded bg-[#A6231A] text-white font-bold text-sm shadow-sm flex items-center justify-center hover:bg-[#801B14]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => updateCartQty(set.id, 1)}
                        className="sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 border border-[#C79A3B]/40 shadow-sm"
                      >
                        <Plus className="w-3.5 h-3.5 text-[#C79A3B]" />
                        <span>Add to Cart</span>
                      </button>
                    )}
                  </div>
                </div>

              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
