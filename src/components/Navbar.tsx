import React, { useState, useEffect } from 'react';
import { Phone, Compass, Calendar, ShoppingBag, Info, Mail, User, ShieldCheck, Bus, Heart, Sparkles, Menu, X, ChevronRight, Search, Ticket, MapPin, Clock, Star, LogIn, Lock } from 'lucide-react';
import { TempleDetail, TempleTrip, UserProfile } from '../types';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  bookingCount: number;
  openBookingFlow: (tripId?: string) => void;
  openUserProfile: () => void;
  currentUser?: UserProfile | null;
  onOpenCustomerAuth?: () => void;
  onOpenAdminAuth?: () => void;
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
  onSearch?: (query: string) => void;
  temples?: TempleDetail[];
  trips?: TempleTrip[];
  onSelectTemple?: (temple: TempleDetail) => void;
  onSelectDate?: (date: string) => void;
  onSelectLocation?: (location: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  bookingCount,
  openBookingFlow,
  openUserProfile,
  currentUser,
  onOpenCustomerAuth,
  onOpenAdminAuth,
  isAdmin,
  setIsAdmin,
  onSearch,
  temples = [],
  trips = [],
  onSelectTemple,
  onSelectDate,
  onSelectLocation
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);

  // Search filtering logic
  const query = searchQuery.trim().toLowerCase();
  
  const filteredTemples = temples.filter(t => t.name.toLowerCase().includes(query));
  
  // Group by unique cities for location matches
  const locationMatches = Array.from(new Set(
    temples.filter(t => t.city.toLowerCase().includes(query) || t.state.toLowerCase().includes(query))
           .map(t => t.city)
  ));
  
  // Find matching festivals by name or date
  const festivalMatches = temples.flatMap(t => 
    (t.festivals || [])
      .filter(f => f.name.toLowerCase().includes(query) || f.date.toLowerCase().includes(query))
      .map(f => ({ temple: t, festival: f }))
  );

  const isDateSearch = query.length > 3 && (!isNaN(Date.parse(query)) || query.includes('2026') || query.includes('-') || query.includes('/'));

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
    { id: 'trips', label: 'Trips', icon: Calendar },
    { id: 'pooja-sets', label: 'Pooja Shop', icon: ShoppingBag },
    { id: 'my-bookings', label: 'My Bookings', icon: Ticket, badge: bookingCount },
    { id: 'about', label: 'About Us', icon: Info },
    { id: 'contact', label: 'Contact', icon: Mail }
  ];

  const handleNavClick = (id: string) => {
    setCurrentTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#5C1A1A] text-white shadow-xl py-2.5 border-b border-[#C79A3B]/30' 
        : 'bg-[#5C1A1A] text-white py-3.5 border-b border-[#C79A3B]/20'
    }`}>
      <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo - Top Left Corner Only */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-gradient-to-br from-[#C79A3B] to-[#A6231A] p-0.5 shadow-md group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#FBF4E7] rounded-[7px] flex items-center justify-center border border-[#C79A3B]/40 overflow-hidden">
              <img src="/admin-logo.png" alt="Swaxthika Travel" className="w-full h-full object-contain p-0.5" />
            </div>
          </div>
          <div className="flex items-center">
            <div>
              <span className="font-heading font-extrabold text-xl sm:text-2xl tracking-wide bg-gradient-to-r from-[#FBF4E7] via-[#C79A3B] to-[#E58F3B] bg-clip-text text-transparent">
                Swaxthika
              </span>
              <span className="block text-[10px] sm:text-[11px] text-[#C79A3B] font-medium tracking-wider uppercase -mt-0.5">
                Travel
              </span>
            </div>
            {currentTab && currentTab !== 'home' && (
              <span className="ml-2.5 hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#A6231A] text-[#FBF4E7] border border-[#C79A3B]/40 shadow-sm capitalize">
                {currentTab.replace('-', ' ')}
              </span>
            )}
          </div>
        </div>

        {/* Desktop Navigation Links - Centered */}
        {!isAdmin && (
          <nav className="hidden lg:flex flex-1 justify-center items-center space-x-1 xl:space-x-2">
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
        )}

        {/* Right CTA Area: Quick Book, Profile & Admin Toggle */}
        {!isAdmin ? (
          <div className="hidden sm:flex items-center space-x-2.5">
            {/* Search Bar / Icon */}
            <div className="relative group">
              <form 
                onSubmit={(e) => { 
                  e.preventDefault(); 
                  if (onSearch && searchQuery.trim()) {
                    onSearch(searchQuery);
                    setShowSearchDropdown(false);
                  } else {
                    openBookingFlow();
                  }
                }} 
              >
                <input 
                  type="text" 
                  placeholder="Search temple name, date..." 
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSearchDropdown(true);
                  }}
                  onFocus={() => {
                    if (searchQuery.trim().length > 0) setShowSearchDropdown(true);
                  }}
                  className="bg-white/10 text-white placeholder-white/60 text-xs rounded-full pl-8 pr-3 py-1.5 border border-[#C79A3B]/30 focus:outline-none focus:border-[#C79A3B] w-28 md:w-44 transition-all group-hover:bg-white/20"
                />
                <button type="submit" className="absolute left-2.5 top-1/2 transform -translate-y-1/2 hover:scale-110 transition-transform">
                  <Search className="w-3.5 h-3.5 text-[#C79A3B]" />
                </button>
              </form>

              {/* Live Search Dropdown */}
              {showSearchDropdown && searchQuery.trim().length > 0 && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setShowSearchDropdown(false)}
                  />
                  <div className="absolute top-full mt-2 right-0 w-72 md:w-80 bg-[#FBF4E7] rounded-xl shadow-2xl border border-[#C79A3B]/30 overflow-hidden z-50 animate-fadeIn text-[#3B2A22]">
                    <div className="max-h-[70vh] overflow-y-auto py-2">
                      {filteredTemples.length > 0 && (
                        <div className="px-3 pb-2">
                          <span className="text-[10px] font-bold text-[#A6231A] uppercase tracking-wider block mb-1">Temples</span>
                          <div className="space-y-1">
                            {filteredTemples.map(temple => (
                              <div 
                                key={temple.id} 
                                onClick={() => {
                                  if (onSelectTemple) onSelectTemple(temple);
                                  setShowSearchDropdown(false);
                                  setSearchQuery('');
                                }}
                                className="p-2 hover:bg-[#C79A3B]/10 rounded-lg cursor-pointer transition-colors"
                              >
                                <div className="flex items-center space-x-2">
                                  <img src={temple.bannerImage} className="w-8 h-8 rounded object-cover border border-[#C79A3B]/30" />
                                  <div>
                                    <h4 className="text-xs font-bold text-[#5C1A1A] line-clamp-1">{temple.name}</h4>
                                    <p className="text-[10px] text-[#6E655D]">{temple.city}, {temple.state}</p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Customer Sign In / Onboarding Button */}
            <button
              onClick={() => onOpenCustomerAuth && onOpenCustomerAuth()}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-[#C79A3B]/40 text-[#FBF4E7] text-xs font-bold transition-all flex items-center space-x-1.5"
            >
              <User className="w-3.5 h-3.5 text-[#C79A3B]" />
              <span>{currentUser?.name ? currentUser.name.split(' ')[0] : 'Sign In / Onboarding'}</span>
            </button>

            {/* Console Trigger - Visible for operations manager / console access */}
            <button
              onClick={() => {
                window.history.pushState({}, '', '/console');
                if (onOpenAdminAuth) onOpenAdminAuth();
              }}
              className="px-2.5 py-1.5 rounded-lg bg-[#A6231A]/40 hover:bg-[#A6231A] border border-[#C79A3B]/60 text-[#C79A3B] hover:text-white transition-all text-xs font-bold flex items-center space-x-1.5"
              title="Operations Console Gate (/console)"
            >
              <ShieldCheck className="w-4 h-4 text-[#C79A3B]" />
              <span className="hidden md:inline">Console</span>
            </button>

          </div>
        ) : (
          /* Console Active Header Mode */
          <div className="flex items-center space-x-2">
            <span className="bg-[#A6231A] text-white text-[10px] font-extrabold px-2.5 py-1 rounded uppercase tracking-wider flex items-center space-x-1 border border-[#C79A3B]/50">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C79A3B]" />
              <span>Console Mode Active</span>
            </span>

            <button
              onClick={() => {
                localStorage.removeItem('swaxthika_admin_authenticated');
                setIsAdmin(false);
                window.history.pushState({}, '', '/');
                setCurrentTab('home');
              }}
              className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-lg border border-white/20"
            >
              Exit Console
            </button>
          </div>
        )}

        {/* Mobile Hamburger Menu Toggle */}
        {!isAdmin && (
          <div className="lg:hidden flex items-center space-x-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#FBF4E7] hover:bg-white/10 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#C79A3B]" /> : <Menu className="w-6 h-6 text-[#C79A3B]" />}
            </button>
          </div>
        )}
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {!isAdmin && mobileMenuOpen && (
        <div className="lg:hidden bg-[#3B2A22] border-b border-[#C79A3B]/30 px-4 pt-3 pb-5 space-y-2 animate-fadeIn">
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
              onClick={() => {
                if (onOpenCustomerAuth) onOpenCustomerAuth();
                setMobileMenuOpen(false);
              }}
              className="flex-1 bg-white/10 hover:bg-white/15 text-white py-2 rounded-lg text-xs font-medium flex items-center justify-center space-x-1.5 border border-white/10"
            >
              <User className="w-3.5 h-3.5 text-[#C79A3B]" />
              <span>Devotee Onboarding</span>
            </button>

            <button
              onClick={() => {
                if (onOpenAdminAuth) onOpenAdminAuth();
                setMobileMenuOpen(false);
              }}
              className="bg-[#A6231A] text-white p-2 rounded-lg text-xs font-bold border border-[#C79A3B]/50"
              title="Admin Portal"
            >
              <ShieldCheck className="w-4 h-4 text-[#C79A3B]" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
