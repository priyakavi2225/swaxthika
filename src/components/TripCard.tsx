import React from 'react';
import { TempleTrip, CrowdLevel } from '../types';
import { MapPin, ChevronRight, Eye } from 'lucide-react';

interface TripCardProps {
  trip: TempleTrip;
  onSelectTrip: (trip: TempleTrip) => void;
  onViewDetails: (trip: TempleTrip) => void;
}

export const TripCard: React.FC<TripCardProps> = ({ trip, onSelectTrip, onViewDetails }) => {
  const getCrowdBadge = (level: CrowdLevel) => {
    switch (level) {
      case 'Low':
        return (
          <span className="bg-[#3E7B4F] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center space-x-1 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
            <span>Low Crowd Alert</span>
          </span>
        );
      case 'Medium':
        return (
          <span className="bg-[#D98E2B] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center space-x-1 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
            <span>Moderate Crowd</span>
          </span>
        );
      case 'High':
        return (
          <span className="bg-[#B3382C] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center space-x-1 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
            <span>High Crowd Peak</span>
          </span>
        );
    }
  };

  return (
    <div 
      className="sacred-card group relative flex flex-col aspect-[3/4] overflow-hidden bg-[#3B2A22] rounded-2xl cursor-pointer hover:shadow-2xl transition-all duration-300"
      onClick={() => onSelectTrip(trip)}
    >
      <img 
        src={trip.image || './hero-bg.jpg'} 
        alt={trip.templeName || 'Temple'}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />

      {/* State / Category Badge Top Left */}
      <div className="absolute top-4 left-4 z-10">
        <span className="bg-[#5C1A1A]/90 backdrop-blur-md text-[#FBF4E7] text-[10px] font-bold px-2.5 py-1 rounded border border-[#C79A3B]/40 uppercase tracking-wider shadow-md">
          {trip.category || 'Destinations'}
        </span>
      </div>

      {/* Crowd Indicator Badge Top Right */}
      <div className="absolute top-4 right-4 z-10">
        {getCrowdBadge(trip.crowdLevel)}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-5 space-y-1 z-10">
        <h3 className="font-heading font-extrabold text-2xl leading-tight text-white drop-shadow-lg group-hover:text-[#C79A3B] transition-colors">
          {trip.templeName}
        </h3>
        <p className="text-sm text-[#FBF4E7] flex items-center space-x-1.5 drop-shadow-md bg-black/40 px-2 py-1 rounded backdrop-blur-sm w-fit">
          <MapPin className="w-4 h-4 text-[#C79A3B] shrink-0" />
          <span className="truncate">{trip.city}, {trip.state}</span>
        </p>
        
        {/* Availability indicator */}
        <div className="pt-2 flex items-center justify-between">
          <span className="text-[11px] text-[#C79A3B] font-bold uppercase tracking-wider flex items-center space-x-1">
            <span>Book Trip</span>
            <ChevronRight className="w-3 h-3" />
          </span>
          <button 
            onClick={(e) => { e.stopPropagation(); onViewDetails(trip); }} 
            className="text-[10px] bg-black/50 hover:bg-black/80 text-white px-2 py-1 rounded border border-white/20 transition-colors flex items-center gap-1"
          >
            <Eye className="w-3 h-3" /> Details
          </button>
        </div>
      </div>
    </div>
  );
};
