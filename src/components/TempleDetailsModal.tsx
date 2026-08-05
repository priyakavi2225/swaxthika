import React, { useState } from 'react';
import { TempleDetail, TempleTrip } from '../types';
import { MapPin, Clock, Star, X, CheckCircle2, Navigation, Sparkles, Calendar, BookOpen, User, ShieldCheck } from 'lucide-react';

interface TempleDetailsModalProps {
  temple: TempleDetail | null;
  trip?: TempleTrip;
  onClose: () => void;
  onBookTrip: (tripId?: string) => void;
  onBookDarshan?: (details: { date: string; slot: string; devotees: number }) => void;
  viewMode?: 'history' | 'darshanam';
}

export const TempleDetailsModal: React.FC<TempleDetailsModalProps> = ({
  temple,
  trip,
  onClose,
  onBookTrip,
  onBookDarshan,
  viewMode = 'history'
}) => {
  const [darshanDate, setDarshanDate] = useState('');
  const [darshanSlot, setDarshanSlot] = useState('');
  const [devoteeCount, setDevoteeCount] = useState(1);

  if (!temple) return null;

  const fallbackTimings = temple.poojaTimings && temple.poojaTimings.length > 0 ? temple.poojaTimings : [
    { name: 'Suprabhata Darshanam', time: '03:00 AM - 04:30 AM' },
    { name: 'General Darshanam', time: '06:00 AM - 01:00 PM' },
    { name: 'Special VIP Darshanam', time: '02:00 PM - 05:00 PM' },
    { name: 'Evening Darshanam', time: '06:00 PM - 09:00 PM' }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center animate-fadeIn p-0">
      <div className="bg-[#FBF4E7] w-full h-full md:flex text-[#3B2A22] relative overflow-hidden">
        
        {/* Left Side: Full Image */}
        <div className="relative w-full md:w-1/2 lg:w-2/5 h-64 md:h-full bg-[#3B2A22] shrink-0">
          <img 
            src={temple.bannerImage || './trip-shape-3.jpg'} 
            alt={temple.name}
            className="w-full h-full object-cover"
          />

          {/* Mobile Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 md:hidden bg-black/60 hover:bg-black/90 text-white p-2 rounded-full border border-white/20 transition-all z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 md:bottom-10 left-6 md:left-10 right-6 text-white space-y-2">
            <span className="bg-[#A6231A] text-white text-[10px] md:text-xs font-bold px-3 py-1 rounded uppercase tracking-wider inline-block shadow-sm">
              {temple.state} Temple Heritage
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-5xl text-[#FBF4E7] leading-tight drop-shadow-lg">
              {temple.name}
            </h2>
            <p className="text-xs lg:text-sm text-[#C79A3B] flex items-center space-x-1 font-semibold drop-shadow-md bg-black/40 px-2 py-1 rounded backdrop-blur-sm w-fit">
              <MapPin className="w-4 h-4" />
              <span>{temple.city}, {temple.state} • {temple.gopuramHeight}</span>
            </p>
          </div>
        </div>

        {/* Right Side: Scrollable Details */}
        <div className="w-full md:w-1/2 lg:w-3/5 h-[calc(100%-16rem)] md:h-full flex flex-col relative">
          
          {/* Desktop Close Button */}
          <button
            onClick={onClose}
            className="hidden md:flex absolute top-6 right-6 bg-white hover:bg-gray-100 text-[#3B2A22] p-2.5 rounded-full shadow-md transition-all z-10 border border-[#C79A3B]/30"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Scrollable Content Area */}
          {/* Scrollable Content Area */}
          <div className="p-6 md:p-8 lg:p-12 overflow-y-auto flex-1 custom-scrollbar">
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-[#5C1A1A] mb-6">
              {temple.name}
            </h2>
            
            {viewMode === 'history' ? (
              <div className="space-y-4">
                <h3 className="font-heading font-bold text-lg md:text-xl text-[#5C1A1A] flex items-center space-x-2 border-b border-[#C79A3B]/20 pb-3">
                  <BookOpen className="w-5 h-5 text-[#A6231A]" />
                  <span>Temple Story & Significance</span>
                </h3>
                <div className="bg-white p-6 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-4 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-10 rounded-bl-full pointer-events-none"></div>
                  <p className="text-sm md:text-base text-[#6E655D] leading-relaxed relative z-10">{temple.history}</p>
                  <p className="text-sm md:text-base text-[#6E655D] leading-relaxed relative z-10">{temple.significance}</p>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="space-y-4">
                  <h3 className="font-heading font-bold text-lg md:text-xl text-[#5C1A1A] flex items-center space-x-2 border-b border-[#C79A3B]/20 pb-3">
                    <Clock className="w-5 h-5 text-[#A6231A]" />
                    <span>General & Special Darshanam Timings</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    {fallbackTimings.map((pooja, idx) => (
                      <div key={idx} className="bg-[#FBF4E7] p-3.5 rounded-lg border border-[#C79A3B]/20 flex justify-between items-center hover:bg-[#C79A3B]/10 transition-colors">
                        <span className="font-bold text-[#3B2A22]">{pooja.name}</span>
                        <span className="text-[#A6231A] font-mono font-bold">{pooja.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-heading font-bold text-lg md:text-xl text-[#5C1A1A] flex items-center space-x-2 border-b border-[#C79A3B]/20 pb-3">
                    <Star className="w-5 h-5 text-[#A6231A]" />
                    <span>VIP Darshanam Details</span>
                  </h3>
                  <div className="bg-white p-4 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-2 text-sm md:text-base">
                    <p className="text-[#6E655D]">VIP Entry passes are pre-booked through Swaxthika Travel, ensuring immediate entry without waiting in general queues.</p>
                    <p className="text-[#3E7B4F] font-bold">Includes dedicated escort guide from bus to temple sanctum.</p>
                  </div>
                </div>

                {/* DARSHAN BOOKING BENTO BOX */}
                <div className="space-y-4">
                  <h3 className="font-heading font-bold text-lg md:text-xl text-[#5C1A1A] flex items-center space-x-2 border-b border-[#C79A3B]/20 pb-3">
                    <Calendar className="w-5 h-5 text-[#A6231A]" />
                    <span>Darshanam Slot Booking</span>
                  </h3>
                  <div className="bg-[#FBF4E7] p-5 rounded-xl border border-[#C79A3B]/40 shadow-sm space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-[#5C1A1A] uppercase">Select Date</label>
                        <input 
                          type="date" 
                          value={darshanDate}
                          onChange={(e) => setDarshanDate(e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full bg-white border border-[#C79A3B]/30 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-[#A6231A]/20 focus:border-[#A6231A] outline-none" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-[#5C1A1A] uppercase">Select Slot</label>
                        <select 
                          value={darshanSlot}
                          onChange={(e) => setDarshanSlot(e.target.value)}
                          className="w-full bg-white border border-[#C79A3B]/30 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-[#A6231A]/20 focus:border-[#A6231A] outline-none"
                        >
                          <option value="">Choose a Slot</option>
                          {fallbackTimings.map((t, i) => (
                            <option key={i} value={`${t.name} (${t.time})`}>{t.name} - {t.time}</option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-[#5C1A1A] uppercase">Devotees</label>
                        <input 
                          type="number" 
                          min="1" 
                          max="10" 
                          value={devoteeCount}
                          onChange={(e) => setDevoteeCount(parseInt(e.target.value))}
                          className="w-full bg-white border border-[#C79A3B]/30 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-[#A6231A]/20 focus:border-[#A6231A] outline-none" 
                        />
                      </div>
                    </div>
                    <button 
                      onClick={() => onBookDarshan?.({ date: darshanDate, slot: darshanSlot, devotees: devoteeCount })}
                      disabled={!darshanDate || !darshanSlot}
                      className="w-full bg-[#A6231A] hover:bg-[#801B14] disabled:bg-gray-400 text-white font-bold py-3 rounded-lg shadow-md transition-all flex justify-center items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      Book Darshanam Now
                    </button>
                  </div>
                </div>
                
                {(temple.festivals || []).length > 0 && (
                  <div className="space-y-4">
                    <h3 className="font-heading font-bold text-lg md:text-xl text-[#5C1A1A] flex items-center space-x-2 border-b border-[#C79A3B]/20 pb-3">
                      <Calendar className="w-5 h-5 text-[#A6231A]" />
                      <span>Major Temple Festivals</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {(temple.festivals || []).map((festival, idx) => (
                        <div key={idx} className="bg-white p-4 rounded-xl border border-[#C79A3B]/30 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                          <div>
                            <span className="font-bold text-[#A6231A] text-base block mb-1">{festival.name}</span>
                            <p className="text-[#6E655D] text-xs md:text-sm leading-relaxed mb-3">{festival.description}</p>
                          </div>
                          <div className="self-start text-xs bg-[#FBF4E7] text-[#5C1A1A] px-2 py-1 rounded font-semibold border border-[#C79A3B]/20">
                            {festival.date}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sticky CTA Footer */}
          <div className="p-4 md:p-6 lg:p-8 bg-white border-t border-[#C79A3B]/30 flex items-center justify-between gap-4 sticky bottom-0 z-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
            <div>
              <span className="text-xs md:text-sm text-[#6E655D] font-bold uppercase block">One Day Trip Package</span>
              <span className="font-heading font-bold text-[#A6231A] text-lg md:text-xl">VIP Darshan + Volvo Bus Included</span>
            </div>

            <div className="flex gap-3 shrink-0">
              <button
                onClick={onClose}
                className="hidden sm:block bg-gray-100 hover:bg-gray-200 text-[#3B2A22] px-6 py-3 rounded-xl text-sm font-bold transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onClose();
                  onBookTrip(trip?.id);
                }}
                className="sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white px-6 md:px-8 py-3 rounded-xl text-sm md:text-base font-bold border border-[#C79A3B]/40 shadow-xl flex items-center space-x-2"
              >
                <Sparkles className="w-5 h-5 text-[#C79A3B]" />
                <span>Book Day Trip Now</span>
              </button>
            </div>
          </div>

        </div>
        
      </div>
    </div>
  );
};
