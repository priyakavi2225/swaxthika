import React, { useState } from 'react';
import { Search, Calendar, Users, MapPin, Sparkles, ShieldCheck, Clock, Award, Star } from 'lucide-react';

interface HeroProps {
  onSearch: (destination: string, date: string, passengers: number) => void;
  openBookingFlow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onSearch, openBookingFlow }) => {
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [passengers, setPassengers] = useState(2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(destination, travelDate, passengers);
  };

  return (
    <div className="relative min-h-[540px] md:min-h-[580px] bg-[#5C1A1A] text-white overflow-hidden flex flex-col justify-between">
      {/* Background Image with Dark Sacred Gradient Overlays */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-luminosity scale-105 transform duration-1000"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&q=80&w=1920')`
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#5C1A1A] via-[#5C1A1A]/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#5C1A1A]/90 via-[#5C1A1A]/60 to-transparent" />

      {/* Hero Content Area */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 w-full my-auto">
        <div className="max-w-3xl space-y-4">
          
          {/* Temple Tag / Badge */}
          <div className="inline-flex items-center space-x-2 bg-[#A6231A]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#C79A3B]/50 text-xs text-[#FBF4E7] shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-[#C79A3B]" />
            <span className="font-semibold tracking-wide">South India’s #1 Devotional Day Trip Booking Platform</span>
          </div>

          {/* Title */}
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
            Book Your <span className="bg-gradient-to-r from-[#FBF4E7] via-[#C79A3B] to-[#E58F3B] bg-clip-text text-transparent">Sacred Journey</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-xl text-[#FBF4E7]/90 font-normal leading-relaxed max-w-2xl">
            Experience peaceful temple tours across South India with guaranteed VIP darshan passes, AC Volvo luxury coaches, pure vegetarian meals, and guided pooja sets.
          </p>

          {/* Key Value Pill Highlights */}
          <div className="flex flex-wrap gap-3 text-xs text-[#FBF4E7] pt-1">
            <span className="flex items-center space-x-1.5 bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-md border border-white/10">
              <ShieldCheck className="w-3.5 h-3.5 text-[#3E7B4F]" />
              <span>Confirmed VIP Darshan</span>
            </span>
            <span className="flex items-center space-x-1.5 bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-md border border-white/10">
              <Clock className="w-3.5 h-3.5 text-[#C79A3B]" />
              <span>Same-Day Departure & Return</span>
            </span>
            <span className="flex items-center space-x-1.5 bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-md border border-white/10">
              <Star className="w-3.5 h-3.5 text-[#E58F3B]" />
              <span>4.9★ Rated by 50,000+ Devotees</span>
            </span>
          </div>
        </div>

        {/* Search Bar Panel Card */}
        <div className="mt-8 bg-[#FBF4E7] rounded-xl p-4 sm:p-6 shadow-2xl border-2 border-[#C79A3B]/60 text-[#3B2A22]">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
            
            {/* Destination / Temple Input */}
            <div className="lg:col-span-4 space-y-1">
              <label className="block text-xs font-bold text-[#3B2A22] uppercase tracking-wider flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-[#A6231A]" />
                <span>Destination / Temple</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. Tirupati Balaji, Madurai, Rameshwaram..."
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-white text-[#3B2A22] placeholder-[#6E655D] px-3.5 py-2.5 rounded-lg border border-[#C79A3B]/40 focus:outline-none focus:ring-2 focus:ring-[#A6231A] text-sm font-medium shadow-sm"
                />
              </div>
            </div>

            {/* Travel Date */}
            <div className="lg:col-span-3 space-y-1">
              <label className="block text-xs font-bold text-[#3B2A22] uppercase tracking-wider flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-[#A6231A]" />
                <span>Travel Date</span>
              </label>
              <input
                type="date"
                value={travelDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full bg-white text-[#3B2A22] px-3.5 py-2.5 rounded-lg border border-[#C79A3B]/40 focus:outline-none focus:ring-2 focus:ring-[#A6231A] text-sm font-medium shadow-sm"
              />
            </div>

            {/* Number of Passengers */}
            <div className="lg:col-span-2 space-y-1">
              <label className="block text-xs font-bold text-[#3B2A22] uppercase tracking-wider flex items-center space-x-1">
                <Users className="w-3.5 h-3.5 text-[#A6231A]" />
                <span>Devotees</span>
              </label>
              <select
                value={passengers}
                onChange={(e) => setPassengers(Number(e.target.value))}
                className="w-full bg-white text-[#3B2A22] px-3.5 py-2.5 rounded-lg border border-[#C79A3B]/40 focus:outline-none focus:ring-2 focus:ring-[#A6231A] text-sm font-medium shadow-sm"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'Passenger' : 'Passengers'}
                  </option>
                ))}
              </select>
            </div>

            {/* Search CTA Button */}
            <div className="lg:col-span-3">
              <button
                type="submit"
                className="sacred-btn w-full bg-[#A6231A] hover:bg-[#801B14] text-white py-2.5 px-4 rounded-lg text-sm font-bold flex items-center justify-center space-x-2 shadow-md border border-[#C79A3B]/40"
              >
                <Search className="w-4 h-4 text-[#C79A3B]" />
                <span>Search Day Trips</span>
              </button>
            </div>

          </form>

          {/* Quick Filter Tag Buttons */}
          <div className="mt-3.5 pt-3 border-t border-[#C79A3B]/20 flex items-center flex-wrap gap-2 text-xs">
            <span className="text-[#6E655D] font-medium">Trending Trips:</span>
            {['Tirupati Balaji VIP', 'Madurai Meenakshi', 'Rameshwaram Tirthas', 'Palani Murugan', 'Tanjore Big Temple'].map((tag) => (
              <button
                key={tag}
                onClick={() => { setDestination(tag); openBookingFlow(); }}
                className="bg-[#C79A3B]/10 hover:bg-[#A6231A] hover:text-white text-[#5C1A1A] px-2.5 py-1 rounded-md transition-colors text-xs font-semibold border border-[#C79A3B]/30"
              >
                {tag}
              </button>
            ))}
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
