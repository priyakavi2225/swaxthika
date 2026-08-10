import React from 'react';
import { TempleTrip, CrowdLevel } from '../types';
import { MapPin, Eye, CheckCircle2, Plus } from 'lucide-react';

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
          <span className="bg-[#3E7B4F] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center space-x-1 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse shrink-0"></span>
            <span>Low Crowd Alert</span>
          </span>
        );
      case 'Medium':
        return (
          <span className="bg-[#D98E2B] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center space-x-1 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0"></span>
            <span>Moderate Crowd</span>
          </span>
        );
      case 'High':
        return (
          <span className="bg-[#B3382C] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center space-x-1 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping shrink-0"></span>
            <span>High Crowd Peak</span>
          </span>
        );
    }
  };

  return (
    <div 
      className={`sacred-card group relative flex flex-col aspect-[4/5] sm:aspect-[3/4] overflow-hidden rounded-2xl cursor-pointer hover:shadow-2xl transition-all duration-300 ${
        isSelected
          ? 'border-4 border-[#3E7B4F] shadow-[0_0_0_4px_rgba(62,123,79,0.3)] ring-2 ring-[#3E7B4F]'
          : 'border border-[#C79A3B]/40 bg-[#3B2A22]'
      }`}
      onClick={() => onViewDetails(trip)}
    >
      <img 
        src={trip.image || './hero-bg.jpg'} 
        alt={trip.templeName || 'Temple'}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />

      {/* Selected overlay tint */}
      {isSelected && (
        <div className="absolute inset-0 bg-[#3E7B4F]/20 z-[1] pointer-events-none" />
      )}

      {/* State / Category Badge Top Left */}
      <div className="absolute top-4 left-4 z-10 max-w-[50%] truncate">
        <span className="bg-[#5C1A1A]/95 text-[#FBF4E7] text-[10px] font-extrabold px-3 py-1.5 rounded-lg border border-[#C79A3B]/60 uppercase tracking-wider shadow-lg block truncate">
          {trip.category || 'Destinations'}
        </span>
      </div>

      {/* Crowd Indicator Badge Top Right */}
      <div className="absolute top-4 right-4 z-10">
        {getCrowdBadge(trip.crowdLevel)}
      </div>

      {/* Selected Badge */}
      {isSelected && (
        <div className="absolute top-12 right-4 z-10 bg-[#3E7B4F] text-white text-[10px] font-extrabold px-2 py-1 rounded-lg flex items-center space-x-1 shadow-xl border border-white/30">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Added to Trip</span>
        </div>
      )}

      {/* Card Content Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-5 space-y-3 z-10">
        <div className="space-y-1">
          <h3 className="font-heading font-extrabold text-xl sm:text-2xl leading-tight text-white drop-shadow-[0_4px_6px_rgba(0,0,0,1)] group-hover:text-[#C79A3B] transition-colors line-clamp-2">
            {trip.templeName}
          </h3>
          
          {/* Covered Shrines Tags */}
          {trip.templesCovered && trip.templesCovered.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-1">
              <span className="text-[9px] bg-[#A6231A] text-white font-extrabold px-1.5 py-0.5 rounded border border-[#C79A3B]/40 uppercase tracking-wider">
                {trip.templesCovered.length} Shrines Circuit
              </span>
              <span className="text-[10px] text-[#FBF4E7]/90 font-medium truncate block max-w-full">
                {trip.templesCovered.slice(0, 3).join(' • ')}
              </span>
            </div>
          )}

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <p className="text-xs text-[#FBF4E7] flex items-center space-x-1 bg-black/60 px-2.5 py-1 rounded-md border border-white/10 backdrop-blur-sm min-w-0 flex-1 font-semibold">
              <MapPin className="w-3.5 h-3.5 text-[#C79A3B] shrink-0" />
              <span className="truncate">{trip.city}, {trip.state}</span>
            </p>

            <span className="text-sm font-extrabold text-[#C79A3B] drop-shadow-md bg-black/60 px-2.5 py-1 rounded-md border border-[#C79A3B]/40 shrink-0">
              ₹{trip.pricePerSeat} <span className="text-[10px] text-white/80 font-normal">/ seat</span>
            </span>
          </div>
        </div>
        
        {/* Buttons Row */}
        <div className="pt-2 flex items-center gap-1.5 border-t border-white/20">
          <button 
            onClick={(e) => { 
              e.stopPropagation(); 
              onSelectTrip(trip); 
            }} 
            className={`min-h-[44px] flex-1 min-w-0 justify-center px-3 py-2 rounded-xl text-xs font-extrabold flex items-center space-x-1.5 transition-all border shadow-lg ${
              isSelected
                ? 'bg-[#3E7B4F] hover:bg-[#2e5e3b] text-white border-white/40'
                : 'sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white border-[#C79A3B] group-hover:scale-105'
            }`}
            title={isSelected ? 'Remove from booking trip' : 'Add to booking trip'}
          >
            {isSelected ? (
              <>
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>ADDED ✓</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 shrink-0 text-[#C79A3B]" />
                <span>ADD TO BOOKING TRIP</span>
              </>
            )}
          </button>

          <button 
            onClick={(e) => { 
              e.stopPropagation(); 
              onViewDetails(trip); 
            }} 
            className="min-h-[44px] flex-1 min-w-0 justify-center bg-black/80 hover:bg-black text-[#FBF4E7] hover:text-[#C79A3B] px-3 py-2 rounded-xl text-xs font-bold border border-[#C79A3B]/60 shadow-md flex items-center space-x-1.5 transition-all"
            title="View temple history and details"
          >
            <Eye className="w-3.5 h-3.5 text-[#C79A3B] shrink-0" />
            <span>Details</span>
          </button>
        </div>
      </div>
    </div>
  );
};
