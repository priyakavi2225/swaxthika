import React, { useState } from 'react';
import { Booking } from '../types';
import { Bus, Calendar, MapPin, Download, QrCode, FileText, XCircle, RotateCcw, Navigation, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

interface MyBookingsProps {
  bookings: Booking[];
  onCancelBooking: (bookingId: string) => void;
  onTrackBus: (booking: Booking) => void;
  openBookingFlow: (tripId?: string) => void;
}

export const MyBookings: React.FC<MyBookingsProps> = ({
  bookings,
  onCancelBooking,
  onTrackBus,
  openBookingFlow
}) => {
  const [activeTab, setActiveTab] = useState<'Upcoming' | 'Completed' | 'Cancelled'>('Upcoming');
  const [selectedBookingForQr, setSelectedBookingForQr] = useState<Booking | null>(null);
  const [cancelModalBooking, setCancelModalBooking] = useState<Booking | null>(null);

  const filteredBookings = bookings.filter((b) => b.status === activeTab);

  const handleConfirmCancel = () => {
    if (cancelModalBooking) {
      onCancelBooking(cancelModalBooking.id);
      setCancelModalBooking(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-[#5C1A1A] text-white p-6 rounded-2xl border-2 border-[#C79A3B]/40 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="bg-[#A6231A] text-white text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
            Devotee Dashboard
          </span>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#FBF4E7] mt-1">
            My Temple Day Trip Bookings
          </h1>
          <p className="text-xs text-[#FBF4E7]/80 mt-1">
            Access your confirmed VIP entry passes, digital tickets, live bus tracking, and invoice downloads.
          </p>
        </div>

        <button
          onClick={() => openBookingFlow()}
          className="sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white px-5 py-2.5 rounded-xl text-xs font-bold border border-[#C79A3B]/40 shadow-md self-start md:self-auto flex items-center space-x-1.5"
        >
          <Sparkles className="w-4 h-4 text-[#C79A3B]" />
          <span>Book New Sacred Trip</span>
        </button>
      </div>

      {/* Tabs Row */}
      <div className="flex border-b border-[#C79A3B]/30 space-x-2 text-xs font-bold">
        {(['Upcoming', 'Completed', 'Cancelled'] as const).map((tab) => {
          const count = bookings.filter((b) => b.status === tab).length;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 px-4 transition-all border-b-2 flex items-center space-x-2 ${
                activeTab === tab
                  ? 'border-[#A6231A] text-[#A6231A] font-extrabold'
                  : 'border-transparent text-[#6E655D] hover:text-[#3B2A22]'
              }`}
            >
              <span>{tab} Trips</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                activeTab === tab ? 'bg-[#A6231A] text-white' : 'bg-gray-200 text-[#3B2A22]'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bookings List */}
      {filteredBookings.length === 0 ? (
        <div className="bg-white rounded-xl p-12 text-center border border-[#C79A3B]/30 space-y-3">
          <Bus className="w-12 h-12 text-[#C79A3B] mx-auto opacity-60" />
          <h3 className="font-heading font-bold text-lg text-[#5C1A1A]">
            No {activeTab.toLowerCase()} temple trips found.
          </h3>
          <p className="text-xs text-[#6E655D]">Ready for your next devotional pilgrimage?</p>
          <button
            onClick={() => openBookingFlow()}
            className="sacred-btn bg-[#A6231A] text-white px-5 py-2.5 text-xs rounded-lg font-bold"
          >
            Explore Temple Routes
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredBookings.map((booking) => (
            <div 
              key={booking.id}
              className="bg-white rounded-xl border border-[#C79A3B]/30 p-5 shadow-sm hover:shadow-md transition-shadow space-y-4"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-gray-100 pb-3">
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold bg-[#FBF4E7] text-[#5C1A1A] px-2 py-0.5 rounded border border-[#C79A3B]/30">
                      {booking.id}
                    </span>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      booking.status === 'Upcoming' ? 'bg-[#3E7B4F] text-white' :
                      booking.status === 'Completed' ? 'bg-[#C79A3B] text-[#3B2A22]' : 'bg-[#B3382C] text-white'
                    }`}>
                      {booking.status}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#3B2A22]">{booking.templeName}</h3>
                </div>

                <div className="text-right text-xs space-y-0.5">
                  <span className="text-[#6E655D] block">Grand Total Paid</span>
                  <span className="font-heading font-extrabold text-lg text-[#A6231A]">₹{booking.pricing.grandTotal}</span>
                </div>
              </div>

              {/* Trip Grid Info */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs bg-[#FBF4E7] p-3 rounded-lg border border-[#C79A3B]/20">
                <div>
                  <span className="text-[10px] text-[#6E655D] font-bold uppercase block">Travel Date</span>
                  <p className="font-bold text-[#3B2A22]">{booking.travelDate}</p>
                </div>
                <div>
                  <span className="text-[10px] text-[#6E655D] font-bold uppercase block">Boarding Point</span>
                  <p className="font-bold text-[#3B2A22]">{booking.pickupPoint}</p>
                </div>
                <div>
                  <span className="text-[10px] text-[#6E655D] font-bold uppercase block">Allocated Seats</span>
                  <p className="font-bold text-[#A6231A]">{booking.seatNumbers.join(', ')}</p>
                </div>
                <div>
                  <span className="text-[10px] text-[#6E655D] font-bold uppercase block">Devotee Count</span>
                  <p className="font-bold text-[#3B2A22]">{booking.passengers.length} Passenger(s)</p>
                </div>
              </div>

              {/* Action Buttons Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs">
                
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedBookingForQr(booking)}
                    className="bg-[#5C1A1A] hover:bg-[#801B14] text-white px-3 py-1.5 rounded-lg font-bold flex items-center space-x-1.5 shadow-sm"
                  >
                    <QrCode className="w-3.5 h-3.5 text-[#C79A3B]" />
                    <span>View QR Pass</span>
                  </button>

                  <button
                    onClick={() => window.print()}
                    className="bg-[#FBF4E7] hover:bg-[#C79A3B]/20 text-[#5C1A1A] px-3 py-1.5 rounded-lg font-bold border border-[#C79A3B]/40 flex items-center space-x-1.5"
                  >
                    <Download className="w-3.5 h-3.5 text-[#A6231A]" />
                    <span>Download Ticket PDF</span>
                  </button>

                  {booking.status === 'Upcoming' && (
                    <button
                      onClick={() => onTrackBus(booking)}
                      className="bg-[#3E7B4F] hover:bg-[#3E7B4F]/90 text-white px-3 py-1.5 rounded-lg font-bold flex items-center space-x-1.5 shadow-sm"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Track Bus GPS</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center space-x-2">
                  {booking.status === 'Upcoming' && (
                    <button
                      onClick={() => setCancelModalBooking(booking)}
                      className="text-[#B3382C] hover:bg-[#B3382C]/10 px-3 py-1.5 rounded-lg font-semibold border border-[#B3382C]/30 flex items-center space-x-1"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Cancel Booking</span>
                    </button>
                  )}

                  {booking.status === 'Completed' && (
                    <button
                      onClick={() => openBookingFlow(booking.tripId)}
                      className="bg-[#A6231A] hover:bg-[#801B14] text-white px-3.5 py-1.5 rounded-lg font-bold flex items-center space-x-1"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-[#C79A3B]" />
                      <span>Rebook Trip</span>
                    </button>
                  )}
                </div>

              </div>

            </div>
          ))}
        </div>
      )}

      {/* QR Code Pass Modal */}
      {selectedBookingForQr && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 text-center space-y-4 border-2 border-[#C79A3B]">
            <h3 className="font-heading font-bold text-lg text-[#5C1A1A]">{selectedBookingForQr.templeName}</h3>
            <p className="text-xs text-[#6E655D]">Reference: {selectedBookingForQr.id}</p>
            
            {/* Simulated QR Code SVG */}
            <div className="w-48 h-48 mx-auto bg-white p-3 rounded-xl border-2 border-[#5C1A1A] shadow-inner">
              <svg viewBox="0 0 100 100" className="w-full h-full text-[#3B2A22]" fill="currentColor">
                <path d="M10,10 h30 v30 h-30 z M15,15 h20 v20 h-20 z M22,22 h6 v6 h-6 z" />
                <path d="M60,10 h30 v30 h-30 z M65,15 h20 v20 h-20 z M72,22 h6 v6 h-6 z" />
                <path d="M10,60 h30 v30 h-30 z M15,65 h20 v20 h-20 z M22,72 h6 v6 h-6 z" />
                <path d="M50,10 h5 v80 h-5 z M60,60 h10 v10 h-10 z M80,60 h10 v30 h-10 z M60,80 h20 v10 h-20 z" />
              </svg>
            </div>

            <p className="text-xs text-[#3E7B4F] font-bold">Present this QR Code to Bus Conductor upon boarding.</p>

            <button
              onClick={() => setSelectedBookingForQr(null)}
              className="w-full bg-[#3B2A22] text-white py-2 rounded-lg text-xs font-bold"
            >
              Close Pass
            </button>
          </div>
        </div>
      )}

      {/* Cancel Booking Confirmation Modal */}
      {cancelModalBooking && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 border-2 border-[#B3382C]">
            <h3 className="font-heading font-bold text-lg text-[#B3382C] flex items-center space-x-2">
              <AlertCircle className="w-5 h-5" />
              <span>Cancel Booking {cancelModalBooking.id}?</span>
            </h3>

            <p className="text-xs text-[#6E655D]">
              Cancellation of <strong>{cancelModalBooking.templeName}</strong> trip for {cancelModalBooking.passengers.length} passenger(s).
            </p>

            <div className="bg-[#FBF4E7] p-3 rounded-lg border border-[#C79A3B]/30 text-xs space-y-1">
              <div className="flex justify-between font-bold">
                <span>Original Paid:</span>
                <span>₹{cancelModalBooking.pricing.grandTotal}</span>
              </div>
              <div className="flex justify-between text-[#3E7B4F] font-bold">
                <span>Estimated Refund (100%):</span>
                <span>₹{cancelModalBooking.pricing.grandTotal}</span>
              </div>
              <p className="text-[10px] text-[#6E655D] pt-1">Refund will be credited back to original payment mode within 24 hours.</p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setCancelModalBooking(null)}
                className="flex-1 bg-gray-100 text-[#3B2A22] py-2 rounded-lg text-xs font-bold"
              >
                Keep Booking
              </button>
              <button
                onClick={handleConfirmCancel}
                className="flex-1 bg-[#B3382C] text-white py-2 rounded-lg text-xs font-bold"
              >
                Confirm Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
