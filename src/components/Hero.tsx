import React from 'react';
import { Sparkles } from 'lucide-react';

interface HeroProps {
  onSearch: (destination: string, date: string, passengers: number) => void;
  openBookingFlow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onSearch, openBookingFlow }) => {

  return (
    <div className="relative min-h-[800px] md:min-h-screen bg-black text-white overflow-hidden flex flex-col justify-between">
      {/* Animated Slideshow Background */}
      <div className="absolute inset-0 overflow-hidden z-0 bg-black">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('/hero-bg.jpg')` }}
        />
      </div>

      {/* Hero Content Area */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-32 w-full flex-grow">

        {/* Foreground Text Content */}
        <div className="max-w-md space-y-5 text-left relative z-10 pt-8">
          
          {/* Temple Tag / Badge */}
          <div className="inline-flex items-center space-x-2 text-xs text-[#5C1A1A]">
            <Sparkles className="w-4 h-4 text-[#A6231A]" />
            <span className="font-extrabold tracking-wide uppercase">South India’s #1 Devotional Day Trip Platform</span>
          </div>

          {/* Title */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl text-[#3B2A22] tracking-tight leading-tight">
            Book Your <br className="hidden sm:block" /> <span className="text-[#A6231A]">Sacred Journey</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-[#3B2A22] font-extrabold leading-relaxed max-w-md">
            Experience peaceful temple tours across South India with guaranteed VIP darshan passes, AC Volvo luxury coaches, pure vegetarian meals, and guided pooja sets.
          </p>

        </div>
      </div>

    </div>

  );
};
