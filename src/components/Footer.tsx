import React from 'react';
import { Phone, Mail, MapPin, Heart, Shield, Award, Sparkles, Send } from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
  openBookingFlow: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentTab, openBookingFlow }) => {
  return (
    <footer className="bg-[#5C1A1A] text-[#FBF4E7] border-t-2 border-[#C79A3B] pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C79A3B] to-[#A6231A] p-0.5">
                <div className="w-full h-full bg-[#5C1A1A] rounded-[7px] flex items-center justify-center border border-[#C79A3B]/40">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#C79A3B]" fill="currentColor">
                    <path d="M12 2L15 6H9L12 2ZM8 7H16L17 11H7L8 7ZM6 12H18L19 16H5L6 12ZM4 17H20V21H4V17ZM10 18H14V21H10V18Z" />
                  </svg>
                </div>
              </div>
              <div>
                <span className="font-heading font-bold text-xl text-white">Swaxthika Travel</span>
                <span className="block text-[10px] text-[#C79A3B] tracking-wider uppercase">Devotional Journeys, Sacred Memories</span>
              </div>
            </div>

            <p className="text-xs text-[#FBF4E7]/80 leading-relaxed">
              South India’s premier temple day trip travel service. We ensure peaceful darshan, comfortable AC coaches, pure vegetarian meals, and authentic pooja items for thousands of happy devotees daily.
            </p>

            <div className="flex items-center space-x-3 text-xs text-[#C79A3B]">
              <span className="flex items-center space-x-1">
                <Shield className="w-4 h-4 text-[#C79A3B]" />
                <span>100% Verified Trips</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Award className="w-4 h-4 text-[#C79A3B]" />
                <span>Govt. Approved</span>
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm text-[#C79A3B] tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-2 text-xs text-[#FBF4E7]/90">
              <li>
                <button onClick={() => setCurrentTab('home')} className="hover:text-[#C79A3B] transition-colors flex items-center space-x-1">
                  <span>›</span> <span>Home</span>
                </button>
              </li>
              <li>
                <button onClick={() => openBookingFlow()} className="hover:text-[#C79A3B] transition-colors flex items-center space-x-1">
                  <span>›</span> <span>Book Day Trips</span>
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('temples')} className="hover:text-[#C79A3B] transition-colors flex items-center space-x-1">
                  <span>›</span> <span>Sacred Temples Directory</span>
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('pooja-sets')} className="hover:text-[#C79A3B] transition-colors flex items-center space-x-1">
                  <span>›</span> <span>Pooja Sets & Prasadam Shop</span>
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('my-bookings')} className="hover:text-[#C79A3B] transition-colors flex items-center space-x-1">
                  <span>›</span> <span>My Bookings & E-Tickets</span>
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('about')} className="hover:text-[#C79A3B] transition-colors flex items-center space-x-1">
                  <span>›</span> <span>About Us & Heritage</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Popular Destinations & Policy */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm text-[#C79A3B] tracking-wider uppercase">Popular Routes</h4>
            <ul className="space-y-2 text-xs text-[#FBF4E7]/90">
              <li className="hover:text-[#C79A3B] cursor-pointer" onClick={() => openBookingFlow()}>Tirupati Balaji One Day VIP Tour</li>
              <li className="hover:text-[#C79A3B] cursor-pointer" onClick={() => openBookingFlow()}>Madurai Meenakshi & Rameshwaram</li>
              <li className="hover:text-[#C79A3B] cursor-pointer" onClick={() => openBookingFlow()}>Tanjore Big Temple & Chidambaram</li>
              <li className="hover:text-[#C79A3B] cursor-pointer" onClick={() => openBookingFlow()}>Palani Murugan Hill Temple Express</li>
              <li className="hover:text-[#C79A3B] cursor-pointer" onClick={() => openBookingFlow()}>Kanchipuram Silk & Temple Circuit</li>
            </ul>

            <div className="pt-2 text-[11px] text-[#C79A3B] space-x-3">
              <a href="#privacy" onClick={(e) => { e.preventDefault(); alert('Privacy Policy: Swaxthika Travel values your privacy. We never share devotee personal or Aadhar information with third parties.'); }} className="underline hover:text-white">Privacy Policy</a>
              <a href="#refund" onClick={(e) => { e.preventDefault(); alert('Refund Policy: 100% refund on cancellations made 24h prior to departure. 50% refund within 12-24h.'); }} className="underline hover:text-white">Refund Policy</a>
              <a href="#terms" onClick={(e) => { e.preventDefault(); alert('Terms of Service: Dress code guidelines strictly apply for all temple VIP passes.'); }} className="underline hover:text-white">Terms & Conditions</a>
            </div>
          </div>

          {/* Contact & Devotee Newsletter */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm text-[#C79A3B] tracking-wider uppercase">Devotee Support & Updates</h4>
            
            <div className="space-y-2 text-xs">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#C79A3B] shrink-0 mt-0.5" />
                <span>Head Office: No. 42, Gopuram Street, T. Nagar, Chennai - 600017</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#C79A3B] shrink-0" />
                <span>+91 98765 43210 / 044 2834 9988</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#C79A3B] shrink-0" />
                <span>support@swaxthikatravel.com</span>
              </div>
            </div>

            <div className="pt-2">
              <label className="block text-[11px] text-[#C79A3B] mb-1 font-medium">Subscribe for Temple Festival Alerts</label>
              <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing! You will receive daily festival darshan alerts.'); }} className="flex">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-white/10 text-white placeholder-white/50 text-xs px-3 py-1.5 rounded-l-lg border border-white/20 focus:outline-none focus:border-[#C79A3B] w-full"
                  required
                />
                <button 
                  type="submit" 
                  className="bg-[#A6231A] hover:bg-[#801B14] text-white px-3 py-1.5 rounded-r-lg text-xs font-bold border-y border-r border-[#C79A3B]/40 flex items-center"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FBF4E7]/70">
          <p>© 2026 Swaxthika Travel India Pvt. Ltd. All rights reserved.</p>
          <p className="flex items-center space-x-1 mt-2 sm:mt-0 text-[#C79A3B]">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-[#A6231A] fill-[#A6231A]" />
            <span>for Devotees across South India</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
