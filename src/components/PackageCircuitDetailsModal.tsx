import React from 'react';
import { TempleTrip, TempleDetail } from '../types';
import { Sparkles, MapPin, Clock, Bus, CheckCircle2, ShieldCheck, ArrowRight, X, Star, Calendar, Info, Heart, Layers } from 'lucide-react';

interface PackageCircuitDetailsModalProps {
  trip: TempleTrip | null;
  allTemples: TempleDetail[];
  onClose: () => void;
  onBookPackage: (trip: TempleTrip) => void;
}

export const PackageCircuitDetailsModal: React.FC<PackageCircuitDetailsModalProps> = ({
  trip,
  allTemples,
  onClose,
  onBookPackage
}) => {
  if (!trip) return null;

  const shrinesList = trip.templesCovered && trip.templesCovered.length > 0 
    ? trip.templesCovered 
    : [trip.templeName];

  // Match shrine names with full temple detail database if available
  const getShrineDetail = (shrineName: string): Partial<TempleDetail> => {
    const matched = allTemples.find(t => 
      t.name.toLowerCase().includes(shrineName.toLowerCase()) || 
      shrineName.toLowerCase().includes(t.name.toLowerCase())
    );
    if (matched) return matched;
    
    return {
      name: shrineName,
      city: trip.city,
      state: trip.state,
      bannerImage: trip.image || './hero-bg.jpg',
      gopuramHeight: '120 Ft Dravidian Tower',
      significance: 'Historic sacred temple shrine included in this day circuit tour with special VIP darshan passes.',
      dressCode: 'Dhoti / Kurta for Men • Saree / Chudidhar for Women',
      rating: 4.9,
      history: 'Ancient centuries-old holy shrine known for divine blessings and sacred architectural heritage.'
    };
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-[#FBF4E7] text-[#3B2A22] w-full max-w-4xl rounded-3xl border-2 border-[#C79A3B] shadow-2xl overflow-hidden relative my-auto animate-fadeIn max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-[#5C1A1A] text-white p-5 flex items-center justify-between border-b border-[#C79A3B]/40 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/10 rounded-xl border border-[#C79A3B]/40">
              <Layers className="w-6 h-6 text-[#C79A3B]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="bg-[#C79A3B] text-[#3B2A22] text-[10px] font-extrabold px-2 py-0.5 rounded uppercase">
                  {shrinesList.length} Shrines Circuit
                </span>
                <span className="text-xs text-[#FBF4E7]/80 font-bold">{trip.category}</span>
              </div>
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#FBF4E7] leading-tight">
                {trip.templeName}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-[#FBF4E7]/70 hover:text-white bg-black/30 p-2 rounded-full border border-[#C79A3B]/30 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-5 sm:p-6 space-y-6 overflow-y-auto flex-1 text-xs">
          
          {/* Top Banner Image & Overview */}
          <div className="relative rounded-2xl overflow-hidden h-56 sm:h-64 border border-[#C79A3B]/40 shadow-md">
            <img 
              src={trip.image || './hero-bg.jpg'} 
              alt={trip.templeName}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-5 text-white">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-[#C79A3B] flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{trip.city}, {trip.state}</span>
                  </p>
                  <p className="text-xs text-white/90 font-medium max-w-xl leading-relaxed mt-1">
                    {trip.description}
                  </p>
                </div>
                <div className="bg-black/70 backdrop-blur-md p-3 rounded-xl border border-[#C79A3B]/40 text-right">
                  <span className="text-[10px] text-[#C79A3B] font-bold block uppercase">Fare Per Seat</span>
                  <span className="font-heading font-extrabold text-2xl text-white">₹{trip.pricePerSeat}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Circuit Features Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-4 rounded-xl border border-[#C79A3B]/30 shadow-sm text-center">
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold text-[#6E655D] uppercase block">Bus Transport</span>
              <p className="font-bold text-[#5C1A1A]">{trip.vehicleType}</p>
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold text-[#6E655D] uppercase block">Departure / Return</span>
              <p className="font-bold text-[#3B2A22]">{trip.departureTime} - {trip.returnTime}</p>
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold text-[#6E655D] uppercase block">Bus Coach Capacity</span>
              <p className="font-bold text-[#3E7B4F]">Single Bus (Max 25 Seats)</p>
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold text-[#6E655D] uppercase block">Darshan Status</span>
              <p className="font-bold text-[#A6231A]">VIP Fast-Track Pass Included</p>
            </div>
          </div>

          {/* Included Kovils Section */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between border-b border-[#C79A3B]/30 pb-2">
              <h3 className="font-heading font-extrabold text-base text-[#5C1A1A] flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-[#C79A3B]" />
                <span>Included Kovils & Temple Shrines in this Package ({shrinesList.length} Shrines)</span>
              </h3>
              <span className="text-[11px] font-bold text-[#3E7B4F] bg-[#3E7B4F]/10 px-2.5 py-1 rounded-full border border-[#3E7B4F]/30">
                1-Day Complete Circuit Tour
              </span>
            </div>

            {/* List of Kovil Cards */}
            <div className="space-y-4">
              {shrinesList.map((shrineName, idx) => {
                const kovil = getShrineDetail(shrineName);
                return (
                  <div key={idx} className="bg-white rounded-2xl p-4 border border-[#C79A3B]/30 shadow-sm flex flex-col sm:flex-row gap-4 hover:border-[#A6231A] transition-all">
                    {/* Kovil Image */}
                    <div className="w-full sm:w-48 h-36 rounded-xl overflow-hidden bg-[#3B2A22] shrink-0 relative">
                      <img 
                        src={kovil.bannerImage || trip.image} 
                        alt={shrineName}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2 left-2 bg-[#5C1A1A] text-white text-[10px] font-extrabold px-2 py-0.5 rounded shadow">
                        Shrine #{idx + 1}
                      </span>
                    </div>

                    {/* Kovil Details */}
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-heading font-bold text-base text-[#5C1A1A]">{shrineName}</h4>
                          <p className="text-[11px] text-[#6E655D] flex items-center gap-1 font-semibold">
                            <MapPin className="w-3.5 h-3.5 text-[#C79A3B]" />
                            <span>{kovil.city || trip.city}, {kovil.state || trip.state}</span>
                          </p>
                        </div>
                        <span className="text-xs font-bold text-[#C79A3B] bg-[#FBF4E7] px-2 py-1 rounded border border-[#C79A3B]/30">
                          ★ {kovil.rating || 4.9}
                        </span>
                      </div>

                      <p className="text-xs text-[#3B2A22] leading-relaxed">
                        {kovil.significance || kovil.history}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                        <div className="bg-[#FBF4E7] p-2 rounded-lg border border-[#C79A3B]/20">
                          <span className="text-[10px] font-bold text-[#5C1A1A] uppercase block">Tower Height</span>
                          <span className="text-[11px] font-bold text-[#3B2A22]">{kovil.gopuramHeight || '100+ Ft Gopuram'}</span>
                        </div>

                        <div className="bg-[#FBF4E7] p-2 rounded-lg border border-[#C79A3B]/20">
                          <span className="text-[10px] font-bold text-[#5C1A1A] uppercase block">Dress Code Guidelines</span>
                          <span className="text-[11px] font-bold text-[#3B2A22]">{kovil.dressCode || 'Traditional Attire'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pickup Points & Included Amenities */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-white p-4 rounded-xl border border-[#C79A3B]/30 space-y-2">
              <h4 className="font-heading font-bold text-xs text-[#5C1A1A] uppercase tracking-wider">
                Boarding & Pickup Points
              </h4>
              <ul className="space-y-1 text-xs text-[#3B2A22]">
                {trip.pickupPoints.map((pt, i) => (
                  <li key={i} className="flex items-center space-x-1.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#3E7B4F] shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#C79A3B]/30 space-y-2">
              <h4 className="font-heading font-bold text-xs text-[#5C1A1A] uppercase tracking-wider">
                Package Included Privileges
              </h4>
              <ul className="space-y-1 text-xs text-[#3B2A22]">
                {trip.features.map((ft, i) => (
                  <li key={i} className="flex items-center space-x-1.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C79A3B] shrink-0" />
                    <span>{ft}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Modal Booking Footer */}
        <div className="bg-[#5C1A1A] text-white p-4 sm:p-5 border-t border-[#C79A3B]/40 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div>
            <span className="text-[10px] text-[#C79A3B] font-bold uppercase tracking-wider block">Selected Package Trip</span>
            <p className="font-heading font-extrabold text-lg text-white">
              ₹{trip.pricePerSeat} <span className="text-xs text-[#FBF4E7]/80 font-normal">/ devotee</span>
            </p>
            <span className="text-[10px] text-emerald-400 font-bold">Seats Available: {trip.availableSeats} / 25 Max</span>
          </div>

          <button
            onClick={() => {
              onClose();
              onBookPackage(trip);
            }}
            className="w-full sm:w-auto sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white px-8 py-3 rounded-xl font-extrabold text-sm border border-[#C79A3B] shadow-lg flex items-center justify-center space-x-2 transition-all hover:scale-105"
          >
            <span>+ ADD TO BOOKING TRIP</span>
            <ArrowRight className="w-4 h-4 text-[#C79A3B]" />
          </button>
        </div>

      </div>
    </div>
  );
};
