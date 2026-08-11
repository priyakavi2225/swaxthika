import React from 'react';
import { TempleTrip, CrowdLevel } from '../types';
import { MapPin, Eye, CheckCircle2, Plus, Star, Bus, ShieldCheck } from 'lucide-react';

interface TripCardProps {
  trip: TempleTrip;
  onSelectTrip: (trip: TempleTrip) => void;
  onViewDetails: (trip: TempleTrip) => void;
  isSelected?: boolean;
}

export const TripCard: React.FC<TripCardProps> = ({ trip, onSelectTrip, onViewDetails, isSelected = false }) => {
  const getCrowdBadge = (level: CrowdLevel) => {
    switch (level) {
      case 'Low':
        return (
          <span className="bg-[#3E7B4F] text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full flex items-center space-x-1 shadow-md border border-white/20">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse shrink-0"></span>
            <span>Low Crowd</span>
          </span>
        );
      case 'Medium':
        return (
          <span className="bg-[#D98E2B] text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full flex items-center space-x-1 shadow-md border border-white/20">
            <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0"></span>
            <span>Moderate Crowd</span>
          </span>
        );
      case 'High':
        return (
          <span className="bg-[#B3382C] text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full flex items-center space-x-1 shadow-md border border-white/20">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping shrink-0"></span>
            <span>Peak Crowd</span>
          </span>
        );
    }
  };

  const shrinesCount = trip.templesCovered?.length || 3;

  return (
    <div 
      className={`group relative flex flex-col rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 transform hover:-translate-y-1.5 hover:shadow-2xl ${
        isSelected
          ? 'bg-white border-2 border-[#3E7B4F] ring-4 ring-[#3E7B4F]/20 shadow-xl'
          : 'bg-[#FFFDF9] border border-[#C79A3B]/40 hover:border-[#C79A3B] shadow-lg'
      }`}
      onClick={() => onViewDetails(trip)}
    >
      {/* --- TOP IMAGE CONTAINER --- */}
      <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-gray-900">
        <img 
          src={trip.image || './hero-bg.jpg'} 
          alt={trip.templeName || 'Temple'}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex justify-between items-start z-10 gap-2">
          {/* Circuit Package Tag */}
          <span className="bg-[#5C1A1A]/95 text-[#FBF4E7] text-[10px] font-black px-2.5 py-1 rounded-lg border border-[#C79A3B]/60 uppercase tracking-wider shadow-lg flex items-center space-x-1 backdrop-blur-md">
            <span className="text-[#C79A3B]">🏛️</span>
            <span>{shrinesCount}-Shrine Circuit</span>
          </span>

          {/* Crowd Alert Tag */}
          {getCrowdBadge(trip.crowdLevel)}
        </div>

        {/* Selected Overlay Indicator */}
        {isSelected && (
          <div className="absolute inset-0 bg-[#3E7B4F]/25 backdrop-blur-[1px] flex items-center justify-center z-10">
            <span className="bg-[#3E7B4F] text-white text-xs font-black px-4 py-1.5 rounded-full shadow-2xl border border-white/40 flex items-center space-x-1.5 animate-bounce">
              <CheckCircle2 className="w-4 h-4 text-white" />
              <span>ADDED TO BOOKING TRIP ✓</span>
            </span>
          </div>
        )}

        {/* Bottom Image Stats */}
        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center z-10 text-[11px] text-white font-bold">
          <span className="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10 flex items-center space-x-1">
            <MapPin className="w-3.5 h-3.5 text-[#C79A3B]" />
            <span>{trip.city}, {trip.state}</span>
          </span>

          <span className="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10 flex items-center space-x-1 text-amber-300">
            <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
            <span>{trip.rating || 4.9}</span>
          </span>
        </div>
      </div>

      {/* --- BOTTOM CARD BODY --- */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3.5">
        
        <div className="space-y-2">
          {/* Subheader */}
          <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-[#A6231A]">
            <span className="flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C79A3B]" />
              <span>All-Inclusive Sacred Circuit</span>
            </span>
            <span className="text-[#6E655D] font-bold">Single Bus Fleet</span>
          </div>

          {/* Title */}
          <h3 className="font-heading font-extrabold text-lg sm:text-xl leading-tight text-[#3B2A22] group-hover:text-[#A6231A] transition-colors line-clamp-2">
            {trip.templeName}
          </h3>

          {/* Shrines Included Pills */}
          {trip.templesCovered && trip.templesCovered.length > 0 && (
            <div className="bg-[#FBF4E7] p-2.5 rounded-xl border border-[#C79A3B]/30 space-y-1.5">
              <span className="text-[10px] text-[#5C1A1A] font-extrabold uppercase tracking-wider block">
                Covered Shrines ({trip.templesCovered.length}):
              </span>
              <div className="flex flex-wrap gap-1">
                {trip.templesCovered.slice(0, 4).map((shrine, idx) => (
                  <span 
                    key={idx} 
                    className="text-[10px] bg-white text-[#3B2A22] font-extrabold px-2 py-0.5 rounded-md border border-[#C79A3B]/40 flex items-center space-x-1 shadow-2xs"
                  >
                    <span className="text-[#3E7B4F] text-[9px]">✓</span>
                    <span className="truncate max-w-[120px]">{shrine}</span>
                  </span>
                ))}
                {trip.templesCovered.length > 4 && (
                  <span className="text-[9px] bg-[#A6231A] text-white font-extrabold px-1.5 py-0.5 rounded-md">
                    +{trip.templesCovered.length - 4} more
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Pricing & Vehicle Bar */}
        <div className="pt-2 border-t border-[#C79A3B]/20 flex items-center justify-between">
          <div className="flex items-center space-x-1.5 text-xs text-[#6E655D] font-bold">
            <Bus className="w-4 h-4 text-[#A6231A]" />
            <span>25-Seat AC Volvo</span>
          </div>

          <div className="text-right">
            <span className="text-xs text-[#6E655D] block -mb-1 text-right font-medium">Package Fare</span>
            <span className="font-heading font-extrabold text-xl text-[#A6231A]">
              ₹{trip.pricePerSeat}
              <span className="text-[10px] text-[#6E655D] font-normal"> / seat</span>
            </span>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="pt-1 flex items-center gap-2">
          <button 
            onClick={(e) => { 
              e.stopPropagation(); 
              onSelectTrip(trip); 
            }} 
            className={`min-h-[42px] flex-1 min-w-0 px-3 py-2 rounded-xl text-xs font-black flex items-center justify-center space-x-1.5 transition-all shadow-md ${
              isSelected
                ? 'bg-[#3E7B4F] hover:bg-[#2e5e3b] text-white border border-white/40 ring-2 ring-[#3E7B4F]/30'
                : 'sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white border border-[#C79A3B]'
            }`}
          >
            {isSelected ? (
              <>
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>ADDED ✓</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 shrink-0 text-[#C79A3B]" />
                <span>+ ADD TO BOOKING TRIP</span>
              </>
            )}
          </button>

          <button 
            onClick={(e) => { 
              e.stopPropagation(); 
              onViewDetails(trip); 
            }} 
            className="min-h-[42px] px-3 py-2 rounded-xl bg-white hover:bg-[#FBF4E7] text-[#5C1A1A] hover:text-[#A6231A] text-xs font-bold border border-[#C79A3B]/60 shadow-sm flex items-center space-x-1 shrink-0"
            title="View Details"
          >
            <Eye className="w-3.5 h-3.5 text-[#C79A3B]" />
            <span>Details</span>
          </button>
        </div>

      </div>
    </div>
  );
};
