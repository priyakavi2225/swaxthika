import React, { useState } from 'react';
import { PoojaSet } from '../types';
import { ShoppingBag, Plus, Minus, Star, CheckCircle2, Search, Filter, Sparkles, Check, ArrowRight } from 'lucide-react';
import { PoojaDetailsModal } from './PoojaDetailsModal';

interface PoojaShopProps {
  poojaSets: PoojaSet[];
  openBookingFlow: () => void;
  onCheckout?: (booking: any) => void;
}

export const PoojaShop: React.FC<PoojaShopProps> = ({ poojaSets, openBookingFlow, onCheckout }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<{ [key: string]: number }>({});
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [selectedPooja, setSelectedPooja] = useState<PoojaSet | null>(null);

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
    if (onCheckout && cartItemsCount > 0) {
      const selectedPoojas = Object.entries(cart).map(([id, quantity]) => {
        const pooja = poojaSets.find(p => p.id === id);
        return {
          poojaId: id,
          quantity,
          price: pooja ? pooja.price : 0
        };
      });

      const fakeBooking = {
        id: 'pooja-order-' + Date.now(),
        tripId: 'standalone-pooja',
        templeName: 'Standalone Pooja Order',
        travelDate: new Date().toISOString().split('T')[0],
        pickupPoint: '',
        passengers: [],
        seatNumbers: [],
        selectedPoojaSets: selectedPoojas,
        pricing: {
          seatTotal: 0,
          poojaTotal: cartTotal,
          serviceFee: 0,
          gst: Math.round(cartTotal * 0.05),
          grandTotal: cartTotal + Math.round(cartTotal * 0.05)
        },
        paymentStatus: 'Paid' as const,
        paymentMethod: 'UPI' as const,
        qrCode: 'pooja-qr-' + Date.now(),
        status: 'Confirmed' as const
      };
      
      onCheckout(fakeBooking);
    }
    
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
          return (
            <div key={set.id} className="sacred-card bg-white rounded-xl overflow-hidden border border-[#C79A3B]/30 flex flex-col justify-between group cursor-pointer" onClick={() => setSelectedPooja(set)}>
              
              <div className={`relative aspect-square w-full overflow-hidden ${set.id === 'pooja-4' ? 'bg-white' : 'bg-[#3B2A22]'}`}>
                <img src={set.image} alt={set.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                
                <span className="absolute top-3 left-3 bg-[#5C1A1A] text-white text-[10px] font-bold px-2.5 py-0.5 rounded uppercase shadow-sm">
                  {set.category}
                </span>
                <div className="absolute bottom-4 left-4 right-4 flex flex-col text-white space-y-1 drop-shadow-md">
                  <h3 className="font-heading font-extrabold text-xl text-[#FBF4E7] drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">{set.title}</h3>
                  <div className="flex justify-between items-center w-full">
                     <span className="font-heading font-extrabold text-lg text-[#C79A3B] drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">₹{set.price}</span>
                     <span className="text-xs font-semibold bg-white/20 text-white px-2 py-1 rounded backdrop-blur-md border border-white/30 flex items-center gap-1"><Search className="w-3 h-3"/> Details</span>
                  </div>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Full-Screen Details Modal */}
      <PoojaDetailsModal
        poojaSet={selectedPooja}
        qty={selectedPooja ? cart[selectedPooja.id] || 0 : 0}
        onUpdateQty={(delta) => selectedPooja && updateCartQty(selectedPooja.id, delta)}
        onClose={() => setSelectedPooja(null)}
        onBuy={() => {
          handleCheckout();
          setSelectedPooja(null);
        }}
      />

    </div>
  );
};
