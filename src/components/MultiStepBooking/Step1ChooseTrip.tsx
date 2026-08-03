import React, { useState, useMemo } from 'react';
import { TempleTrip, CrowdLevel } from '../../types';
import { TripCard } from '../TripCard';
import { Search, Filter, Calendar, MapPin, Sparkles, SlidersHorizontal, RefreshCw } from 'lucide-react';

interface Step1Props {
  trips: TempleTrip[];
  onSelectTrip: (trip: TempleTrip) => void;
  onViewDetails: (trip: TempleTrip) => void;
  selectedTripId?: string;
}

export const Step1ChooseTrip: React.FC<Step1Props> = ({
  trips,
  onSelectTrip,
  onViewDetails,
  selectedTripId
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [crowdFilter, setCrowdFilter] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(2500);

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
      const matchesCrowd = crowdFilter === 'All' || trip.crowdLevel === crowdFilter;
      const matchesPrice = trip.pricePerSeat <= maxPrice;

      return matchesSearch && matchesState && matchesCategory && matchesCrowd && matchesPrice;
    });
  }, [trips, searchTerm, selectedState, selectedCategory, crowdFilter, maxPrice]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedState('All');
    setSelectedCategory('All');
    setCrowdFilter('All');
    setMaxPrice(2500);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-[#5C1A1A] text-white p-5 rounded-xl border border-[#C79A3B]/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[#FBF4E7] flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#C79A3B]" />
            <span>Step 1: Choose Your Temple Day Trip</span>
          </h2>
          <p className="text-xs text-[#FBF4E7]/80 mt-1">
            Select a verified sacred route with guaranteed VIP darshan tokens and luxury bus transport.
          </p>
        </div>
        <div className="text-xs text-[#C79A3B] font-semibold bg-black/30 px-3 py-1.5 rounded-lg border border-[#C79A3B]/30 self-start md:self-auto">
          {filteredTrips.length} Day Trips Available
        </div>
      </div>

      {/* Filter & Search Bar Controls */}
      <div className="bg-white p-4 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-4">
        
        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#A6231A] absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by temple name, city, or spiritual keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#FBF4E7]/60 text-xs sm:text-sm text-[#3B2A22] rounded-lg border border-[#C79A3B]/40 focus:outline-none focus:ring-2 focus:ring-[#A6231A]"
          />
        </div>

        {/* Filter Selectors Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          
          {/* State Filter */}
          <div>
            <label className="block text-[11px] font-bold text-[#6E655D] mb-1">State</label>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full p-2 bg-[#FBF4E7] text-[#3B2A22] rounded-lg border border-[#C79A3B]/30 focus:outline-none focus:ring-1 focus:ring-[#A6231A] font-medium"
            >
              {states.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-[11px] font-bold text-[#6E655D] mb-1">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full p-2 bg-[#FBF4E7] text-[#3B2A22] rounded-lg border border-[#C79A3B]/30 focus:outline-none focus:ring-1 focus:ring-[#A6231A] font-medium"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Crowd Alert Filter */}
          <div>
            <label className="block text-[11px] font-bold text-[#6E655D] mb-1">Crowd Alert</label>
            <select
              value={crowdFilter}
              onChange={(e) => setCrowdFilter(e.target.value)}
              className="w-full p-2 bg-[#FBF4E7] text-[#3B2A22] rounded-lg border border-[#C79A3B]/30 focus:outline-none focus:ring-1 focus:ring-[#A6231A] font-medium"
            >
              <option value="All">All Crowd Levels</option>
              <option value="Low">Low Crowd Only</option>
              <option value="Medium">Moderate Crowd</option>
              <option value="High">High Peak Crowd</option>
            </select>
          </div>

          {/* Max Price Range Slider */}
          <div>
            <div className="flex justify-between text-[11px] font-bold text-[#6E655D] mb-1">
              <span>Max Price</span>
              <span className="text-[#A6231A]">₹{maxPrice}</span>
            </div>
            <input
              type="range"
              min={800}
              max={2500}
              step={100}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#A6231A] cursor-pointer"
            />
          </div>

        </div>

        {/* Filter Reset Button */}
        {(searchTerm || selectedState !== 'All' || selectedCategory !== 'All' || crowdFilter !== 'All' || maxPrice < 2500) && (
          <div className="pt-1 flex justify-end">
            <button
              onClick={resetFilters}
              className="text-xs text-[#A6231A] hover:underline flex items-center space-x-1 font-semibold"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset All Filters</span>
            </button>
          </div>
        )}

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
