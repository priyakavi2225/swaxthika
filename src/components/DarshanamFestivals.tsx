import React from 'react';
import { TempleDetail } from '../types';
import { Clock, Calendar, Star } from 'lucide-react';

interface DarshanamFestivalsProps {
  temples: TempleDetail[];
}

export const DarshanamFestivals: React.FC<DarshanamFestivalsProps> = ({ temples }) => {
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {temples.map((temple) => (
          <div key={temple.id} className="bg-white rounded-2xl border border-[#C79A3B]/30 overflow-hidden shadow-lg flex flex-col hover:shadow-xl transition-shadow">
            <div className="h-48 relative">
              <img src={temple.bannerImage} alt={temple.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <span className="text-[10px] text-[#C79A3B] font-bold uppercase block mb-1">{temple.city}, {temple.state}</span>
                <h2 className="font-heading font-bold text-xl">{temple.name}</h2>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col space-y-6">
              
              {/* Darshan Timings */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-[#A6231A] border-b border-[#C79A3B]/20 pb-2">
                  <Clock className="w-5 h-5" />
                  <h3 className="font-bold text-sm uppercase tracking-wider">Regular Darshan Timings</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {temple.poojaTimings.map((timing, idx) => (
                    <div key={idx} className="bg-[#FBF4E7] p-2 rounded-lg border border-[#C79A3B]/10">
                      <span className="block text-[10px] font-bold text-[#A6231A]">{timing.name}</span>
                      <span className="block text-xs font-semibold text-[#3B2A22]">{timing.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upcoming Festivals */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-[#A6231A] border-b border-[#C79A3B]/20 pb-2">
                  <Calendar className="w-5 h-5" />
                  <h3 className="font-bold text-sm uppercase tracking-wider">Upcoming Festivals & Special Darshan</h3>
                </div>
                {temple.festivals && temple.festivals.length > 0 ? (
                  <div className="space-y-3">
                    {temple.festivals.map((festival, idx) => (
                      <div key={idx} className="bg-white border-l-4 border-[#C79A3B] pl-3 py-1">
                        <div className="flex justify-between items-start">
                          <h4 className="text-sm font-bold text-[#5C1A1A]">{festival.name}</h4>
                          <span className="bg-[#A6231A] text-white text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ml-2">
                            {festival.date}
                          </span>
                        </div>
                        <p className="text-xs text-[#6E655D] mt-1">{festival.description}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-xs text-[#6E655D] italic">
                    No major festivals announced currently.
                  </div>
                )}
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
