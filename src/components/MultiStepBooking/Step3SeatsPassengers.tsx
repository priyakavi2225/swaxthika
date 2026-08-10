import React, { useState } from 'react';
import { Passenger, TempleTrip } from '../../types';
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

  const TOTAL_BUS_CAPACITY = 25;
  const availableSeats = trip.availableSeats !== undefined ? trip.availableSeats : 25;
  const bookedSeatsCount = Math.max(0, TOTAL_BUS_CAPACITY - availableSeats);
  const maxSeatsAllowed = Math.min(TOTAL_BUS_CAPACITY, availableSeats);

  // Auto-fill Devotee #1 from onboarding user profile if empty
  React.useEffect(() => {
    if (savedPassengers && savedPassengers.length > 0 && passengers.length > 0) {
      const primary = savedPassengers[0];
      if (primary && (!passengers[0].name.trim() || passengers[0].name === 'Primary Devotee')) {
        const updated = [...passengers];
        updated[0] = {
          name: primary.name || updated[0].name,
          age: primary.age || updated[0].age || ('' as any),
          gender: primary.gender || updated[0].gender || ('' as any),
          phone: primary.phone || updated[0].phone || '',
          emergencyContact: primary.emergencyContact || updated[0].emergencyContact || '',
          aadharNumber: primary.aadharNumber || updated[0].aadharNumber || ''
        };
        setPassengers(updated);
      }
    }
  }, [savedPassengers]);

  // Update seat selection count
  const handleSeatCountChange = (newCount: number) => {
    if (newCount < 1) return;

    if (newCount > maxSeatsAllowed) {
      setValidationError(
        `Limit Exceeded! Only ${availableSeats} balance seat(s) are available in this bus coach (Max capacity: ${TOTAL_BUS_CAPACITY} passengers).`
      );
      return;
    }

    setValidationError('');
    setSeatCount(newCount);

    // Update seat labels array
    const newSeats = Array.from({ length: newCount }, (_, i) => `Seat ${(i + 1).toString().padStart(2, '0')}${i % 2 === 0 ? 'A' : 'B'}`);
    setSelectedSeatIds(newSeats);

    // Adjust passenger array size with auto-prefilled defaults
    if (newCount > passengers.length) {
      const leadPhone = passengers[0]?.phone || '';
      const added: Passenger[] = Array.from({ length: newCount - passengers.length }, (_, idx) => {
        const pNum = passengers.length + idx + 1;
        return {
          name: `Devotee ${pNum}`,
          age: '' as any,
          gender: '' as any,
          phone: leadPhone,
          emergencyContact: '',
          aadharNumber: ''
        };
      });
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
    const lead = passengers[0];
    if (!lead || !lead.name.trim()) {
      setValidationError('Please enter Primary Lead Devotee name.');
      return;
    }
    if (!lead.phone.trim() || lead.phone.trim().length < 10) {
      setValidationError('Please enter a valid 10-digit mobile number for Lead Devotee.');
      return;
    }

    // Auto-complete default values for additional seats if left blank
    const sanitizedPassengers = passengers.map((p, idx) => ({
      ...p,
      name: p.name.trim() || (idx === 0 ? 'Primary Devotee' : `Devotee ${idx + 1}`),
      phone: p.phone.trim() || lead.phone.trim(),
      age: Number(p.age) || 30,
      gender: p.gender || 'Male'
    }));

    setPassengers(sanitizedPassengers);
    setValidationError('');
    onContinue();
  };

  return (
    <div className="space-y-6 pb-24 sm:pb-0">

      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <button
            onClick={onBack}
            className="touch-target text-xs text-[#5C1A1A] hover:bg-[#5C1A1A]/10 flex items-center justify-center font-bold px-3 py-1.5 rounded-lg border border-[#C79A3B]/40 transition-colors space-x-1 shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>
          <div>
            <h2 className="font-heading font-extrabold text-xl text-[#5C1A1A] flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-[#C79A3B]" />
              <span>Step 2: Seats & Devotee Details</span>
            </h2>
          </div>
        </div>
      </div>

      {/* Seat Selection Panel */}
      <div className="bg-white p-5 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-4">

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#C79A3B]/20 pb-4">
          <div>
            <h3 className="font-heading font-bold text-sm text-[#5C1A1A] uppercase tracking-wider flex items-center space-x-1.5">
              <Users className="w-4 h-4 text-[#A6231A]" />
              <span>Select Devotee Seats</span>
            </h3>
            <div className="flex items-center space-x-2 mt-1">
              <span className="bg-[#5C1A1A]/10 text-[#5C1A1A] px-2 py-0.5 rounded text-[11px] font-bold">
                Max Bus Capacity: {TOTAL_BUS_CAPACITY} Seats
              </span>
              <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[11px] font-bold border border-emerald-300">
                Balance Seats Available: {availableSeats}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-4 bg-[#FBF4E7] p-1.5 rounded-lg border border-[#C79A3B]/30 self-start sm:self-auto">
            {/* Price per seat badge right next to controls */}
            <div className="bg-[#A6231A] text-white px-2.5 sm:px-3 py-1 rounded-md text-xs font-bold shadow-sm whitespace-nowrap">
              ₹{trip.pricePerSeat} / seat
            </div>

            <div className="flex items-center space-x-2 sm:space-x-3 border-l border-[#C79A3B]/30 pl-2 sm:pl-4">
              <button
                type="button"
                onClick={() => handleSeatCountChange(seatCount - 1)}
                disabled={seatCount <= 1}
                className="w-11 h-11 rounded-lg bg-white text-[#5C1A1A] font-bold disabled:opacity-40 shadow-sm border border-[#C79A3B]/40 flex items-center justify-center text-lg active:scale-95 transition-transform"
                aria-label="Decrease seat count"
              >
                -
              </button>

              <span className="font-heading font-extrabold text-xl text-[#A6231A] px-2 min-w-[36px] text-center">
                {seatCount}
              </span>

              <button
                type="button"
                onClick={() => handleSeatCountChange(seatCount + 1)}
                disabled={seatCount >= maxSeatsAllowed}
                className="w-11 h-11 rounded-lg bg-[#A6231A] text-white font-bold disabled:opacity-40 shadow-sm border border-[#C79A3B]/40 flex items-center justify-center text-lg active:scale-95 transition-transform"
                aria-label="Increase seat count"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {validationError && (
          <div className="bg-red-50 border-2 border-red-500 text-red-800 p-3 rounded-xl text-xs font-bold flex items-center space-x-2 animate-shake">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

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
                    className="bg-[#FBF4E7] text-[#5C1A1A] text-xs font-semibold p-2.5 rounded-md border border-[#C79A3B]/30 focus:outline-none"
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
                  onChange={(e) => handlePassengerChange(index, 'age', e.target.value ? Number(e.target.value) : '')}
                  className="w-full bg-[#FBF4E7]/60 text-[#3B2A22] p-2 rounded-lg border border-[#C79A3B]/30 focus:outline-none focus:ring-1 focus:ring-[#A6231A] font-medium"
                />
              </div>

              {/* Gender */}
              <div className="space-y-1">
                <label className="block font-bold text-[#3B2A22]">
                  Gender <span className="text-[#A6231A]">*</span>
                </label>
                <select
                  value={passenger.gender || ''}
                  onChange={(e) => handlePassengerChange(index, 'gender', e.target.value as any)}
                  className="w-full bg-[#FBF4E7]/60 text-[#3B2A22] p-2 rounded-lg border border-[#C79A3B]/30 focus:outline-none focus:ring-1 focus:ring-[#A6231A] font-medium"
                >
                  <option value="" disabled>-- Select Gender --</option>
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

      {/* Navigation Footer (Desktop / Tablet) */}
      <div className="hidden sm:flex pt-2 justify-end gap-3">
        <button
          onClick={validateAndProceed}
          className="sacred-btn min-h-[44px] bg-[#A6231A] hover:bg-[#801B14] text-white px-6 py-2.5 rounded-lg text-xs sm:text-sm font-bold flex items-center space-x-2 border border-[#C79A3B]/40 shadow-md active:scale-95 transition-transform"
        >
          <span>Continue to Pooja Sets & Add-ons</span>
          <ArrowRight className="w-4 h-4 text-[#C79A3B]" />
        </button>
      </div>

      {/* Sticky Mobile Bottom Nav Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-[#C79A3B]/30 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(0,0,0,0.08)] flex gap-3">
        <button
          onClick={onBack}
          className="touch-target flex-1 min-h-[44px] bg-white text-[#5C1A1A] font-bold px-3 py-2 rounded-lg border border-[#C79A3B]/40 flex items-center justify-center space-x-1 text-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>
        <button
          onClick={validateAndProceed}
          className="sacred-btn touch-target flex-[2] min-h-[44px] bg-[#A6231A] hover:bg-[#801B14] text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center justify-center space-x-2 border border-[#C79A3B]/40 shadow-md active:scale-95 transition-transform"
        >
          <span>Continue</span>
          <ArrowRight className="w-4 h-4 text-[#C79A3B]" />
        </button>
      </div>

    </div>
  );
};
