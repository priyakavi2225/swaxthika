import React, { useState, useEffect } from 'react';
import { Phone, Compass, Calendar, ShoppingBag, Info, Mail, User, ShieldCheck, Bus, Heart, Sparkles, Menu, X, ChevronRight } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  bookingCount: number;
  openBookingFlow: (tripId?: string) => void;
  openUserProfile: () => void;
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  bookingCount,
  openBookingFlow,
  openUserProfile,
  isAdmin,
  setIsAdmin
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'temples', label: 'Temples', icon: Sparkles },
    { id: 'day-trips', label: 'Day Trips', icon: Calendar },
    { id: 'pooja-sets', label: 'Pooja Shop', icon: ShoppingBag },
    { id: 'my-bookings', label: 'My Bookings', icon: Bus, badge: bookingCount },
    { id: 'about', label: 'About Us', icon: Info },
    { id: 'contact', label: 'Contact', icon: Mail }
  ];

  const handleNavClick = (id: string) => {
    if (id === 'day-trips') {
      openBookingFlow();
    } else {
      setCurrentTab(id);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#5C1A1A] text-white shadow-xl py-2.5 border-b border-[#C79A3B]/30' 
        : 'bg-[#5C1A1A] text-white py-3.5 border-b border-[#C79A3B]/20'
    }`}>
      {/* Top Banner Bar for 24/7 Devotee Support */}
      <div className="bg-[#A6231A] text-[#FBF4E7] text-xs py-1 px-4 border-b border-[#C79A3B]/30 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-[#E58F3B] animate-pulse"></span>
              <span>Daily Temple Trips & VIP Darshan Passes Active</span>
            </span>
            <span className="text-[#C79A3B]">•</span>
            <span>Pure Vegetarian Meals Included</span>
          </div>
          <div className="flex items-center space-x-5">
            <a 
              href="tel:+919876543210" 
              className="flex items-center space-x-1 hover:text-[#C79A3B] transition-colors"
              title="Call Devotee Support"
            >
              <Phone className="w-3 h-3 text-[#C79A3B]" />
              <span className="font-semibold">24/7 Helpline: +91 98765 43210</span>
            </a>
            <a 
              href="https://wa.me/919876543210" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#3E7B4F] text-white px-2 py-0.5 rounded text-[10px] font-bold hover:bg-[#3E7B4F]/90 transition-colors"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          {/* Sacred Gopuram Emblem Icon */}
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C79A3B] to-[#A6231A] p-0.5 shadow-md group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#5C1A1A] rounded-[7px] flex items-center justify-center border border-[#C79A3B]/40">
              <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#C79A3B]" fill="currentColor">
                {/* Temple Gopuram Tower Silhouette SVG */}
                <path d="M12 2L15 6H9L12 2ZM8 7H16L17 11H7L8 7ZM6 12H18L19 16H5L6 12ZM4 17H20V21H4V17ZM10 18H14V21H10V18Z" />
              </svg>
            </div>
          </div>
          <div>
            <span className="font-heading font-extrabold text-xl sm:text-2xl tracking-wide bg-gradient-to-r from-[#FBF4E7] via-[#C79A3B] to-[#E58F3B] bg-clip-text text-transparent">
              Swaxthika Travel
            </span>
            <span className="block text-[10px] sm:text-[11px] text-[#C79A3B] font-medium tracking-wider uppercase -mt-0.5">
              Devotional Journeys, Sacred Memories
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center space-x-1.5 ${
                  isActive
                    ? 'bg-[#A6231A] text-white shadow-md border border-[#C79A3B]/40'
                    : 'text-[#FBF4E7]/90 hover:text-[#C79A3B] hover:bg-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#C79A3B]' : 'text-[#C79A3B]/80'}`} />
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="ml-1 bg-[#C79A3B] text-[#3B2A22] text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right CTA Area: Quick Book, Profile & Admin Toggle */}
        <div className="hidden sm:flex items-center space-x-3">
          {/* Admin Mode Switch Toggle */}
          <button
            onClick={() => setIsAdmin(!isAdmin)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all border ${
              isAdmin
                ? 'bg-[#C79A3B] text-[#3B2A22] border-[#C79A3B] shadow-inner font-bold'
                : 'bg-white/10 text-[#FBF4E7] border-[#C79A3B]/30 hover:bg-white/15'
            }`}
            title="Toggle Admin Control Panel"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#A6231A]" />
            <span>{isAdmin ? 'Admin Mode ON' : 'Admin Panel'}</span>
          </button>

          {/* Devotee Profile Button */}
          <button
            onClick={openUserProfile}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 border border-[#C79A3B]/30 text-[#FBF4E7] transition-all"
            title="Saved Devotees & Family Profile"
          >
            <User className="w-4 h-4 text-[#C79A3B]" />
          </button>

          {/* Direct "Book Day Trip" Primary CTA */}
          <button
            onClick={() => openBookingFlow()}
            className="sacred-btn bg-gradient-to-r from-[#A6231A] to-[#801B14] hover:from-[#B82B21] hover:to-[#A6231A] text-[#FBF4E7] px-4 py-2 text-sm border border-[#C79A3B]/40 flex items-center space-x-1.5 group shadow-lg"
          >
            <span>Book Trip</span>
            <ChevronRight className="w-4 h-4 text-[#C79A3B] group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile Hamburger Menu Toggle */}
        <div className="lg:hidden flex items-center space-x-2">
          <button
            onClick={() => setIsAdmin(!isAdmin)}
            className={`p-1.5 rounded text-xs ${isAdmin ? 'bg-[#C79A3B] text-[#3B2A22]' : 'bg-white/10 text-white'}`}
            title="Admin"
          >
            <ShieldCheck className="w-4 h-4" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-[#FBF4E7] hover:bg-white/10 focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#C79A3B]" /> : <Menu className="w-6 h-6 text-[#C79A3B]" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#3B2A22] border-b border-[#C79A3B]/30 px-4 pt-3 pb-5 space-y-2 animate-fadeIn">
          <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs text-[#C79A3B]">
            <span>24/7 Helpline: +91 98765 43210</span>
            <span className="text-white/60">Tamil / English / Telugu / Kannada</span>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center space-x-2 p-2.5 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#A6231A] text-white border border-[#C79A3B]/40'
                      : 'bg-white/5 text-[#FBF4E7] hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4 text-[#C79A3B]" />
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="ml-auto bg-[#C79A3B] text-[#3B2A22] text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-3 flex gap-2">
            <button
              onClick={() => { openUserProfile(); setMobileMenuOpen(false); }}
              className="flex-1 bg-white/10 hover:bg-white/15 text-white py-2 rounded-lg text-xs font-medium flex items-center justify-center space-x-1.5 border border-white/10"
            >
              <User className="w-3.5 h-3.5 text-[#C79A3B]" />
              <span>Devotee Profile</span>
            </button>

            <button
              onClick={() => { openBookingFlow(); setMobileMenuOpen(false); }}
              className="flex-1 bg-[#A6231A] text-white py-2 rounded-lg text-xs font-bold flex items-center justify-center space-x-1 border border-[#C79A3B]/50"
            >
              <span>Book Trip Now</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#C79A3B]" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
