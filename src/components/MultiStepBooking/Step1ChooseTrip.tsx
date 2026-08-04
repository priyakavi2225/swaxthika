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
        trip.templeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.description.toLowerCase().includes(searchTerm.toLowerCase());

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
      
      {/* Header and Search */}
      <div className="py-6 space-y-6 text-center">
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#5C1A1A] drop-shadow-sm flex items-center justify-center gap-3">
          <Sparkles className="w-8 h-8 text-[#C79A3B]" />
          <span>Choose Your Temple Day Trip</span>
        </h2>
        
        {/* Search Input Only */}
        <div className="max-w-2xl mx-auto relative">
          <Search className="w-5 h-5 text-[#A6231A] absolute left-5 top-4" />
          <input
            type="text"
            placeholder="Search by temple name, city, or spiritual keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-14 pr-6 py-3.5 bg-white text-sm sm:text-base text-[#3B2A22] rounded-full border-2 border-[#C79A3B]/50 focus:outline-none focus:border-[#A6231A] shadow-xl placeholder:text-gray-400 font-medium"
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
