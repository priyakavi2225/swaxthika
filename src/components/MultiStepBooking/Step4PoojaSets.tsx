import React from 'react';
import { PoojaSet, SelectedPoojaItem } from '../../types';
import { ShoppingBag, Plus, Minus, CheckCircle2, ArrowRight, ArrowLeft, Sparkles, Star } from 'lucide-react';

interface Step4Props {
  poojaSets: PoojaSet[];
  selectedPoojaSets: SelectedPoojaItem[];
  setSelectedPoojaSets: React.Dispatch<React.SetStateAction<SelectedPoojaItem[]>>;
  onContinue: () => void;
  onBack: () => void;
}

export const Step4PoojaSets: React.FC<Step4Props> = ({
  poojaSets,
  selectedPoojaSets,
  setSelectedPoojaSets,
  onContinue,
  onBack
}) => {
  const getItemQuantity = (poojaId: string) => {
    const item = selectedPoojaSets.find((i) => i.poojaId === poojaId);
    return item ? item.quantity : 0;
  };

  const updateQuantity = (set: PoojaSet, delta: number) => {
    setSelectedPoojaSets((prev) => {
      const existingIndex = prev.findIndex((i) => i.poojaId === set.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        const newQty = updated[existingIndex].quantity + delta;
        if (newQty <= 0) {
          return updated.filter((i) => i.poojaId !== set.id);
        } else {
          updated[existingIndex] = { ...updated[existingIndex], quantity: newQty };
          return updated;
        }
      } else if (delta > 0) {
        return [...prev, { poojaId: set.id, title: set.title, quantity: 1, price: set.price }];
      }
      return prev;
    });
  };

  const totalPoojaCost = selectedPoojaSets.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="bg-[#5C1A1A] text-white p-5 rounded-xl border border-[#C79A3B]/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading font-extrabold text-xl text-[#FBF4E7] flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#C79A3B]" />
            <span>Step 4: Sacred Pooja Sets & Prasadam Kits (Optional)</span>
          </h2>
          <p className="text-xs text-[#FBF4E7]/80 mt-1">
            Pre-book pure, priest-inspected devotional offerings to avoid temple rush and long stall queues.
          </p>
        </div>
        <div className="text-xs font-bold text-[#C79A3B] bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 self-start md:self-auto">
          Added Pooja Total: ₹{totalPoojaCost}
        </div>
      </div>

      {/* Pooja Item Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {poojaSets.map((set) => {
          const qty = getItemQuantity(set.id);
          return (
            <div 
              key={set.id}
              className={`sacred-card flex flex-col justify-between overflow-hidden rounded-xl border transition-all duration-200 ${
                qty > 0 ? 'border-[#A6231A] ring-2 ring-[#A6231A]/20 bg-white' : 'border-[#C79A3B]/30 bg-white'
              }`}
            >
              {/* Image & Badge */}
              <div className="relative h-44 overflow-hidden bg-[#3B2A22]">
                <img 
                  src={set.image} 
                  alt={set.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {set.popular && (
                  <span className="absolute top-3 left-3 bg-[#C79A3B] text-[#3B2A22] text-[10px] font-extrabold px-2.5 py-0.5 rounded uppercase flex items-center space-x-1 shadow-sm">
                    <Star className="w-3 h-3 fill-[#3B2A22]" />
                    <span>Devotee Favorite</span>
                  </span>
                )}

                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                  <span className="font-heading font-bold text-base text-[#FBF4E7]">{set.title}</span>
                  <span className="font-heading font-extrabold text-lg text-[#C79A3B]">₹{set.price}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#6E655D] mb-3 leading-relaxed">{set.description}</p>
                  
                  {/* Included Items Checklist */}
                  <div className="space-y-1 bg-[#FBF4E7] p-2.5 rounded-lg border border-[#C79A3B]/20">
                    <span className="text-[10px] font-bold text-[#5C1A1A] uppercase block mb-1">
                      Included Offering Items:
                    </span>
                    <ul className="space-y-1">
                      {set.includedItems.map((item, idx) => (
                        <li key={idx} className="text-[11px] text-[#3B2A22] flex items-center space-x-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#3E7B4F] shrink-0" />
                          <span className="truncate">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Quantity Control Footer */}
                <div className="pt-3 border-t border-[#C79A3B]/20 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#3B2A22]">
                    {qty > 0 ? `${qty} Set${qty > 1 ? 's' : ''} Selected` : 'Select Quantity'}
                  </span>

                  <div className="flex items-center space-x-2">
                    {qty > 0 ? (
                      <div className="flex items-center space-x-2 bg-[#FBF4E7] p-1 rounded-lg border border-[#A6231A]">
                        <button
                          onClick={() => updateQuantity(set, -1)}
                          className="w-7 h-7 rounded bg-white text-[#5C1A1A] font-bold text-sm shadow-sm flex items-center justify-center hover:bg-gray-100"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-heading font-bold text-sm text-[#A6231A] px-2">{qty}</span>
                        <button
                          onClick={() => updateQuantity(set, 1)}
                          className="w-7 h-7 rounded bg-[#A6231A] text-white font-bold text-sm shadow-sm flex items-center justify-center hover:bg-[#801B14]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => updateQuantity(set, 1)}
                        className="sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 border border-[#C79A3B]/40 shadow-sm"
                      >
                        <Plus className="w-3.5 h-3.5 text-[#C79A3B]" />
                        <span>Add Set</span>
                      </button>
                    )}
                  </div>
                </div>

              </div>

            </div>
          );
        })}
      </div>

      {/* Navigation Footer */}
      <div className="pt-2 flex justify-between gap-3">
        <button
          onClick={onBack}
          className="bg-gray-100 hover:bg-gray-200 text-[#3B2A22] px-6 py-2.5 rounded-lg text-xs font-bold border border-gray-300 flex items-center space-x-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>

        <button
          onClick={onContinue}
          className="sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white px-6 py-2.5 rounded-lg text-xs font-bold flex items-center space-x-2 border border-[#C79A3B]/40 shadow-md"
        >
          <span>Continue to Order Review & Payment</span>
          <ArrowRight className="w-4 h-4 text-[#C79A3B]" />
        </button>
      </div>

    </div>
  );
};
