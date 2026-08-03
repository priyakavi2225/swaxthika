import React from 'react';
import { TempleTrip, CrowdLevel } from '../types';
import { Clock, MapPin, Users, ChevronRight, ShieldCheck, Sparkles, Eye, Info } from 'lucide-react';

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
    <div className="sacred-card group flex flex-col h-full overflow-hidden bg-white rounded-xl border border-[#C79A3B]/30 hover:border-[#C79A3B] transition-all duration-300 hover:shadow-xl">
      {/* Image Banner Header */}
      <div className="relative h-48 overflow-hidden bg-[#3B2A22]">
        <img 
          src={trip.image} 
          alt={trip.templeName}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* State / Category Badge Top Left */}
        <div className="absolute top-3 left-3 flex flex-col space-y-1">
          <span className="bg-[#5C1A1A]/90 backdrop-blur-md text-[#FBF4E7] text-[10px] font-bold px-2.5 py-1 rounded-md border border-[#C79A3B]/40 uppercase tracking-wider">
            {trip.category}
          </span>
        </div>

        {/* Crowd Indicator Badge Top Right */}
        <div className="absolute top-3 right-3">
          {getCrowdBadge(trip.crowdLevel)}
        </div>

        {/* Temple Name & Location Bottom Overlay */}
        <div className="absolute bottom-3 left-3 right-3 text-white space-y-0.5">
          <h3 className="font-heading font-bold text-lg leading-snug line-clamp-1 drop-shadow-md text-[#FBF4E7] group-hover:text-[#C79A3B] transition-colors">
            {trip.templeName}
          </h3>
          <p className="text-xs text-[#FBF4E7]/90 flex items-center space-x-1">
            <MapPin className="w-3.5 h-3.5 text-[#C79A3B] shrink-0" />
            <span className="truncate">{trip.city}, {trip.state}</span>
          </p>
        </div>
      </div>

      {/* Card Content Details Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
        
        {/* Bus Specs & Timings */}
        <div className="space-y-2.5 text-xs text-[#3B2A22]">
          <div className="flex items-center justify-between bg-[#FBF4E7] p-2 rounded-lg border border-[#C79A3B]/20">
            <div className="flex items-center space-x-1.5">
              <Clock className="w-3.5 h-3.5 text-[#A6231A]" />
              <span className="font-semibold">{trip.departureTime} departure</span>
            </div>
            <span className="text-[#6E655D]">→</span>
            <div className="flex items-center space-x-1.5">
              <span className="font-semibold">{trip.returnTime} return</span>
            </div>
          </div>

          {/* Vehicle Type */}
          <div className="flex items-center justify-between text-[#6E655D]">
            <span className="truncate font-medium">{trip.vehicleType}</span>
            {trip.availableSeats > 0 ? (
              <span className="text-[#3E7B4F] font-bold shrink-0">{trip.availableSeats} seats left</span>
            ) : (
              <span className="text-[#B3382C] font-bold shrink-0">Fully Booked</span>
            )}
          </div>

          {/* Seat Fill Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
            <div 
              className={`h-full rounded-full ${
                trip.availableSeats <= 8 ? 'bg-[#B3382C]' : 'bg-[#3E7B4F]'
              }`}
              style={{ width: `${((trip.capacity - trip.availableSeats) / trip.capacity) * 100}%` }}
            />
          </div>

          {/* Feature Highlights (first 2) */}
          <div className="space-y-1 pt-1">
            {trip.features.slice(0, 2).map((feat, idx) => (
              <p key={idx} className="text-[11px] text-[#6E655D] flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C79A3B]"></span>
                <span className="truncate">{feat}</span>
              </p>
            ))}
          </div>
        </div>

        {/* Pricing and Action Footer */}
        <div className="pt-3 border-t border-[#C79A3B]/20 flex items-center justify-between gap-2">
          
          <div>
            <span className="text-[10px] text-[#6E655D] block font-medium">Price Per Seat</span>
            <div className="flex items-baseline space-x-1">
              <span className="font-heading font-extrabold text-xl text-[#A6231A]">₹{trip.pricePerSeat}</span>
              <span className="text-[10px] text-[#6E655D]">/ seat</span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => onViewDetails(trip)}
              className="p-2 rounded-lg bg-[#FBF4E7] text-[#5C1A1A] hover:bg-[#C79A3B]/20 transition-colors border border-[#C79A3B]/30"
              title="View Detailed Temple History & Itinerary"
            >
              <Eye className="w-4 h-4 text-[#A6231A]" />
            </button>

            <button
              onClick={() => { if (trip.availableSeats > 0) onSelectTrip(trip); }}
              disabled={trip.availableSeats <= 0}
              className={`sacred-btn px-3.5 py-2 rounded-lg text-xs font-bold flex items-center space-x-1 border shadow-md ${
                trip.availableSeats > 0 
                  ? 'bg-[#A6231A] hover:bg-[#801B14] text-white border-[#C79A3B]/40' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed border-gray-400'
              }`}
            >
              <span>{trip.availableSeats > 0 ? 'Select Trip' : 'Booking Closed'}</span>
              {trip.availableSeats > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#C79A3B]" />}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
