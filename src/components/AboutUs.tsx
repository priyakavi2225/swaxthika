import React from 'react';
import { ShieldCheck, Award, Heart, Sparkles, CheckCircle2, Users, Compass, Phone } from 'lucide-react';

interface AboutUsProps {
  openBookingFlow: () => void;
}

export const AboutUs: React.FC<AboutUsProps> = ({ openBookingFlow }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Banner */}
      <div className="text-center space-y-3 mb-6">
        <span className="text-[#A6231A] text-[11px] font-bold uppercase tracking-wider">
          Our Heritage & Devotional Legacy
        </span>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#5C1A1A] drop-shadow-sm flex items-center justify-center gap-3">
          <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-[#C79A3B]" />
          <span>Connecting Devotees to Divine Temples Since 2012</span>
        </h1>
        <p className="text-sm sm:text-base font-bold text-[#5C1A1A] max-w-2xl mx-auto leading-relaxed">
          Swaxthika Travel was founded with a singular sacred mission: to make spiritual pilgrimage across South India peaceful, affordable, safe, and memorable for families, senior citizens, and solo devotees.
        </p>
      </div>

      {/* Mission & Vision Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div className="sacred-card bg-white p-6 rounded-2xl border border-[#C79A3B]/30 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-[#A6231A] text-white flex items-center justify-center">
            <Compass className="w-5 h-5 text-[#C79A3B]" />
          </div>
          <h3 className="font-heading font-bold text-lg text-[#5C1A1A]">Our Sacred Mission</h3>
          <p className="text-xs text-[#6E655D] leading-relaxed">
            To provide hassle-free one-day temple tours with guaranteed VIP darshan tokens, comfortable AC coaches, pure sattvic vegetarian meals, and authentic pooja sets so devotees can focus purely on prayer and spiritual peace.
          </p>
        </div>

        <div className="sacred-card bg-white p-6 rounded-2xl border border-[#C79A3B]/30 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-[#5C1A1A] text-white flex items-center justify-center">
            <Award className="w-5 h-5 text-[#C79A3B]" />
          </div>
          <h3 className="font-heading font-bold text-lg text-[#5C1A1A]">Our Devotional Vision</h3>
          <p className="text-xs text-[#6E655D] leading-relaxed">
            To preserve and promote Dravidian and South Indian temple heritage by connecting over 100,000 devotees annually to ancient shrines through ethical, transparent, and technology-backed pilgrimage services.
          </p>
        </div>

      </div>

      {/* Why Choose Us Grid */}
      <div className="bg-white p-8 rounded-2xl border border-[#C79A3B]/30 shadow-sm space-y-6">
        <div className="text-center space-y-1">
          <h2 className="font-heading font-extrabold text-2xl text-[#5C1A1A]">Why Devotees Choose Swaxthika Travel</h2>
          <p className="text-xs text-[#6E655D]">Thoughtful care at every step of your sacred journey.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-xs">
          
          <div className="space-y-1.5 p-4 bg-[#FBF4E7]/60 rounded-xl border border-[#C79A3B]/20">
            <div className="flex items-center space-x-2 font-bold text-[#A6231A]">
              <ShieldCheck className="w-5 h-5 text-[#A6231A]" />
              <span className="text-sm">Pre-Booked VIP Queue Passes</span>
            </div>
            <p className="text-[#6E655D]">Skip hours of standing in general lines with pre-arranged Special Entry tokens.</p>
          </div>

          <div className="space-y-1.5 p-4 bg-[#FBF4E7]/60 rounded-xl border border-[#C79A3B]/20">
            <div className="flex items-center space-x-2 font-bold text-[#A6231A]">
              <CheckCircle2 className="w-5 h-5 text-[#3E7B4F]" />
              <span className="text-sm">Pure Vegetarian Meals Included</span>
            </div>
            <p className="text-[#6E655D]">Hygienic, traditional South Indian breakfast and lunch prepared without onion & garlic.</p>
          </div>

          <div className="space-y-1.5 p-4 bg-[#FBF4E7]/60 rounded-xl border border-[#C79A3B]/20">
            <div className="flex items-center space-x-2 font-bold text-[#A6231A]">
              <Users className="w-5 h-5 text-[#C79A3B]" />
              <span className="text-sm">Senior Citizen Care</span>
            </div>
            <p className="text-[#6E655D]">Low-floor bus boarding, wheelchair assistance, and dedicated temple escorts.</p>
          </div>

        </div>
      </div>

      {/* Photo Gallery Grid */}
      <div className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl text-[#5C1A1A]">Sacred Temple Moments & Gallery</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            'https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&q=80&w=600'
          ].map((url, idx) => (
            <div key={idx} className="h-40 rounded-xl overflow-hidden border border-[#C79A3B]/30 shadow-sm hover:scale-105 transition-transform duration-300">
              <img src={url} alt="Temple Gallery" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
