import React, { useState } from 'react';
import { Passenger } from '../../types';
import { Users, UserPlus, Trash2, ShieldCheck, ArrowRight, ArrowLeft, CheckCircle2, AlertCircle, BookmarkPlus, Sparkles } from 'lucide-react';

interface Step3Props {
  trip: TempleTrip;
  passengers: Passenger[];
  setPassengers: (passengers: Passenger[]) => void;
  seatCount: number;
  setSeatCount: (count: number) => void;
  savedPassengers: Passenger[];
  onContinue: () => void;
  onBack: () => void;
}

export const Step3SeatsPassengers: React.FC<Step3Props> = ({
  trip,
  passengers,
  setPassengers,
  seatCount,
  setSeatCount,
  savedPassengers,
  onContinue,
  onBack
}) => {
  const [selectedSeatIds, setSelectedSeatIds] = useState<string[]>(() => {
    return Array.from({ length: seatCount }, (_, i) => `Seat ${(i + 4).toString().padStart(2, '0')}${i % 2 === 0 ? 'A' : 'B'}`);
  });

  const [validationError, setValidationError] = useState('');

  const maxSeats = Math.min(8, trip.availableSeats);

  // Update seat selection count
  const handleSeatCountChange = (newCount: number) => {
    if (newCount < 1 || newCount > maxSeats) return;
    setSeatCount(newCount);

    // Update seat labels array
    const newSeats = Array.from({ length: newCount }, (_, i) => `Seat ${(i + 4).toString().padStart(2, '0')}${i % 2 === 0 ? 'A' : 'B'}`);
    setSelectedSeatIds(newSeats);

    // Adjust passenger array size
    if (newCount > passengers.length) {
      const added: Passenger[] = Array.from({ length: newCount - passengers.length }, () => ({
        name: '',
        age: 30,
        gender: 'Male',
        phone: '',
        emergencyContact: '',
        aadharNumber: ''
      }));
      setPassengers([...passengers, ...added]);
    } else if (newCount < passengers.length) {
      setPassengers(passengers.slice(0, newCount));
    }
  };

  const handlePassengerChange = (index: number, field: keyof Passenger, value: any) => {
    const updated = [...passengers];
    updated[index] = { ...updated[index], [field]: value };
    setPassengers(updated);
    setValidationError('');
  };

  // Load a saved passenger into slot
  const loadSavedPassenger = (index: number, savedPassengerId: string) => {
    const found = savedPassengers.find((p) => (p.id || p.name) === savedPassengerId || p.name === savedPassengerId);
    if (found) {
      const updated = [...passengers];
      updated[index] = {
        name: found.name,
        age: found.age,
        gender: found.gender,
        phone: found.phone || '',
        emergencyContact: found.emergencyContact || '',
        aadharNumber: found.aadharNumber || ''
      };
      setPassengers(updated);
    }
  };

  const validateAndProceed = () => {
    for (let i = 0; i < passengers.length; i++) {
      const p = passengers[i];
      if (!p.name.trim()) {
        setValidationError(`Please enter name for Devotee #${i + 1}`);
        return;
      }
      if (!p.age || p.age <= 0 || p.age > 110) {
        setValidationError(`Please enter a valid age for Devotee #${i + 1}`);
        return;
      }
      if (!p.phone.trim() || p.phone.trim().length < 10) {
        setValidationError(`Please enter a valid 10-digit mobile number for Devotee #${i + 1}`);
        return;
      }
    }

    setValidationError('');
    onContinue();
  };

  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="bg-[#5C1A1A] text-white p-5 rounded-xl border border-[#C79A3B]/40 flex items-center justify-between">
        <div>
          <h2 className="font-heading font-extrabold text-xl text-[#FBF4E7] flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#C79A3B]" />
            <span>Step 2: Seats & Devotee Passenger Details</span>
          </h2>
          <p className="text-xs text-[#FBF4E7]/80 mt-1">
            Choose seat count and submit devotee information required for VIP temple entry.
          </p>
        </div>
        <div className="hidden sm:block text-xs font-bold text-[#C79A3B] bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
          <div className="flex items-center space-x-2">
            <span>Total Seats: {seatCount}</span>
            <span className="text-white/50">|</span>
            <span className="text-white">Total: ₹{seatCount * trip.pricePerSeat}</span>
          </div>
        </div>
      </div>

      {/* Seat Selection Panel */}
      <div className="bg-white p-5 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#C79A3B]/20 pb-4">
          <div>
            <h3 className="font-heading font-bold text-sm text-[#5C1A1A] uppercase tracking-wider flex items-center space-x-1.5">
              <Users className="w-4 h-4 text-[#A6231A]" />
              <span>Number of Devotees / Seats</span>
            </h3>
            <p className="text-xs text-[#6E655D]">
              Maximum {maxSeats} seats available for this trip.
            </p>
          </div>

          <div className="flex items-center space-x-4 bg-[#FBF4E7] p-1.5 rounded-lg border border-[#C79A3B]/30 self-start sm:self-auto">
            {/* Price per seat badge right next to controls */}
            <div className="bg-[#A6231A] text-white px-3 py-1 rounded-md text-xs font-bold shadow-sm whitespace-nowrap">
              ₹{trip.pricePerSeat} / seat
            </div>
            
            <div className="flex items-center space-x-3 border-l border-[#C79A3B]/30 pl-4">
              <button
                onClick={() => handleSeatCountChange(seatCount - 1)}
                disabled={seatCount <= 1}
                className="w-8 h-8 rounded-md bg-white text-[#5C1A1A] font-bold disabled:opacity-40 shadow-sm border border-[#C79A3B]/30 flex items-center justify-center text-base"
              >
                -
              </button>

              <span className="font-heading font-extrabold text-lg text-[#A6231A] px-2 min-w-[32px] text-center">
                {seatCount}
              </span>

              <button
                onClick={() => handleSeatCountChange(seatCount + 1)}
                disabled={seatCount >= maxSeats}
                className="w-8 h-8 rounded-md bg-[#A6231A] text-white font-bold disabled:opacity-40 shadow-sm border border-[#C79A3B]/30 flex items-center justify-center text-base"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Selected Seat Chips Bar */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-[#6E655D] uppercase tracking-wider">
            Allocated Seat Numbers:
          </label>
          <div className="flex flex-wrap gap-2">
            {selectedSeatIds.map((seat, idx) => (
              <span 
                key={idx}
                className="bg-[#A6231A] text-white text-xs font-bold px-3 py-1 rounded-md border border-[#C79A3B]/50 flex items-center space-x-1 shadow-sm"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C79A3B]" />
                <span>Devotee #{idx + 1} ({seat})</span>
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Devotees Passenger Forms List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-heading font-bold text-base text-[#5C1A1A]">
            Devotee Passenger Information
          </h3>
          <span className="text-xs text-[#6E655D] italic">
            * Mobile & Aadhar are required for VIP Darshan passes
          </span>
        </div>

        {passengers.map((passenger, index) => (
          <div 
            key={index} 
            className="bg-white p-5 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-4 relative"
          >
            {/* Passenger Header & Load Saved Dropdown */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 rounded-full bg-[#A6231A] text-white font-bold text-xs flex items-center justify-center">
                  {index + 1}
                </div>
                <h4 className="font-heading font-bold text-sm text-[#3B2A22]">
                  Devotee #{index + 1} ({selectedSeatIds[index] || `Seat ${index + 1}`})
                </h4>
              </div>

              {/* Load Saved Passenger Dropdown */}
              {savedPassengers.length > 0 && (
                <div className="flex items-center space-x-2">
                  <BookmarkPlus className="w-4 h-4 text-[#C79A3B]" />
                  <select
                    onChange={(e) => {
                      if (e.target.value) loadSavedPassenger(index, e.target.value);
                    }}
                    defaultValue=""
                    className="bg-[#FBF4E7] text-[#5C1A1A] text-xs font-semibold p-1.5 rounded-md border border-[#C79A3B]/30 focus:outline-none"
                  >
                    <option value="" disabled>-- Load Saved Family Member --</option>
                    {savedPassengers.map((saved, sIdx) => (
                      <option key={sIdx} value={saved.name}>
                        {saved.name} ({saved.relationship || 'Saved'})
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Form Fields Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              
              {/* Name */}
              <div className="space-y-1">
                <label className="block font-bold text-[#3B2A22]">
                  Full Name <span className="text-[#A6231A]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Devotee name as per ID"
                  value={passenger.name}
                  onChange={(e) => handlePassengerChange(index, 'name', e.target.value)}
                  className="w-full bg-[#FBF4E7]/60 text-[#3B2A22] p-2 rounded-lg border border-[#C79A3B]/30 focus:outline-none focus:ring-1 focus:ring-[#A6231A] font-medium"
                />
              </div>

              {/* Age */}
              <div className="space-y-1">
                <label className="block font-bold text-[#3B2A22]">
                  Age <span className="text-[#A6231A]">*</span>
                </label>
                <input
                  type="number"
                  min={1}
                  max={110}
                  placeholder="e.g. 45"
                  value={passenger.age || ''}
                  onChange={(e) => handlePassengerChange(index, 'age', Number(e.target.value))}
                  className="w-full bg-[#FBF4E7]/60 text-[#3B2A22] p-2 rounded-lg border border-[#C79A3B]/30 focus:outline-none focus:ring-1 focus:ring-[#A6231A] font-medium"
                />
              </div>

              {/* Gender */}
              <div className="space-y-1">
                <label className="block font-bold text-[#3B2A22]">
                  Gender <span className="text-[#A6231A]">*</span>
                </label>
                <select
                  value={passenger.gender}
                  onChange={(e) => handlePassengerChange(index, 'gender', e.target.value as any)}
                  className="w-full bg-[#FBF4E7]/60 text-[#3B2A22] p-2 rounded-lg border border-[#C79A3B]/30 focus:outline-none focus:ring-1 focus:ring-[#A6231A] font-medium"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Mobile Phone */}
              <div className="space-y-1">
                <label className="block font-bold text-[#3B2A22]">
                  Mobile Number <span className="text-[#A6231A]">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="10-digit phone"
                  value={passenger.phone}
                  onChange={(e) => handlePassengerChange(index, 'phone', e.target.value)}
                  className="w-full bg-[#FBF4E7]/60 text-[#3B2A22] p-2 rounded-lg border border-[#C79A3B]/30 focus:outline-none focus:ring-1 focus:ring-[#A6231A] font-medium"
                />
              </div>

              {/* Emergency Contact */}
              <div className="space-y-1">
                <label className="block font-bold text-[#3B2A22]">Emergency Phone</label>
                <input
                  type="tel"
                  placeholder="Alternative contact"
                  value={passenger.emergencyContact || ''}
                  onChange={(e) => handlePassengerChange(index, 'emergencyContact', e.target.value)}
                  className="w-full bg-[#FBF4E7]/60 text-[#3B2A22] p-2 rounded-lg border border-[#C79A3B]/30 focus:outline-none focus:ring-1 focus:ring-[#A6231A] font-medium"
                />
              </div>

              {/* Aadhar Number */}
              <div className="space-y-1 sm:col-span-2">
                <label className="block font-bold text-[#3B2A22]">
                  Aadhar Card Number <span className="text-[#6E655D] font-normal">(Required for Tirupati/VIP queue passes)</span>
                </label>
                <input
                  type="text"
                  placeholder="12-digit Aadhar (e.g., 4839 2019 4832)"
                  value={passenger.aadharNumber || ''}
                  onChange={(e) => handlePassengerChange(index, 'aadharNumber', e.target.value)}
                  className="w-full bg-[#FBF4E7]/60 text-[#3B2A22] p-2 rounded-lg border border-[#C79A3B]/30 focus:outline-none focus:ring-1 focus:ring-[#A6231A] font-medium"
                />
              </div>

            </div>

          </div>
        ))}
      </div>

      {/* Validation Error Banner */}
      {validationError && (
        <div className="bg-[#B3382C]/10 border border-[#B3382C]/40 p-3 rounded-lg text-xs font-bold text-[#B3382C] flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{validationError}</span>
        </div>
      )}

      {/* Navigation Footer */}
      <div className="pt-2 flex justify-end gap-3">
        <button
          onClick={validateAndProceed}
          className="sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white px-6 py-2.5 rounded-lg text-xs font-bold flex items-center space-x-2 border border-[#C79A3B]/40 shadow-md"
        >
          <span>Continue to Pooja Sets & Add-ons</span>
          <ArrowRight className="w-4 h-4 text-[#C79A3B]" />
        </button>
      </div>

    </div>
  );
};
