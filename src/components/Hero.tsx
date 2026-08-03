import React, { useState, useEffect } from 'react';
import { Sparkles, ShieldCheck, Clock, Star } from 'lucide-react';

interface HeroProps {
  onSearch: (destination: string, date: string, passengers: number) => void;
  openBookingFlow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onSearch, openBookingFlow }) => {
  const [currentBg, setCurrentBg] = useState(0);
  const backgrounds = [
    '/bg1.jpg',
    '/bg2.jpg',
    '/bg3.jpg',
    '/bg4.jpg'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgrounds.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-[800px] md:min-h-screen bg-black text-white overflow-hidden flex flex-col justify-between">
      {/* Animated Slideshow Background */}
      <div className="absolute inset-0 overflow-hidden z-0 bg-black">
        {backgrounds.map((bg, index) => (
          <div
            key={bg}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out ${
              currentBg === index ? 'opacity-100 saturate-150 contrast-110 brightness-105 scale-105' : 'opacity-0 scale-100'
            }`}
            style={{ backgroundImage: `url('${bg}')` }}
          />
        ))}
        {/* Gradient overlays to ensure text readability without red tint */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
      </div>

      {/* Hero Content Area */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-32 w-full my-auto flex items-center flex-grow min-h-[700px]">

        {/* Foreground Text Content */}
        <div className="max-w-3xl space-y-6 text-left relative z-10">
          
          {/* Temple Tag / Badge */}
          <div className="inline-flex items-center space-x-2 bg-[#A6231A]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#C79A3B]/50 text-xs text-[#FBF4E7] shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-[#C79A3B]" />
            <span className="font-semibold tracking-wide">South India’s #1 Devotional Day Trip Booking Platform</span>
          </div>

          {/* Title */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-tight drop-shadow-lg">
            Book Your <br className="hidden sm:block" /> <span className="bg-gradient-to-r from-[#FBF4E7] via-[#C79A3B] to-[#E58F3B] bg-clip-text text-transparent">Sacred Journey</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-[#FBF4E7]/90 font-medium leading-relaxed max-w-2xl drop-shadow-md">
            Experience peaceful temple tours across South India with guaranteed VIP darshan passes, AC Volvo luxury coaches, pure vegetarian meals, and guided pooja sets.
          </p>

          {/* Key Value Pill Highlights */}
          <div className="flex flex-wrap gap-3 text-xs text-[#FBF4E7] pt-2">
            <span className="flex items-center space-x-1.5 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-md border border-white/20 shadow-md">
              <ShieldCheck className="w-4 h-4 text-[#3E7B4F]" />
              <span className="font-semibold">Confirmed VIP Darshan</span>
            </span>
            <span className="flex items-center space-x-1.5 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-md border border-white/20 shadow-md">
              <Clock className="w-4 h-4 text-[#C79A3B]" />
              <span className="font-semibold">Same-Day Departure & Return</span>
            </span>
            <span className="flex items-center space-x-1.5 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-md border border-white/20 shadow-md">
              <Star className="w-4 h-4 text-[#E58F3B]" />
              <span className="font-semibold">4.9★ Rated by 50,000+ Devotees</span>
            </span>
          </div>
        </div>
      </div>

      {/* Statistics Strip */}
      <div className="relative bg-[#3B2A22] text-[#FBF4E7] border-t border-[#C79A3B]/40 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          
          <div className="space-y-0.5">
            <p className="font-heading font-extrabold text-2xl sm:text-3xl text-[#C79A3B]">100+</p>
            <p className="text-xs text-[#FBF4E7]/80 uppercase tracking-wider font-semibold">Temple Trips</p>
          </div>

          <div className="space-y-0.5">
            <p className="font-heading font-extrabold text-2xl sm:text-3xl text-[#C79A3B]">50K+</p>
            <p className="text-xs text-[#FBF4E7]/80 uppercase tracking-wider font-semibold">Happy Devotees</p>
          </div>

          <div className="space-y-0.5">
            <p className="font-heading font-extrabold text-2xl sm:text-3xl text-[#C79A3B]">25+</p>
            <p className="text-xs text-[#FBF4E7]/80 uppercase tracking-wider font-semibold">Cities Connected</p>
          </div>

          <div className="space-y-0.5">
            <p className="font-heading font-extrabold text-2xl sm:text-3xl text-[#C79A3B]">4.9 / 5</p>
            <p className="text-xs text-[#FBF4E7]/80 uppercase tracking-wider font-semibold">Devotee Rating</p>
          </div>

        </div>
      </div>
    </div>
  );
};
