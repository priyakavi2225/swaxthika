import React from 'react';
import { TempleDetail, TempleTrip } from '../types';
import { MapPin, Clock, Star, X, CheckCircle2, Navigation, Sparkles, Calendar, BookOpen, User, ShieldCheck } from 'lucide-react';

interface TempleDetailsModalProps {
  temple: TempleDetail | null;
  trip?: TempleTrip;
  onClose: () => void;
  onBookTrip: (tripId?: string) => void;
}

export const TempleDetailsModal: React.FC<TempleDetailsModalProps> = ({
  temple,
  trip,
  onClose,
  onBookTrip
}) => {
  if (!temple) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-[#FBF4E7] w-full max-w-4xl rounded-2xl border-2 border-[#C79A3B] shadow-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col text-[#3B2A22]">
        
        {/* Banner with Close Button */}
        <div className="relative h-64 bg-[#3B2A22] shrink-0">
          <img 
            src={temple.bannerImage} 
            alt={temple.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#5C1A1A] via-black/40 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/60 hover:bg-black/90 text-white p-2 rounded-full border border-white/20 transition-all z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 text-white space-y-1">
            <span className="bg-[#A6231A] text-white text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
              {temple.state} Temple Heritage
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#FBF4E7]">
              {temple.name}
            </h2>
            <p className="text-xs text-[#C79A3B] flex items-center space-x-1 font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              <span>{temple.city}, {temple.state} • {temple.gopuramHeight}</span>
            </p>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-4 rounded-xl border border-[#C79A3B]/30 shadow-sm text-xs">
            <div>
              <span className="text-[10px] text-[#6E655D] font-bold uppercase block">Rating</span>
              <div className="flex items-center space-x-1 font-bold text-[#A6231A]">
                <Star className="w-4 h-4 fill-[#C79A3B] text-[#C79A3B]" />
                <span>{temple.rating} / 5.0</span>
              </div>
            </div>

            <div>
              <span className="text-[10px] text-[#6E655D] font-bold uppercase block">Gopuram Tower</span>
              <span className="font-bold text-[#3B2A22]">{temple.gopuramHeight}</span>
            </div>

            <div>
              <span className="text-[10px] text-[#6E655D] font-bold uppercase block">Dress Code</span>
              <span className="font-bold text-[#3E7B4F]">Strict Traditional</span>
            </div>

            <div>
              <span className="text-[10px] text-[#6E655D] font-bold uppercase block">VIP Entry</span>
              <span className="font-bold text-[#A6231A]">Available on Trip</span>
            </div>
          </div>

          {/* Temple History & Spiritual Significance */}
          <div className="space-y-3 bg-white p-5 rounded-xl border border-[#C79A3B]/30">
            <h3 className="font-heading font-bold text-base text-[#5C1A1A] flex items-center space-x-2 border-b border-[#C79A3B]/20 pb-2">
              <BookOpen className="w-4 h-4 text-[#A6231A]" />
              <span>History & Spiritual Significance</span>
            </h3>
            <p className="text-xs text-[#6E655D] leading-relaxed">{temple.history}</p>
            <p className="text-xs text-[#3B2A22] font-semibold bg-[#FBF4E7] p-3 rounded-lg border border-[#C79A3B]/30">
              ✨ <strong>Sacred Significance:</strong> {temple.significance}
            </p>
          </div>

          {/* Pooja Timings & Seva Schedule */}
          <div className="space-y-3 bg-white p-5 rounded-xl border border-[#C79A3B]/30">
            <h3 className="font-heading font-bold text-base text-[#5C1A1A] flex items-center space-x-2 border-b border-[#C79A3B]/20 pb-2">
              <Clock className="w-4 h-4 text-[#A6231A]" />
              <span>Pooja Timings & Daily Seva Schedule</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {temple.poojaTimings.map((pooja, idx) => (
                <div key={idx} className="bg-[#FBF4E7] p-2.5 rounded-lg border border-[#C79A3B]/20 flex justify-between items-center">
                  <span className="font-bold text-[#3B2A22]">{pooja.name}</span>
                  <span className="text-[#A6231A] font-mono font-bold">{pooja.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Dress Code Guidelines */}
          <div className="bg-[#5C1A1A] text-white p-4 rounded-xl border border-[#C79A3B]/40 space-y-1 text-xs">
            <span className="font-heading font-bold text-sm text-[#C79A3B] block uppercase tracking-wider">
              Dress Code & Temple Guidelines
            </span>
            <p className="text-[#FBF4E7]/90">{temple.dressCode}</p>
          </div>

          {/* Nearby Attractions */}
          <div className="space-y-2 bg-white p-5 rounded-xl border border-[#C79A3B]/30 text-xs">
            <h4 className="font-heading font-bold text-sm text-[#5C1A1A] uppercase tracking-wider">
              Nearby Holy Sites Included on Tour
            </h4>
            <div className="flex flex-wrap gap-2">
              {temple.nearbyAttractions.map((att, idx) => (
                <span key={idx} className="bg-[#FBF4E7] text-[#3B2A22] px-3 py-1 rounded-full border border-[#C79A3B]/30 font-semibold text-xs flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#3E7B4F]" />
                  <span>{att}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Devotee Reviews */}
          <div className="space-y-3 bg-white p-5 rounded-xl border border-[#C79A3B]/30 text-xs">
            <h4 className="font-heading font-bold text-sm text-[#5C1A1A] uppercase tracking-wider">
              Devotee Experiences & Reviews
            </h4>
            <div className="space-y-3">
              {temple.reviews.map((rev, idx) => (
                <div key={idx} className="bg-[#FBF4E7]/60 p-3 rounded-lg border border-[#C79A3B]/20 space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-[#3B2A22] flex items-center space-x-1">
                      <User className="w-3.5 h-3.5 text-[#A6231A]" />
                      <span>{rev.devotee}</span>
                    </span>
                    <span className="text-[#C79A3B] font-bold">★ {rev.rating}.0</span>
                  </div>
                  <p className="text-[#6E655D] italic">"{rev.comment}"</p>
                  <span className="text-[10px] text-gray-400 block">{rev.date}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Sticky CTA Footer */}
        <div className="p-4 bg-white border-t border-[#C79A3B]/30 flex items-center justify-between gap-4">
          <div>
            <span className="text-[10px] text-[#6E655D] font-bold uppercase block">One Day Trip Package</span>
            <span className="font-heading font-bold text-[#A6231A] text-lg">VIP Darshan + Volvo Bus Included</span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="bg-gray-100 text-[#3B2A22] px-4 py-2 rounded-lg text-xs font-bold"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onBookTrip(trip?.id);
              }}
              className="sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white px-5 py-2 rounded-lg text-xs font-bold border border-[#C79A3B]/40 shadow-md flex items-center space-x-1"
            >
              <Sparkles className="w-4 h-4 text-[#C79A3B]" />
              <span>Book Day Trip Now</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
