import React, { useState } from 'react';
import { TempleDetail } from '../types';
import { Star, Search } from 'lucide-react';
import { TempleDetailsModal } from './TempleDetailsModal';

interface DarshanamFestivalsProps {
  temples: TempleDetail[];
  openBookingFlow: () => void;
  onBookDarshan?: (details: { date: string; slot: string; devotees: number }, temple: TempleDetail) => void;
}

export const DarshanamFestivals: React.FC<DarshanamFestivalsProps> = ({ temples, openBookingFlow, onBookDarshan }) => {
  const [selectedTemple, setSelectedTemple] = useState<TempleDetail | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      <div className="text-center space-y-2 mb-8">
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#5C1A1A] drop-shadow-sm flex items-center justify-center gap-3">
          <Star className="w-8 h-8 text-[#C79A3B]" />
          <span>Darshanam & Festivals Schedule</span>
        </h1>
        <p className="text-sm font-bold text-[#5C1A1A]">
          Plan your spiritual journey around auspicious timings and grand temple festivals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {temples.map((temple) => (
          <div key={temple.id} className="sacred-card bg-white rounded-xl overflow-hidden border border-[#C79A3B]/30 flex flex-col justify-between group cursor-pointer" onClick={() => setSelectedTemple(temple)}>
            
              <div className="relative aspect-square w-full bg-[#3B2A22] overflow-hidden">
              <img src={temple.bannerImage} alt={temple.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <span className="absolute top-3 left-3 bg-[#5C1A1A] text-white text-[10px] font-bold px-2.5 py-0.5 rounded uppercase shadow-sm">
                {temple.city}, {temple.state}
              </span>
              <div className="absolute bottom-4 left-4 right-4 flex flex-col text-white space-y-1">
                <h3 className="font-heading font-extrabold text-xl text-[#FBF4E7] drop-shadow-md">{temple.name}</h3>
                <div className="flex justify-end items-center w-full mt-2">
                   <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded backdrop-blur-sm border border-white/30 flex items-center gap-1"><Search className="w-3 h-3"/> View Timings & Festivals</span>
                </div>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Full-Screen Details Modal */}
      <TempleDetailsModal
        temple={selectedTemple}
        onClose={() => setSelectedTemple(null)}
        onBookTrip={() => {
          setSelectedTemple(null);
          openBookingFlow();
        }}
        onBookDarshan={
          onBookDarshan && selectedTemple 
            ? (details) => {
                onBookDarshan(details, selectedTemple);
                setSelectedTemple(null);
              } 
            : undefined
        }
        viewMode="darshanam"
      />
    </div>
  );
};
