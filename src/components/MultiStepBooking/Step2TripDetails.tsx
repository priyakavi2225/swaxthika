import React, { useState } from 'react';
import { TempleTrip } from '../../types';
import { MapPin, Clock, Bus, ShieldCheck, AlertCircle, ArrowLeft, ArrowRight, Calendar, Users, Sparkles, CheckCircle2 } from 'lucide-react';

interface Step2Props {
  trip: TempleTrip;
  travelDate: string;
  setTravelDate: (date: string) => void;
  selectedPickup: string;
  setSelectedPickup: (pickup: string) => void;
  selectedDrop: string;
  setSelectedDrop: (drop: string) => void;
  onContinue: () => void;
  onBack: () => void;
}

export const Step2TripDetails: React.FC<Step2Props> = ({
  trip,
  travelDate,
  setTravelDate,
  selectedPickup,
  setSelectedPickup,
  selectedDrop,
  setSelectedDrop,
  onContinue,
  onBack
}) => {
  const [error, setError] = useState('');

  const handleNext = () => {
    if (!selectedPickup) {
      setError('Please select your boarding pickup point');
      return;
    }
    setError('');
    onContinue();
  };

  return (
    <div className="space-y-6">
      
      {/* Step Banner */}
      <div className="bg-[#5C1A1A] text-white p-5 rounded-xl border border-[#C79A3B]/40 flex items-center justify-between">
        <div>
          <h2 className="font-heading font-extrabold text-xl text-[#FBF4E7] flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#C79A3B]" />
            <span>Step 2: Trip & Boarding Details</span>
          </h2>
          <p className="text-xs text-[#FBF4E7]/80 mt-1">
            Review your selected temple package, choose pickup location, and set travel date.
          </p>
        </div>
        <button
          onClick={onBack}
          className="text-xs text-[#C79A3B] hover:text-white flex items-center space-x-1 font-semibold bg-white/10 px-3 py-1.5 rounded-lg border border-white/10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Change Trip</span>
        </button>
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Trip Overview Card */}
        <div className="lg:col-span-7 bg-white p-5 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-4">
          
          <div className="relative h-48 rounded-lg overflow-hidden border border-[#C79A3B]/30">
            <img 
              src={trip.image} 
              alt={trip.templeName}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-3 left-3 text-white space-y-1">
              <span className="bg-[#A6231A] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                {trip.category}
              </span>
              <h3 className="font-heading font-bold text-xl text-[#FBF4E7]">{trip.templeName}</h3>
              <p className="text-xs text-[#FBF4E7]/90 flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-[#C79A3B]" />
                <span>{trip.city}, {trip.state}</span>
              </p>
            </div>
          </div>

          <p className="text-xs text-[#6E655D] leading-relaxed">
            {trip.description}
          </p>

          {/* Quick Specifications Grid */}
          <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
            <div className="bg-[#FBF4E7] p-3 rounded-lg border border-[#C79A3B]/20 space-y-1">
              <span className="text-[10px] text-[#6E655D] uppercase font-bold block">Vehicle Type</span>
              <p className="font-bold text-[#3B2A22] flex items-center space-x-1.5">
                <Bus className="w-4 h-4 text-[#A6231A]" />
                <span>{trip.vehicleType}</span>
              </p>
            </div>

            <div className="bg-[#FBF4E7] p-3 rounded-lg border border-[#C79A3B]/20 space-y-1">
              <span className="text-[10px] text-[#6E655D] uppercase font-bold block">Capacity & Seats</span>
              <p className="font-bold text-[#3B2A22] flex items-center space-x-1.5">
                <Users className="w-4 h-4 text-[#A6231A]" />
                <span>{trip.capacity} Total ({trip.availableSeats} Available)</span>
              </p>
            </div>

            <div className="bg-[#FBF4E7] p-3 rounded-lg border border-[#C79A3B]/20 space-y-1">
              <span className="text-[10px] text-[#6E655D] uppercase font-bold block">Departure & Return</span>
              <p className="font-bold text-[#3B2A22] flex items-center space-x-1.5">
                <Clock className="w-4 h-4 text-[#A6231A]" />
                <span>{trip.departureTime} → {trip.returnTime}</span>
              </p>
            </div>

            <div className="bg-[#FBF4E7] p-3 rounded-lg border border-[#C79A3B]/20 space-y-1">
              <span className="text-[10px] text-[#6E655D] uppercase font-bold block">Price Per Seat</span>
              <p className="font-bold text-[#A6231A] text-base">
                ₹{trip.pricePerSeat} <span className="text-xs text-[#6E655D] font-normal">/ devotee</span>
              </p>
            </div>
          </div>

          {/* Included Features List */}
          <div className="pt-2">
            <h4 className="font-heading font-bold text-xs text-[#5C1A1A] uppercase tracking-wider mb-2">
              Package Inclusions & Benefits
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {trip.features.map((feat, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-[#3B2A22]">
                  <CheckCircle2 className="w-4 h-4 text-[#3E7B4F] shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Booking Closing Alert Banner */}
          <div className="bg-[#D98E2B]/10 border border-[#D98E2B]/40 p-3 rounded-lg flex items-center space-x-3 text-xs text-[#3B2A22]">
            <AlertCircle className="w-5 h-5 text-[#D98E2B] shrink-0" />
            <div>
              <span className="font-bold block text-[#5C1A1A]">Booking Closes Daily at 09:00 PM</span>
              <span className="text-[11px] text-[#6E655D]">VIP tokens are submitted to temple board 6 hours prior to departure.</span>
            </div>
          </div>

        </div>

        {/* Right Column: Boarding Configuration Form */}
        <div className="lg:col-span-5 bg-white p-5 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            
            <h3 className="font-heading font-bold text-base text-[#5C1A1A] border-b border-[#C79A3B]/30 pb-2">
              Configure Travel Details
            </h3>

            {/* Date Selection */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#3B2A22] uppercase tracking-wider flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-[#A6231A]" />
                <span>Select Travel Date</span>
              </label>
              <input
                type="date"
                value={travelDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full bg-[#FBF4E7] text-[#3B2A22] p-2.5 rounded-lg border border-[#C79A3B]/40 focus:outline-none focus:ring-2 focus:ring-[#A6231A] text-xs font-bold"
              />
            </div>

            {/* Pickup Point Dropdown */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#3B2A22] uppercase tracking-wider flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-[#A6231A]" />
                <span>Boarding Pickup Point <span className="text-[#A6231A]">*</span></span>
              </label>
              <select
                value={selectedPickup}
                onChange={(e) => { setSelectedPickup(e.target.value); setError(''); }}
                className="w-full bg-[#FBF4E7] text-[#3B2A22] p-2.5 rounded-lg border border-[#C79A3B]/40 focus:outline-none focus:ring-2 focus:ring-[#A6231A] text-xs font-medium"
              >
                <option value="">-- Choose Boarding Location --</option>
                {trip.pickupPoints.map((point, idx) => (
                  <option key={idx} value={point}>{point}</option>
                ))}
              </select>
            </div>

            {/* Drop Point Dropdown */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#3B2A22] uppercase tracking-wider flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-[#3E7B4F]" />
                <span>Return Drop Location</span>
              </label>
              <select
                value={selectedDrop}
                onChange={(e) => setSelectedDrop(e.target.value)}
                className="w-full bg-[#FBF4E7] text-[#3B2A22] p-2.5 rounded-lg border border-[#C79A3B]/40 focus:outline-none focus:ring-2 focus:ring-[#A6231A] text-xs font-medium"
              >
                {trip.dropPoints.map((point, idx) => (
                  <option key={idx} value={point}>{point}</option>
                ))}
              </select>
            </div>

            {/* Error Message */}
            {error && (
              <p className="text-xs text-[#B3382C] font-semibold bg-[#B3382C]/10 p-2 rounded border border-[#B3382C]/30 flex items-center space-x-1">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </p>
            )}

            {/* Summary Price Card */}
            <div className="bg-[#5C1A1A] text-white p-4 rounded-xl border border-[#C79A3B]/40 space-y-2 mt-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#FBF4E7]/80">Ticket Price:</span>
                <span className="font-bold text-[#C79A3B]">₹{trip.pricePerSeat} per seat</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#FBF4E7]/80">Status:</span>
                <span className="text-[#3E7B4F] font-bold bg-[#3E7B4F]/20 px-2 py-0.5 rounded">Seats Confirmed</span>
              </div>
            </div>

          </div>

          {/* Action Navigation Buttons */}
          <div className="pt-4 flex gap-3">
            <button
              onClick={onBack}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-[#3B2A22] py-2.5 rounded-lg text-xs font-bold border border-gray-300"
            >
              Back
            </button>
            <button
              onClick={handleNext}
              className="sacred-btn flex-2 bg-[#A6231A] hover:bg-[#801B14] text-white py-2.5 rounded-lg text-xs font-bold flex items-center justify-center space-x-2 border border-[#C79A3B]/40 shadow-md"
            >
              <span>Continue to Seats & Passengers</span>
              <ArrowRight className="w-4 h-4 text-[#C79A3B]" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
