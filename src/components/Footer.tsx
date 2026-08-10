import React from 'react';
import { Phone, Mail, MapPin, Heart, Shield, Award, Sparkles, Send } from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
  openBookingFlow: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentTab, openBookingFlow }) => {
  return (
    <footer className="bg-[#5C1A1A] text-[#FBF4E7] border-t-2 border-[#C79A3B] pt-4 md:pt-12 pb-2 md:pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 pb-4 md:pb-10 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="space-y-2 md:space-y-4">
            <div className="flex items-center space-x-2 md:space-x-3">
              <div className="w-8 h-8 md:w-12 md:h-12 rounded-lg bg-gradient-to-br from-[#C79A3B] to-[#A6231A] p-0.5 shadow-md group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-[#FBF4E7] rounded-[7px] flex items-center justify-center border border-[#C79A3B]/40 overflow-hidden">
                  <img src="./hero-logo.jpg" alt="Swaxthika Travel Logo" className="w-full h-full object-cover" />
                </div>
              </div>
              <div>
                <span className="font-heading font-bold text-base md:text-xl text-white">Swaxthika Travel</span>
                <span className="block text-[8px] md:text-[10px] text-[#C79A3B] tracking-wider uppercase">Devotional Journeys, Sacred Memories</span>
              </div>
            </div>

            <p className="text-[10px] md:text-xs text-[#FBF4E7]/80 leading-relaxed">
              South India’s premier temple day trip travel service. We ensure peaceful darshan, comfortable AC coaches, pure vegetarian meals, and authentic pooja items for thousands of happy devotees daily.
            </p>

            <div className="flex items-center space-x-2 md:space-x-3 text-[10px] md:text-xs text-[#C79A3B]">
              <span className="flex items-center space-x-1">
                <Shield className="w-3 h-3 md:w-4 md:h-4 text-[#C79A3B]" />
                <span>100% Verified Trips</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Award className="w-3 h-3 md:w-4 md:h-4 text-[#C79A3B]" />
                <span>Govt. Approved</span>
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-2 md:space-y-3">
            <h4 className="font-heading font-bold text-xs md:text-sm text-[#C79A3B] tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-1 md:space-y-2 text-[10px] md:text-xs text-[#FBF4E7]/90">
              <li>
                <button onClick={() => { setCurrentTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#C79A3B] transition-colors flex items-center space-x-1">
                  <span>›</span> <span>Home</span>
                </button>
              </li>
              <li>
                <button onClick={() => { openBookingFlow(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#C79A3B] transition-colors flex items-center space-x-1">
                  <span>›</span> <span>Book Day Trips</span>
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentTab('temples'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#C79A3B] transition-colors flex items-center space-x-1">
                  <span>›</span> <span>Sacred Temples Directory</span>
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentTab('pooja-sets'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#C79A3B] transition-colors flex items-center space-x-1">
                  <span>›</span> <span>Pooja Sets & Prasadam Shop</span>
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentTab('my-bookings'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#C79A3B] transition-colors flex items-center space-x-1">
                  <span>›</span> <span>My Bookings & E-Tickets</span>
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentTab('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#C79A3B] transition-colors flex items-center space-x-1">
                  <span>›</span> <span>About Us & Heritage</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div className="space-y-2 md:space-y-3">
            <h4 className="font-heading font-bold text-xs md:text-sm text-[#C79A3B] tracking-wider uppercase">Legal & Policies</h4>
            <div className="flex flex-col space-y-1 md:space-y-2 text-[10px] md:text-[11px] text-[#C79A3B]">
              <a href="#privacy" onClick={(e) => { e.preventDefault(); alert('Privacy Policy: Swaxthika Travel values your privacy. We never share devotee personal or Aadhar information with third parties.'); }} className="underline hover:text-white inline-block">Privacy Policy</a>
              <a href="#refund" onClick={(e) => { e.preventDefault(); alert('Refund Policy: 100% refund on cancellations made 24h prior to departure. 50% refund within 12-24h.'); }} className="underline hover:text-white inline-block">Refund Policy</a>
              <a href="#terms" onClick={(e) => { e.preventDefault(); alert('Terms of Service: Dress code guidelines strictly apply for all temple VIP passes.'); }} className="underline hover:text-white inline-block">Terms & Conditions</a>
            </div>
          </div>

          {/* Contact & Devotee Newsletter */}
          <div className="space-y-2 md:space-y-3">
            <h4 className="font-heading font-bold text-xs md:text-sm text-[#C79A3B] tracking-wider uppercase">Devotee Support & Updates</h4>
            
            <div className="space-y-1 md:space-y-2 text-[10px] md:text-xs">
              <div className="flex items-start space-x-2">
                <MapPin className="w-3 h-3 md:w-4 md:h-4 text-[#C79A3B] shrink-0 mt-0.5" />
                <span>Head Office: No. 42, Gopuram Street, T. Nagar, Chennai - 600017</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-3 h-3 md:w-4 md:h-4 text-[#C79A3B] shrink-0" />
                <span>+91 98765 43210 / 044 2834 9988</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3 h-3 md:w-4 md:h-4 text-[#C79A3B] shrink-0" />
                <span>support@swaxthikatravel.com</span>
              </div>
            </div>

            <div className="pt-2">
              <label className="block text-[10px] md:text-[11px] text-[#C79A3B] mb-1 font-medium">Subscribe for Temple Festival Alerts</label>
              <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing! You will receive daily festival darshan alerts.'); }} className="flex">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-white/10 text-white placeholder-white/50 text-[10px] md:text-xs px-2 md:px-3 py-1 md:py-1.5 rounded-l-lg border border-white/20 focus:outline-none focus:border-[#C79A3B] w-full"
                  required
                />
                <button 
                  type="submit" 
                  className="bg-[#A6231A] hover:bg-[#801B14] text-white px-2 md:px-3 py-1 md:py-1.5 rounded-r-lg text-[10px] md:text-xs font-bold border-y border-r border-[#C79A3B]/40 flex items-center"
                >
                  <Send className="w-3 h-3 md:w-3.5 md:h-3.5" />
                </button>
              </form>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-4 md:pt-6 flex flex-col sm:flex-row items-center justify-between text-[10px] md:text-xs text-[#FBF4E7]/70">
          <p className="text-center sm:text-left">© 2026 Swaxthika Travel India Pvt. Ltd. All rights reserved.</p>
          <p className="flex items-center space-x-1 mt-2 sm:mt-0 text-[#C79A3B]">
            <span>Crafted with</span>
            <Heart className="w-3 h-3 md:w-3.5 md:h-3.5 text-[#A6231A] fill-[#A6231A]" />
            <span>for Devotees across South India</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
