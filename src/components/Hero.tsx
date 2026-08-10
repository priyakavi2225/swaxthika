import React, { useState } from 'react';
import { Sparkles, Compass, Ticket } from 'lucide-react';

interface HeroProps {
  onSearch: (destination: string, date: string, passengers: number) => void;
  openBookingFlow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onSearch, openBookingFlow }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative min-h-[750px] md:min-h-screen bg-gradient-to-br from-[#5C1A1A] via-[#3B2A22] to-[#2B1B15] text-white overflow-hidden flex flex-col justify-between">
      {/* High-Performance Animated Hero Background */}
      <div className="absolute inset-0 overflow-hidden z-0 bg-gradient-to-br from-[#5C1A1A] via-[#3B2A22] to-[#2B1B15]">
        <img
          src="./hero-bg.jpg"
          alt="Temple Sacred Background"
          fetchPriority="high"
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        {/* Multi-stage Contrast Vignette Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B15] via-transparent to-black/40 z-10" />
      </div>

      {/* Hero Content Area */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 w-full flex-grow flex flex-col justify-between z-20">

        {/* Glassmorphism Foreground Text Container */}
        <div className="max-w-xl space-y-6 text-left pt-6 sm:pt-10">
          
          {/* Temple Tag / Badge */}
          <div className="hidden sm:inline-flex items-center space-x-2 text-xs text-[#FBF4E7] bg-[#5C1A1A]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#C79A3B]/60 shadow-lg">
            <Sparkles className="w-4 h-4 text-[#C79A3B] animate-spin" style={{ animationDuration: '6s' }} />
            <span className="font-extrabold tracking-wider uppercase text-[11px] sm:text-xs">South India’s #1 Devotional Day Trip Platform</span>
          </div>

          {/* Royal Cinzel Title */}
          <div className="space-y-2">
            <h1 className="font-cinzel font-black text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-[1.1] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              Book Your <br />
              <span className="bg-gradient-to-r from-[#FBF4E7] via-[#C79A3B] to-[#E58F3B] bg-clip-text text-transparent font-extrabold">
                Sacred Journey
              </span>
            </h1>
          </div>

          {/* Subtitle Text */}
          <p className="hidden sm:block text-base sm:text-lg text-[#FBF4E7]/90 font-semibold leading-relaxed max-w-lg drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            Experience peaceful temple tours across South India with guaranteed <span className="text-[#C79A3B] font-bold">VIP darshan passes</span>, AC Volvo luxury coaches, pure vegetarian meals, and guided pooja sets.
          </p>

        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-6">
          <button
            onClick={() => onSearch('', '', 1)}
            className="sacred-btn min-h-[44px] bg-[#A6231A] hover:bg-[#801B14] text-[#FBF4E7] px-8 py-4 rounded-xl text-base sm:text-lg font-heading font-extrabold border border-[#C79A3B] shadow-2xl transition-all hover:scale-105 flex items-center justify-center space-x-2"
          >
            <Compass className="w-5 h-5 text-[#C79A3B]" />
            <span>Explore Temple Trips</span>
          </button>
          <button
            onClick={openBookingFlow}
            className="sacred-btn min-h-[44px] bg-black/60 hover:bg-black/80 backdrop-blur-md text-[#FBF4E7] border-2 border-[#C79A3B]/60 hover:border-[#C79A3B] px-8 py-4 rounded-xl text-base sm:text-lg font-heading font-extrabold shadow-xl transition-all hover:scale-105 flex items-center justify-center space-x-2"
          >
            <Ticket className="w-5 h-5 text-[#C79A3B]" />
            <span>Quick Book Tickets</span>
          </button>
        </div>

      </div>

    </div>
  );
};
