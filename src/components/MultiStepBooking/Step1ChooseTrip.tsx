import React, { useState, useMemo } from 'react';
import { TempleTrip, CrowdLevel } from '../../types';
import { TripCard } from '../TripCard';
import { Search, Filter, Calendar, MapPin, Sparkles, SlidersHorizontal, RefreshCw } from 'lucide-react';

interface Step1Props {
  trips: TempleTrip[];
  onSelectTrip: (trip: TempleTrip) => void;
  onViewDetails: (trip: TempleTrip) => void;
  selectedTripId?: string;
  initialSearchTerm?: string;
}

export const Step1ChooseTrip: React.FC<Step1Props> = ({
  trips,
  onSelectTrip,
  onViewDetails,
  selectedTripId,
  initialSearchTerm = ''
}) => {
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const [selectedState, setSelectedState] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const states = ['All', 'Tamil Nadu', 'Andhra Pradesh', 'Karnataka', 'Kerala'];
  const categories = ['All', 'Divya Desam', 'Shakti Peeth', 'Jyotirlinga', 'Murugan Arupadai', 'Popular Day Trip'];

  const filteredTrips = useMemo(() => {
    return trips.filter((trip) => {
      const matchesSearch = 
        (trip.templeName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (trip.city || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (trip.description || '').toLowerCase().includes(searchTerm.toLowerCase());

      const matchesState = selectedState === 'All' || trip.state === selectedState;
      const matchesCategory = selectedCategory === 'All' || trip.category === selectedCategory;

      return matchesSearch && matchesState && matchesCategory;
    });
  }, [trips, searchTerm, selectedState, selectedCategory]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedState('All');
    setSelectedCategory('All');
  };

  return (
    <div className="space-y-6">
      
      {/* Header and Quick Book Widget */}
      <div className="py-6 space-y-8 text-center">
        <div className="space-y-2">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#5C1A1A] drop-shadow-sm flex items-center justify-center gap-3">
            <Sparkles className="w-8 h-8 text-[#C79A3B]" />
            <span>Plan Your Sacred Journey</span>
          </h2>
          <p className="text-[#6E655D] text-sm md:text-base max-w-2xl mx-auto">
            Book your temple darshanam and bus tickets securely in one place.
          </p>
        </div>
        
        {/* Quick Ticket Booking Form */}
        <div className="max-w-4xl mx-auto bg-white p-4 md:p-6 rounded-2xl border border-[#C79A3B]/40 shadow-xl relative overflow-hidden">
          {/* Decorative Corner */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#FBF4E7] opacity-50 rounded-bl-full pointer-events-none -z-0"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-end gap-4">
            <div className="w-full space-y-2 text-left">
              <label className="text-xs font-bold text-[#5C1A1A] uppercase tracking-wider flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#A6231A]" /> Destination
              </label>
              <select 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#FBF4E7]/50 border border-[#C79A3B]/30 rounded-xl p-3 md:p-3.5 text-sm md:text-base focus:ring-2 focus:ring-[#A6231A]/20 focus:border-[#A6231A] outline-none text-[#3B2A22] font-medium"
              >
                <option value="">Where would you like to go?</option>
                {trips.map(t => (
                  <option key={t.id} value={t.templeName}>{t.templeName} ({t.city})</option>
                ))}
              </select>
            </div>
            
            <div className="w-full md:w-48 space-y-2 text-left">
              <label className="text-xs font-bold text-[#5C1A1A] uppercase tracking-wider flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#A6231A]" /> Travel Date
              </label>
              <input 
                type="date" 
                min={new Date().toISOString().split('T')[0]}
                className="w-full bg-[#FBF4E7]/50 border border-[#C79A3B]/30 rounded-xl p-3 md:p-3.5 text-sm md:text-base focus:ring-2 focus:ring-[#A6231A]/20 focus:border-[#A6231A] outline-none text-[#3B2A22] font-medium" 
              />
            </div>

            <button
              onClick={() => {
                const found = trips.find(t => t.templeName.toLowerCase() === searchTerm.toLowerCase());
                if (found) {
                  onSelectTrip(found);
                }
              }}
              disabled={!searchTerm}
              className="w-full md:w-auto bg-[#A6231A] hover:bg-[#801B14] disabled:bg-gray-400 text-white font-bold py-3.5 px-8 rounded-xl shadow-md transition-all flex justify-center items-center gap-2 whitespace-nowrap"
            >
              Book Tickets
            </button>
          </div>
        </div>

        {/* Search Input Filter */}
        <div className="max-w-2xl mx-auto relative pt-4">
          <Search className="w-5 h-5 text-[#A6231A] absolute left-5 top-8" />
          <input
            type="text"
            placeholder="Or search by city, spiritual keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-14 pr-6 py-3.5 bg-white text-sm sm:text-base text-[#3B2A22] rounded-full border-2 border-[#C79A3B]/20 focus:outline-none focus:border-[#A6231A] shadow-sm placeholder:text-gray-400 font-medium transition-all"
          />
        </div>
      </div>

      {/* Trips Cards Grid */}
      {filteredTrips.length === 0 ? (
        <div className="bg-white rounded-xl p-10 text-center border border-[#C79A3B]/30 space-y-3">
          <p className="font-heading font-bold text-lg text-[#5C1A1A]">No temple trips found for selected filters.</p>
          <p className="text-xs text-[#6E655D]">Try adjusting your search keyword or resetting state filters.</p>
          <button
            onClick={resetFilters}
            className="sacred-btn bg-[#A6231A] text-white px-4 py-2 text-xs rounded-lg font-bold"
          >
            Show All Temple Trips
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTrips.map((trip) => (
            <TripCard
              key={trip.id}
              trip={trip}
              onSelectTrip={onSelectTrip}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      )}

    </div>
  );
};
