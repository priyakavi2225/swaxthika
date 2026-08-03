import React, { useState } from 'react';
import { Booking } from '../types';
import { CheckCircle2, Download, QrCode, Bus, FileText, Send, Phone, Calendar, MapPin, Users, Share2, Sparkles, X, ArrowRight } from 'lucide-react';

interface BookingSuccessModalProps {
  booking: Booking;
  onClose: () => void;
  onTrackBus: (booking: Booking) => void;
  onViewMyBookings: () => void;
}

export const BookingSuccessModal: React.FC<BookingSuccessModalProps> = ({
  booking,
  onClose,
  onTrackBus,
  onViewMyBookings
}) => {
  const [notificationSent, setNotificationSent] = useState(false);

  const handleDownloadTicket = () => {
    window.print();
  };

  const handleSendSMS = () => {
    setNotificationSent(true);
    setTimeout(() => setNotificationSent(false), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-[#FBF4E7] w-full max-w-2xl rounded-2xl border-2 border-[#C79A3B] shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-[#5C1A1A] text-white p-5 text-center relative border-b border-[#C79A3B]/40">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-1 rounded-full bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-12 h-12 rounded-full bg-[#3E7B4F] text-white mx-auto flex items-center justify-center mb-2 shadow-lg ring-4 ring-white/20">
            <CheckCircle2 className="w-7 h-7" />
          </div>

          <h2 className="font-heading font-extrabold text-2xl text-[#FBF4E7]">Booking Confirmed!</h2>
          <p className="text-xs text-[#C79A3B] font-semibold mt-0.5">
            Booking Reference ID: <span className="bg-black/30 px-2 py-0.5 rounded text-white font-mono">{booking.id}</span>
          </p>
        </div>

        {/* Scrollable Digital E-Ticket Pass Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-[#3B2A22]">
          
          {/* Notification Toast */}
          {notificationSent && (
            <div className="bg-[#3E7B4F] text-white text-xs font-bold p-3 rounded-xl border border-white/20 flex items-center justify-between shadow-md animate-bounce">
              <span className="flex items-center space-x-2">
                <Send className="w-4 h-4 text-[#C79A3B]" />
                <span>SMS E-Ticket & WhatsApp Pass re-sent to devotee mobile!</span>
              </span>
            </div>
          )}

          {/* E-Ticket Pass Card */}
          <div className="bg-white rounded-xl border-2 border-dashed border-[#C79A3B] p-5 shadow-sm relative space-y-4">
            
            {/* Stamp Badge */}
            <div className="absolute top-4 right-4 bg-[#3E7B4F]/10 border border-[#3E7B4F]/40 text-[#3E7B4F] text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              Confirmed VIP Pass
            </div>

            {/* Temple & Departure */}
            <div className="space-y-1">
              <span className="text-[10px] text-[#A6231A] font-bold uppercase tracking-wider">
                Swaxthika Travel E-Pass
              </span>
              <h3 className="font-heading font-extrabold text-xl text-[#5C1A1A]">
                {booking.templeName}
              </h3>
              <p className="text-xs text-[#6E655D] flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-[#A6231A]" />
                <span>{booking.city} • Travel Date: <strong className="text-[#3B2A22]">{booking.travelDate}</strong></span>
              </p>
            </div>

            {/* Grid Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-[#FBF4E7] p-3 rounded-lg border border-[#C79A3B]/30 text-xs">
              <div>
                <span className="text-[10px] text-[#6E655D] uppercase font-bold block">Boarding Point</span>
                <p className="font-bold text-[#3B2A22]">{booking.pickupPoint}</p>
              </div>

              <div>
                <span className="text-[10px] text-[#6E655D] uppercase font-bold block">Allocated Seats</span>
                <p className="font-bold text-[#A6231A]">{booking.seatNumbers.join(', ')}</p>
              </div>

              <div>
                <span className="text-[10px] text-[#6E655D] uppercase font-bold block">Bus Captain & Bus</span>
                <p className="font-bold text-[#3B2A22]">{booking.driverName} ({booking.busNumber})</p>
              </div>
            </div>

            {/* Passengers Registered */}
            <div className="space-y-1 text-xs">
              <span className="font-bold text-[#5C1A1A] uppercase tracking-wider block text-[11px]">
                Devotee Passengers ({booking.passengers.length})
              </span>
              <div className="flex flex-wrap gap-2">
                {booking.passengers.map((p, idx) => (
                  <span key={idx} className="bg-[#FBF4E7] text-[#3B2A22] px-2.5 py-1 rounded-md border border-[#C79A3B]/30 font-medium text-[11px]">
                    {p.name} ({p.age}y, {p.gender})
                  </span>
                ))}
              </div>
            </div>

            {/* QR Code Bar */}
            <div className="pt-3 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#5C1A1A] text-white p-4 rounded-xl">
              <div className="space-y-1 text-center sm:text-left">
                <span className="text-[10px] text-[#C79A3B] uppercase font-bold tracking-wider block">
                  Scan at Bus Boarding & VIP Queue
                </span>
                <p className="font-mono text-sm font-bold text-white">{booking.qrCode}</p>
                <p className="text-[10px] text-[#FBF4E7]/70">Show this QR on your phone to Bus Conductor.</p>
              </div>

              {/* Simulated QR Box */}
              <div className="w-20 h-20 bg-white p-1.5 rounded-lg shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full text-[#3B2A22]" fill="currentColor">
                  <path d="M10,10 h30 v30 h-30 z M15,15 h20 v20 h-20 z M22,22 h6 v6 h-6 z" />
                  <path d="M60,10 h30 v30 h-30 z M65,15 h20 v20 h-20 z M72,22 h6 v6 h-6 z" />
                  <path d="M10,60 h30 v30 h-30 z M15,65 h20 v20 h-20 z M22,72 h6 v6 h-6 z" />
                  <path d="M50,10 h5 v80 h-5 z M60,60 h10 v10 h-10 z M80,60 h10 v30 h-10 z M60,80 h20 v10 h-20 z" />
                </svg>
              </div>
            </div>

          </div>

          {/* Action Buttons Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            
            <button
              onClick={handleDownloadTicket}
              className="bg-[#A6231A] hover:bg-[#801B14] text-white p-2.5 rounded-lg font-bold flex flex-col items-center justify-center space-y-1 border border-[#C79A3B]/40 shadow-sm"
            >
              <Download className="w-4 h-4 text-[#C79A3B]" />
              <span>Print / Download PDF</span>
            </button>

            <button
              onClick={handleSendSMS}
              className="bg-[#FBF4E7] hover:bg-[#C79A3B]/20 text-[#5C1A1A] p-2.5 rounded-lg font-bold flex flex-col items-center justify-center space-y-1 border border-[#C79A3B]/40"
            >
              <Send className="w-4 h-4 text-[#A6231A]" />
              <span>Resend SMS / WhatsApp</span>
            </button>

            <button
              onClick={() => { onTrackBus(booking); onClose(); }}
              className="bg-[#3E7B4F] hover:bg-[#3E7B4F]/90 text-white p-2.5 rounded-lg font-bold flex flex-col items-center justify-center space-y-1 border border-white/20 shadow-sm"
            >
              <Bus className="w-4 h-4 text-[#FBF4E7]" />
              <span>Track Bus Location</span>
            </button>

            <button
              onClick={() => { onViewMyBookings(); onClose(); }}
              className="bg-[#3B2A22] hover:bg-[#3B2A22]/90 text-white p-2.5 rounded-lg font-bold flex flex-col items-center justify-center space-y-1 border border-[#C79A3B]/30"
            >
              <FileText className="w-4 h-4 text-[#C79A3B]" />
              <span>View My Bookings</span>
            </button>

          </div>

        </div>

      </div>
    </div>
  );
};
