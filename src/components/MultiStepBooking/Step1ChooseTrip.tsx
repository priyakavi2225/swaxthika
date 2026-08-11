import React, { useState, useMemo } from 'react';
import { TempleTrip } from '../../types';
import { TripCard } from '../TripCard';
import { Sparkles, MapPin, Calendar, ArrowRight, CheckCircle2, X, ShoppingBag } from 'lucide-react';

interface Step1Props {
  trips: TempleTrip[];
  onProceedWithCart: (combinedTrip: TempleTrip) => void;
  onViewDetails: (trip: TempleTrip) => void;
  initialSearchTerm?: string;
}

export const Step1ChooseTrip: React.FC<Step1Props> = ({
  trips,
  onProceedWithCart,
  onViewDetails,
  initialSearchTerm = ''
}) => {
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const [cart, setCart] = useState<TempleTrip[]>([]);

  const filteredTrips = useMemo(() => {
    if (!searchTerm.trim()) return trips;
    const searchWords = searchTerm.toLowerCase().split(/\s+/).filter(Boolean);

    const scored = trips.map((trip) => {
      let score = 0;
      const titleLower = (trip.templeName || '').toLowerCase();
      const cityLower = (trip.city || '').toLowerCase();
      const stateLower = (trip.state || '').toLowerCase();
      const categoryLower = (trip.category || '').toLowerCase();
      const coveredLower = (trip.templesCovered || []).map(s => s.toLowerCase());

      searchWords.forEach(word => {
        if (titleLower.includes(word)) score += 10;
        if (cityLower.includes(word)) score += 6;
        if (stateLower.includes(word)) score += 3;
        if (categoryLower.includes(word)) score += 4;
        coveredLower.forEach(shrine => {
          if (shrine.includes(word)) score += 8;
        });
      });

      return { trip, score };
    });

    return scored
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map(item => item.trip);
  }, [trips, searchTerm]);

  const toggleCart = (trip: TempleTrip) => {
    setCart(prev =>
      prev.some(t => t.id === trip.id)
        ? prev.filter(t => t.id !== trip.id)
        : [...prev, trip]
    );
  };

  const handleProceed = () => {
    if (cart.length === 0) return;

    if (cart.length === 1) {
      const singleTrip = cart[0];
      setCart([]);
      onProceedWithCart(singleTrip);
      return;
    }

    // Merge all selected packages into one combined circuit trip
    const combinedShrines = Array.from(new Set(
      cart.flatMap(t =>
        t.templesCovered && t.templesCovered.length > 0
          ? t.templesCovered
          : [t.templeName]
      )
    ));

    const combinedFare = Math.round(
      cart.reduce((sum, t) => sum + t.pricePerSeat, 0)
    );

    const combinedTrip: TempleTrip = {
      id: `combined-${Date.now()}`,
      templeName: `Combined ${cart.length}-Package Circuit (${combinedShrines.length} Shrines Covered)`,
      templesCovered: combinedShrines,
      city: cart[0].city,
      state: cart[0].state,
      category: 'Popular Day Trip',
      image: cart[0].image || './trip-shape-2.jpg',
      pricePerSeat: combinedFare,
      departureTime: cart[0].departureTime || '05:30 AM',
      returnTime: '09:00 PM',
      pickupPoints: cart[0].pickupPoints,
      dropPoints: cart[0].dropPoints,
      vehicleType: 'Volvo AC Deluxe Coach (Single Bus 25-Seat Max)',
      capacity: 25,
      availableSeats: 25,
      crowdLevel: 'Low',
      description: `Combined 1-day sacred circuit from ${cart.length} selected packages visiting ${combinedShrines.length} total Kovils & shrines: ${combinedShrines.join(', ')}.`,
      darshanClosingTime: '08:30 PM',
      features: [
        `${cart.length} Packages (${combinedShrines.length} Shrines)`,
        'Single Luxury AC Bus (Max 25 Seats)',
        'VIP Darshan Passes',
        'Pure Veg Prasad Meal'
      ],
      rating: 5.0,
      reviewCount: 1
    };

    setCart([]);
    onProceedWithCart(combinedTrip);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="py-4 space-y-5 text-center">
        <div className="space-y-2">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#5C1A1A] drop-shadow-sm flex items-center justify-center gap-3">
            <Sparkles className="w-8 h-8 text-[#C79A3B]" />
            <span>Choose Your Temple Circuit Package Trip</span>
          </h2>
          <p className="text-[#6E655D] text-sm md:text-base max-w-2xl mx-auto font-medium">
            Click <span className="font-bold text-[#A6231A]">+ ADD TO BOOKING TRIP</span> on one or more packages below. Then click <span className="font-bold text-[#3E7B4F]">PROCEED TO BOOK</span> to continue.
          </p>

          {/* Devotee Circuit Package Banner Note */}
          <div className="bg-[#5C1A1A] text-[#FBF4E7] p-3.5 rounded-2xl border-2 border-[#C79A3B] shadow-lg max-w-3xl mx-auto flex items-center justify-center space-x-2 text-xs sm:text-sm font-bold">
            <span className="text-[#C79A3B] text-lg shrink-0">🏛️</span>
            <span>
              <strong className="text-[#C79A3B] uppercase tracking-wider">Circuit Package Notice:</strong> Every card below is an All-Inclusive Multi-Shrine Circuit Package covering multiple sacred Kovils in a single bus day tour.
            </span>
          </div>
        </div>
        
        {/* Search Bar */}
        <div className="max-w-4xl mx-auto bg-white p-4 rounded-2xl border border-[#C79A3B]/40 shadow-lg flex flex-col md:flex-row gap-3 items-center">
          <div className="flex-1 w-full text-left">
            <label className="text-xs font-bold text-[#5C1A1A] uppercase tracking-wider flex items-center gap-1 mb-1">
              <MapPin className="w-3.5 h-3.5 text-[#A6231A]" /> Search Circuit Packages / Shrines / City
            </label>
            <input 
              type="text"
              placeholder="e.g. Kanchipuram, Tirupati, Meenakshi, Rameshwaram..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#FBF4E7]/50 border border-[#C79A3B]/30 rounded-xl p-3 text-sm focus:ring-2 focus:ring-[#A6231A]/20 outline-none text-[#3B2A22] font-semibold"
            />
          </div>

          <div className="w-full md:w-48 text-left">
            <label className="text-xs font-bold text-[#5C1A1A] uppercase tracking-wider flex items-center gap-1 mb-1">
              <Calendar className="w-3.5 h-3.5 text-[#A6231A]" /> Travel Date
            </label>
            <input 
              type="date" 
              min={new Date().toISOString().split('T')[0]}
              className="w-full bg-[#FBF4E7]/50 border border-[#C79A3B]/30 rounded-xl p-3 text-sm focus:ring-2 focus:ring-[#A6231A]/20 outline-none text-[#3B2A22] font-semibold" 
            />
          </div>
        </div>
      </div>

      {/* Circuit Package Cards Grid */}
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${cart.length > 0 ? 'pb-36' : ''}`}>
        {filteredTrips.length === 0 ? (
          <div className="col-span-full bg-white rounded-xl p-10 text-center border border-[#C79A3B]/30">
            <p className="font-heading font-bold text-lg text-[#5C1A1A]">No circuit packages found.</p>
            <p className="text-xs text-[#6E655D] mt-1">Try a different search keyword.</p>
          </div>
        ) : (
          filteredTrips.map((trip) => (
            <TripCard
              key={trip.id}
              trip={trip}
              isSelected={cart.some(t => t.id === trip.id)}
              onSelectTrip={toggleCart}
              onViewDetails={onViewDetails}
            />
          ))
        )}
      </div>

      {/* Sticky Booking Cart Bar */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#5C1A1A] border-t-4 border-[#C79A3B] shadow-2xl px-4 py-4">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Selected Summary */}
            <div className="flex-1 space-y-1.5 w-full">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-5 h-5 text-[#C79A3B] shrink-0" />
                <span className="text-[#C79A3B] font-extrabold text-sm uppercase tracking-wider">
                  {cart.length} Package{cart.length > 1 ? 's' : ''} Added to Booking Trip
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cart.map(t => (
                  <span
                    key={t.id}
                    className="bg-white/15 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center space-x-1 border border-white/20"
                  >
                    <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span className="truncate max-w-[130px]">{t.templeName}</span>
                    <button
                      onClick={() => toggleCart(t)}
                      className="ml-1 hover:text-red-300 shrink-0"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-3 shrink-0 w-full sm:w-auto">
              <button
                onClick={() => setCart([])}
                className="text-xs text-white/70 hover:text-white font-bold underline"
              >
                Clear All
              </button>
              <button
                onClick={handleProceed}
                className="flex-1 sm:flex-none sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white px-6 py-3 rounded-xl font-extrabold text-sm border-2 border-[#C79A3B] shadow-xl flex items-center justify-center space-x-2 transition-all hover:scale-105"
              >
                <span>PROCEED TO BOOK ({cart.length} Package{cart.length > 1 ? 's' : ''})</span>
                <ArrowRight className="w-5 h-5 text-[#C79A3B] shrink-0" />
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
