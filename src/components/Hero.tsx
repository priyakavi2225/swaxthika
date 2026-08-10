import React from 'react';
import { Sparkles, Compass, Ticket } from 'lucide-react';

interface HeroProps {
  onSearch: (destination: string, date: string, numPassengers: number) => void;
  openBookingFlow: () => void;
  openCustomPackageBuilder?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onSearch, openBookingFlow, openCustomPackageBuilder }) => {
  return (
    <div className="relative min-h-[500px] sm:min-h-[580px] lg:min-h-[640px] flex items-center justify-center overflow-hidden rounded-3xl border-2 border-[#C79A3B]/40 shadow-2xl mx-3 sm:mx-6 my-4 bg-[#3B2A22]">
      
      {/* Background Image with Dark Vignette */}
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('./hero-bg.jpg')` }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40 backdrop-blur-[1px]" />
      </div>

      <div className="relative z-10 w-full max-w-5xl px-6 py-12 flex flex-col justify-between space-y-8">
        
        {/* Top Sacred Badge & Title */}
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-[#5C1A1A]/90 text-[#C79A3B] px-3.5 py-1.5 rounded-full border border-[#C79A3B]/60 shadow-lg backdrop-blur-md">
            <Sparkles className="w-4 h-4" />
            <span className="font-extrabold tracking-wider uppercase text-[11px] sm:text-xs">South India’s #1 Devotional Day Trip Platform</span>
          </div>

          {/* Royal Title */}
          <div className="space-y-2">
            <h1 className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-[1.1] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              Book Your <br />
              <span className="bg-gradient-to-r from-[#FBF4E7] via-[#C79A3B] to-[#E58F3B] bg-clip-text text-transparent font-extrabold">
                Sacred Circuit
              </span>
            </h1>
          </div>

          {/* Subtitle Text */}
          <p className="hidden sm:block text-base sm:text-lg text-[#FBF4E7]/90 font-semibold leading-relaxed max-w-lg drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            Experience peaceful multi-temple circuit packages across South India with guaranteed <span className="text-[#C79A3B] font-bold">VIP darshan passes</span>, single luxury AC bus (max 25 seats), pure veg meals, and guided pooja sets.
          </p>

        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-4">
          <button
            onClick={() => onSearch('', '', 1)}
            className="sacred-btn min-h-[44px] bg-[#A6231A] hover:bg-[#801B14] text-[#FBF4E7] px-6 py-3.5 rounded-xl text-sm sm:text-base font-heading font-extrabold border border-[#C79A3B] shadow-2xl transition-all hover:scale-105 flex items-center justify-center space-x-2"
          >
            <Compass className="w-5 h-5 text-[#C79A3B]" />
            <span>Explore Circuit Packages</span>
          </button>
          
          {openCustomPackageBuilder && (
            <button
              onClick={openCustomPackageBuilder}
              className="sacred-btn min-h-[44px] bg-[#3E7B4F] hover:bg-[#2E5E3B] text-white px-6 py-3.5 rounded-xl text-sm sm:text-base font-heading font-extrabold border border-[#C79A3B] shadow-2xl transition-all hover:scale-105 flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-5 h-5 text-[#C79A3B]" />
              <span>✨ Build Custom Package</span>
            </button>
          )}

          <button
            onClick={openBookingFlow}
            className="sacred-btn min-h-[44px] bg-black/60 hover:bg-black/80 backdrop-blur-md text-[#FBF4E7] border-2 border-[#C79A3B]/60 hover:border-[#C79A3B] px-6 py-3.5 rounded-xl text-sm sm:text-base font-heading font-extrabold shadow-xl transition-all hover:scale-105 flex items-center justify-center space-x-2"
          >
            <Ticket className="w-5 h-5 text-[#C79A3B]" />
            <span>Quick Book Tickets</span>
          </button>
        </div>

      </div>

    </div>
  );
};
