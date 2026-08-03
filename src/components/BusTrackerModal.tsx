import React from 'react';
import { Booking } from '../types';
import { Bus, Navigation, Phone, Clock, MapPin, X, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface BusTrackerModalProps {
  booking: Booking;
  onClose: () => void;
}

export const BusTrackerModal: React.FC<BusTrackerModalProps> = ({ booking, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#FBF4E7] w-full max-w-lg rounded-2xl border-2 border-[#C79A3B] shadow-2xl overflow-hidden text-[#3B2A22] space-y-0">
        
        {/* Header */}
        <div className="bg-[#5C1A1A] text-white p-5 flex items-center justify-between border-b border-[#C79A3B]/40">
          <div className="flex items-center space-x-2">
            <Bus className="w-5 h-5 text-[#C79A3B]" />
            <h2 className="font-heading font-extrabold text-lg text-[#FBF4E7]">Live GPS Bus Tracker</h2>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 text-xs">
          
          <div className="bg-white p-4 rounded-xl border border-[#C79A3B]/30 space-y-2">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] bg-[#A6231A] text-white px-2 py-0.5 rounded font-bold uppercase">{booking.busNumber}</span>
                <h3 className="font-heading font-bold text-base text-[#3B2A22] mt-1">{booking.templeName}</h3>
              </div>
              <span className="text-[#3E7B4F] bg-[#3E7B4F]/10 px-2 py-1 rounded text-[10px] font-bold flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-[#3E7B4F] animate-pulse"></span>
                <span>Signal Strong</span>
              </span>
            </div>

            <p className="text-[#6E655D]">Boarding Location: <strong>{booking.pickupPoint}</strong></p>
          </div>

          {/* Map Graphic Simulator */}
          <div className="relative h-44 bg-[#3B2A22] rounded-xl overflow-hidden border border-[#C79A3B]/40 p-4 flex flex-col justify-between">
            <div className="absolute inset-0 bg-[radial-gradient(#C79A3B_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
            
            {/* Route Line */}
            <div className="relative z-10 space-y-6 my-auto">
              <div className="flex items-center justify-between text-white text-[11px] font-bold">
                <span className="flex items-center space-x-1">
                  <MapPin className="w-4 h-4 text-[#C79A3B]" />
                  <span>Depot / Origin</span>
                </span>
                <span className="flex items-center space-x-1 text-[#3E7B4F]">
                  <Bus className="w-4 h-4" />
                  <span>{booking.busLocation?.currentLocation || 'En Route'}</span>
                </span>
                <span className="flex items-center space-x-1 text-[#A6231A]">
                  <MapPin className="w-4 h-4" />
                  <span>{booking.city} Temple</span>
                </span>
              </div>

              {/* Progress Line */}
              <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden relative">
                <div className="bg-gradient-to-r from-[#C79A3B] via-[#3E7B4F] to-[#A6231A] h-full w-[65%]" />
              </div>
            </div>

            <div className="relative z-10 flex justify-between text-[10px] text-[#C79A3B] font-semibold">
              <span>ETA: {booking.busLocation?.etaMinutes || 40} Mins</span>
              <span>Speed: {booking.busLocation?.speedKm || 65} km/h</span>
              <span>Updated: {booking.busLocation?.lastUpdated || 'Just now'}</span>
            </div>
          </div>

          {/* Bus Captain Details */}
          <div className="bg-white p-4 rounded-xl border border-[#C79A3B]/30 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-[#6E655D] font-bold uppercase block">Bus Captain & Driver</span>
              <p className="font-bold text-[#3B2A22]">{booking.driverName}</p>
            </div>
            <a
              href={`tel:${booking.driverPhone}`}
              className="bg-[#3E7B4F] text-white px-3 py-2 rounded-lg font-bold flex items-center space-x-1 hover:bg-[#3E7B4F]/90"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Driver</span>
            </a>
          </div>

        </div>

        <div className="p-4 bg-white border-t border-[#C79A3B]/30 text-right">
          <button onClick={onClose} className="sacred-btn bg-[#5C1A1A] text-white px-5 py-2 rounded-lg text-xs font-bold">
            Close Tracker
          </button>
        </div>

      </div>
    </div>
  );
};
