import React, { useState } from 'react';
import { TempleDetail, TempleTrip } from '../types';
import { Sparkles, MapPin, CheckCircle2, Calendar, Clock, Bus, ArrowRight, X, Compass, ShieldCheck } from 'lucide-react';

interface CustomPackageBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  temples: TempleDetail[];
  onBookCustomPackage: (customTrip: TempleTrip) => void;
}

export const CustomPackageBuilderModal: React.FC<CustomPackageBuilderModalProps> = ({
  isOpen,
  onClose,
  temples,
  onBookCustomPackage
}) => {
  const [selectedCity, setSelectedCity] = useState<string>('Kanchipuram');
  const [travelDate, setTravelDate] = useState<string>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  
  // Available temple shrines for chosen city
  const cityTemples = temples.filter(t => t.city.toLowerCase().includes(selectedCity.toLowerCase()) || selectedCity === 'All');
  
  // Selected shrines array
  const [selectedShrines, setSelectedShrines] = useState<string[]>([
    'Kamakshi Amman Temple',
    'Varadharaja Perumal Temple',
    'Ekambareswarar Temple'
  ]);

  const [pickupPoint, setPickupPoint] = useState<string>('Central Railway Station (06:00 AM)');

  if (!isOpen) return null;

  const toggleShrine = (shrineName: string) => {
    if (selectedShrines.includes(shrineName)) {
      if (selectedShrines.length <= 1) return; // Keep at least 1 shrine
      setSelectedShrines(selectedShrines.filter(s => s !== shrineName));
    } else {
      setSelectedShrines([...selectedShrines, shrineName]);
    }
  };

  // Price calculation: Base ₹800 + ₹300 per selected shrine
  const pricePerSeat = Math.max(1200, 800 + selectedShrines.length * 300);

  const handleLaunchCustomBooking = (e: React.FormEvent) => {
    e.preventDefault();

    const customTrip: TempleTrip = {
      id: `custom-trip-${Date.now()}`,
      templeName: `Custom ${selectedCity} ${selectedShrines.length}-Shrine Circuit Package`,
      templesCovered: selectedShrines,
      city: selectedCity,
      state: 'Tamil Nadu',
      category: 'Popular Day Trip',
      image: './trip-shape-2.jpg',
      pricePerSeat: pricePerSeat,
      departureTime: '06:00 AM',
      returnTime: '08:30 PM',
      pickupPoints: [pickupPoint, 'Koyambedu Bus Stand (06:30 AM)'],
      dropPoints: ['Koyambedu', 'Central Railway Station'],
      vehicleType: 'Volvo AC Deluxe Coach (Single Bus 25-Seat Max)',
      capacity: 25,
      availableSeats: 25,
      crowdLevel: 'Low',
      description: `Devotee Customized Circuit Package visiting ${selectedShrines.length} shrines: ${selectedShrines.join(', ')}.`,
      darshanClosingTime: '08:30 PM',
      features: [`${selectedShrines.length} Custom Shrines`, 'Single Bus 25-Max', 'AC Transport', 'VIP Archana Entry'],
      rating: 5.0,
      reviewCount: 1
    };

    onBookCustomPackage(customTrip);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-[#FBF4E7] text-[#3B2A22] w-full max-w-2xl rounded-3xl border-2 border-[#C79A3B] shadow-2xl overflow-hidden relative my-auto animate-fadeIn">
        
        {/* Header */}
        <div className="bg-[#5C1A1A] text-white p-5 flex items-center justify-between border-b border-[#C79A3B]/40">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-white/10 rounded-xl border border-[#C79A3B]/40">
              <Compass className="w-6 h-6 text-[#C79A3B]" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-lg text-[#FBF4E7]">Custom Devotee Circuit Builder</h3>
              <p className="text-xs text-[#C79A3B] font-bold">Pick your shrines & customize your day trip itinerary</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#FBF4E7]/70 hover:text-white bg-black/30 p-2 rounded-full border border-[#C79A3B]/30 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleLaunchCustomBooking} className="p-5 sm:p-6 space-y-5 text-xs max-h-[80vh] overflow-y-auto">
          
          {/* Step 1: Select Region / Destination City */}
          <div className="space-y-2">
            <label className="block font-bold text-[#5C1A1A] uppercase tracking-wider text-[10px]">
              1. Select Temple Circuit Region
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {['Kanchipuram', 'Tirupati', 'Madurai', 'Rameshwaram', 'Chennai', 'Thanjavur'].map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => {
                    setSelectedCity(city);
                    // Preselect default shrines for city
                    const cityShrines = temples
                      .filter(t => t.city.toLowerCase().includes(city.toLowerCase()))
                      .map(t => t.name);
                    setSelectedShrines(cityShrines.length > 0 ? cityShrines : [`${city} Main Temple`]);
                  }}
                  className={`p-2.5 rounded-xl text-xs font-bold border transition-all text-center ${
                    selectedCity === city
                      ? 'bg-[#5C1A1A] text-white border-[#C79A3B] shadow-md'
                      : 'bg-white text-[#3B2A22] border-[#C79A3B]/30 hover:bg-[#FBF4E7]'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Select Included Temple Shrines */}
          <div className="space-y-2 pt-2 border-t border-[#C79A3B]/20">
            <div className="flex justify-between items-center">
              <label className="block font-bold text-[#5C1A1A] uppercase tracking-wider text-[10px]">
                2. Select Shrines to Visit in Circuit ({selectedShrines.length} Selected)
              </label>
              <span className="text-[10px] text-[#A6231A] font-bold">Pick 1 to 6 Shrines</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto p-1">
              {(cityTemples.length > 0 ? cityTemples : temples).map((temple) => {
                const isSelected = selectedShrines.includes(temple.name);
                return (
                  <div
                    key={temple.id}
                    onClick={() => toggleShrine(temple.name)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-white border-[#A6231A] ring-1 ring-[#A6231A] shadow-sm'
                        : 'bg-white/60 border-[#C79A3B]/30 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#A6231A]' : 'text-gray-300'}`} />
                      <div>
                        <p className="font-bold text-[#3B2A22] text-xs">{temple.name}</p>
                        <p className="text-[10px] text-[#6E655D]">{temple.city}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-[#C79A3B]">★ {temple.rating}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 3: Travel Date & Pickup Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#C79A3B]/20">
            <div>
              <label className="block font-bold text-[#5C1A1A] uppercase tracking-wider text-[10px] mb-1">
                Travel Date
              </label>
              <input
                type="date"
                required
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full bg-white p-2.5 rounded-xl border border-[#C79A3B]/40 font-bold text-xs"
              />
            </div>

            <div>
              <label className="block font-bold text-[#5C1A1A] uppercase tracking-wider text-[10px] mb-1">
                Boarding / Pickup Point
              </label>
              <select
                value={pickupPoint}
                onChange={(e) => setPickupPoint(e.target.value)}
                className="w-full bg-white p-2.5 rounded-xl border border-[#C79A3B]/40 font-bold text-xs"
              >
                <option value="Central Railway Station (06:00 AM)">Central Railway Station (06:00 AM)</option>
                <option value="Koyambedu Bus Terminus (06:30 AM)">Koyambedu Bus Terminus (06:30 AM)</option>
                <option value="Tambaram Sanatorium (07:00 AM)">Tambaram Sanatorium (07:00 AM)</option>
                <option value="T. Nagar Panagal Park (06:15 AM)">T. Nagar Panagal Park (06:15 AM)</option>
              </select>
            </div>
          </div>

          {/* Pricing & Submit Footer */}
          <div className="bg-[#5C1A1A] text-white p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xl">
            <div>
              <span className="text-[10px] text-[#C79A3B] font-bold uppercase tracking-wider block">Custom Package Fare</span>
              <p className="font-heading font-extrabold text-xl text-white">
                ₹{pricePerSeat.toLocaleString()} <span className="text-xs text-[#FBF4E7]/80 font-normal">/ Devotee</span>
              </p>
              <span className="text-[10px] text-emerald-400 font-bold">Single Bus Coach (Max 25 Passengers)</span>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white px-6 py-3 rounded-xl font-extrabold text-xs border border-[#C79A3B] shadow-lg flex items-center justify-center space-x-2 transition-all hover:scale-105"
            >
              <span>Book My Custom Package</span>
              <ArrowRight className="w-4 h-4 text-[#C79A3B]" />
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
