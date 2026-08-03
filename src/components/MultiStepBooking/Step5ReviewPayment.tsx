import React, { useState } from 'react';
import { TempleTrip, Passenger, SelectedPoojaItem, PricingSummary, Booking } from '../../types';
import { CreditCard, QrCode, Building2, Wallet, ShieldCheck, CheckCircle2, ArrowLeft, Lock, Loader2, Sparkles, AlertCircle } from 'lucide-react';

interface Step5Props {
  trip: TempleTrip;
  travelDate: string;
  pickupPoint: string;
  passengers: Passenger[];
  selectedPoojaSets: SelectedPoojaItem[];
  pricing: PricingSummary;
  onPaymentComplete: (booking: Booking) => void;
  onBack: () => void;
}

export const Step5ReviewPayment: React.FC<Step5Props> = ({
  trip,
  travelDate,
  pickupPoint,
  passengers,
  selectedPoojaSets,
  pricing,
  onPaymentComplete,
  onBack
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'NetBanking' | 'Wallet'>('UPI');
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [upiId, setUpiId] = useState('devotee@okaxis');

  const handlePayNow = () => {
    setIsProcessing(true);

    // Simulate payment gateway delay (1.5 seconds)
    setTimeout(() => {
      const bookingId = `SWAX-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const newBooking: Booking = {
        id: bookingId,
        tripId: trip.id,
        templeName: trip.templeName,
        city: trip.city,
        travelDate: travelDate,
        pickupPoint: pickupPoint || trip.pickupPoints[0],
        passengers: passengers,
        selectedPoojaSets: selectedPoojaSets,
        seatNumbers: passengers.map((_, i) => `Seat ${(i + 4).toString().padStart(2, '0')}${i % 2 === 0 ? 'A' : 'B'}`),
        pricing: pricing,
        paymentStatus: 'Paid',
        paymentMethod: paymentMethod === 'UPI' ? 'UPI (GPay / PhonePe)' : paymentMethod === 'Card' ? 'Credit / Debit Card' : paymentMethod,
        bookingDate: new Date().toISOString().split('T')[0],
        qrCode: `${bookingId}-TICKET-PASS`,
        status: 'Upcoming',
        busNumber: 'TN 01 AK 7788',
        driverName: 'Murugan (Captain)',
        driverPhone: '+91 94440 12345',
        busLocation: {
          currentLocation: 'Depot - Departure Scheduled for ' + trip.departureTime,
          nextStop: pickupPoint,
          etaMinutes: 120,
          speedKm: 0,
          lastUpdated: 'Just now'
        }
      };

      setIsProcessing(false);
      onPaymentComplete(newBooking);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="bg-[#5C1A1A] text-white p-5 rounded-xl border border-[#C79A3B]/40 flex items-center justify-between">
        <div>
          <h2 className="font-heading font-extrabold text-xl text-[#FBF4E7] flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#C79A3B]" />
            <span>Step 5: Review Booking & Secure Payment</span>
          </h2>
          <p className="text-xs text-[#FBF4E7]/80 mt-1">
            256-Bit SSL Encrypted Payment Gateway. Instant SMS & E-Ticket Generation.
          </p>
        </div>
        <div className="hidden sm:flex items-center space-x-1 text-xs text-[#3E7B4F] bg-[#3E7B4F]/20 px-3 py-1.5 rounded-lg border border-[#3E7B4F]/40 font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>SSL Secure Checkout</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Order Summary */}
        <div className="lg:col-span-7 bg-white p-5 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-4">
          
          <h3 className="font-heading font-bold text-base text-[#5C1A1A] border-b border-[#C79A3B]/20 pb-2">
            Trip & Devotee Summary
          </h3>

          {/* Trip Header */}
          <div className="bg-[#FBF4E7] p-4 rounded-xl border border-[#C79A3B]/30 flex items-center space-x-4">
            <img 
              src={trip.image} 
              alt={trip.templeName}
              className="w-16 h-16 rounded-lg object-cover border border-[#C79A3B]/40"
            />
            <div className="space-y-0.5 text-xs">
              <span className="text-[10px] bg-[#A6231A] text-white px-2 py-0.5 rounded font-bold uppercase">
                {trip.category}
              </span>
              <h4 className="font-heading font-bold text-sm text-[#3B2A22]">{trip.templeName}</h4>
              <p className="text-[#6E655D]">{trip.city}, {trip.state} • {travelDate}</p>
              <p className="text-[#A6231A] font-semibold">Boarding: {pickupPoint}</p>
            </div>
          </div>

          {/* Devotees List */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#5C1A1A] uppercase tracking-wider block">
              Registered Devotees ({passengers.length})
            </span>
            <div className="bg-[#FBF4E7]/50 p-3 rounded-lg border border-[#C79A3B]/20 space-y-2 text-xs">
              {passengers.map((p, idx) => (
                <div key={idx} className="flex items-center justify-between border-b border-gray-200/60 pb-1.5 last:border-none last:pb-0">
                  <div className="flex items-center space-x-2">
                    <span className="w-5 h-5 rounded-full bg-[#A6231A] text-white text-[10px] font-bold flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="font-bold text-[#3B2A22]">{p.name}</span>
                    <span className="text-[#6E655D]">({p.age} yrs, {p.gender})</span>
                  </div>
                  <span className="text-[#3E7B4F] font-bold text-[11px]">VIP Darshan Pass Ready</span>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Pooja Kits */}
          {selectedPoojaSets.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#5C1A1A] uppercase tracking-wider block">
                Selected Pooja Sets & Add-ons
              </span>
              <div className="bg-[#FBF4E7]/50 p-3 rounded-lg border border-[#C79A3B]/20 space-y-1.5 text-xs">
                {selectedPoojaSets.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <span className="text-[#3B2A22] font-medium">{item.title} (x{item.quantity})</span>
                    <span className="font-bold text-[#A6231A]">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Comprehensive Price Breakdown */}
          <div className="bg-[#5C1A1A] text-white p-4 rounded-xl space-y-2 text-xs">
            <h4 className="font-heading font-bold text-sm text-[#C79A3B] border-b border-white/10 pb-1.5">
              Price Breakdown
            </h4>

            <div className="flex justify-between text-[#FBF4E7]/90">
              <span>Seats Total ({passengers.length} x ₹{trip.pricePerSeat}):</span>
              <span className="font-semibold">₹{pricing.seatTotal}</span>
            </div>

            {pricing.poojaTotal > 0 && (
              <div className="flex justify-between text-[#FBF4E7]/90">
                <span>Pooja Kits Total:</span>
                <span className="font-semibold">₹{pricing.poojaTotal}</span>
              </div>
            )}

            <div className="flex justify-between text-[#FBF4E7]/90">
              <span>Service & Booking Fee:</span>
              <span className="font-semibold">₹{pricing.serviceFee}</span>
            </div>

            <div className="flex justify-between text-[#FBF4E7]/90">
              <span>GST (5%):</span>
              <span className="font-semibold">₹{pricing.gst}</span>
            </div>

            <div className="pt-2 border-t border-white/20 flex justify-between items-center text-sm font-bold text-[#C79A3B]">
              <span>Grand Total Amount:</span>
              <span className="font-heading text-lg">₹{pricing.grandTotal}</span>
            </div>
          </div>

        </div>

        {/* Right Column: Payment Gateways Selector */}
        <div className="lg:col-span-5 bg-white p-5 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            
            <h3 className="font-heading font-bold text-base text-[#5C1A1A] border-b border-[#C79A3B]/20 pb-2">
              Select Payment Method
            </h3>

            {/* Payment Method Selector Tabs */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('UPI')}
                className={`p-3 rounded-lg text-xs font-bold flex items-center space-x-2 border transition-all ${
                  paymentMethod === 'UPI'
                    ? 'bg-[#A6231A] text-white border-[#A6231A] shadow-md'
                    : 'bg-[#FBF4E7] text-[#3B2A22] border-[#C79A3B]/30 hover:bg-[#FBF4E7]/80'
                }`}
              >
                <QrCode className="w-4 h-4 text-[#C79A3B]" />
                <span>UPI / QR Code</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('Card')}
                className={`p-3 rounded-lg text-xs font-bold flex items-center space-x-2 border transition-all ${
                  paymentMethod === 'Card'
                    ? 'bg-[#A6231A] text-white border-[#A6231A] shadow-md'
                    : 'bg-[#FBF4E7] text-[#3B2A22] border-[#C79A3B]/30 hover:bg-[#FBF4E7]/80'
                }`}
              >
                <CreditCard className="w-4 h-4 text-[#C79A3B]" />
                <span>Credit / Debit Card</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('NetBanking')}
                className={`p-3 rounded-lg text-xs font-bold flex items-center space-x-2 border transition-all ${
                  paymentMethod === 'NetBanking'
                    ? 'bg-[#A6231A] text-white border-[#A6231A] shadow-md'
                    : 'bg-[#FBF4E7] text-[#3B2A22] border-[#C79A3B]/30 hover:bg-[#FBF4E7]/80'
                }`}
              >
                <Building2 className="w-4 h-4 text-[#C79A3B]" />
                <span>Net Banking</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('Wallet')}
                className={`p-3 rounded-lg text-xs font-bold flex items-center space-x-2 border transition-all ${
                  paymentMethod === 'Wallet'
                    ? 'bg-[#A6231A] text-white border-[#A6231A] shadow-md'
                    : 'bg-[#FBF4E7] text-[#3B2A22] border-[#C79A3B]/30 hover:bg-[#FBF4E7]/80'
                }`}
              >
                <Wallet className="w-4 h-4 text-[#C79A3B]" />
                <span>Wallets (Paytm)</span>
              </button>
            </div>

            {/* Payment Method Details Form Container */}
            <div className="bg-[#FBF4E7] p-4 rounded-xl border border-[#C79A3B]/30 space-y-3 text-xs">
              
              {paymentMethod === 'UPI' && (
                <div className="space-y-3 text-center">
                  <p className="font-bold text-[#5C1A1A]">Scan QR using Google Pay, PhonePe, or Paytm</p>
                  
                  {/* Simulated QR Code Canvas/SVG */}
                  <div className="w-32 h-32 mx-auto bg-white p-2 rounded-lg border-2 border-[#C79A3B] shadow-inner flex flex-col items-center justify-center">
                    <svg viewBox="0 0 100 100" className="w-full h-full text-[#3B2A22]" fill="currentColor">
                      <path d="M10,10 h30 v30 h-30 z M15,15 h20 v20 h-20 z M22,22 h6 v6 h-6 z" />
                      <path d="M60,10 h30 v30 h-30 z M65,15 h20 v20 h-20 z M72,22 h6 v6 h-6 z" />
                      <path d="M10,60 h30 v30 h-30 z M15,65 h20 v20 h-20 z M22,72 h6 v6 h-6 z" />
                      <path d="M50,10 h5 v80 h-5 z M60,60 h10 v10 h-10 z M80,60 h10 v30 h-10 z M60,80 h20 v10 h-20 z" />
                    </svg>
                  </div>

                  <div className="space-y-1">
                    <label className="block font-bold text-[#3B2A22]">Or Enter VPA / UPI ID:</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full bg-white text-[#3B2A22] p-2 rounded border border-[#C79A3B]/40 text-center font-bold"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'Card' && (
                <div className="space-y-2">
                  <div>
                    <label className="block font-bold text-[#3B2A22]">Card Number</label>
                    <input
                      type="text"
                      placeholder="4532 •••• •••• 8890"
                      value={cardDetails.number}
                      onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                      className="w-full bg-white text-[#3B2A22] p-2 rounded border border-[#C79A3B]/40 font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-bold text-[#3B2A22]">Expiry Date</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={cardDetails.expiry}
                        onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                        className="w-full bg-white text-[#3B2A22] p-2 rounded border border-[#C79A3B]/40 text-center"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#3B2A22]">CVV</label>
                      <input
                        type="password"
                        maxLength={4}
                        placeholder="•••"
                        value={cardDetails.cvv}
                        onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                        className="w-full bg-white text-[#3B2A22] p-2 rounded border border-[#C79A3B]/40 text-center"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'NetBanking' && (
                <div className="space-y-2">
                  <label className="block font-bold text-[#3B2A22]">Select Your Bank:</label>
                  <select className="w-full bg-white text-[#3B2A22] p-2 rounded border border-[#C79A3B]/40 font-semibold">
                    <option>State Bank of India (SBI)</option>
                    <option>HDFC Bank</option>
                    <option>ICICI Bank</option>
                    <option>Axis Bank</option>
                    <option>Canara Bank</option>
                    <option>Indian Overseas Bank (IOB)</option>
                  </select>
                </div>
              )}

              {paymentMethod === 'Wallet' && (
                <div className="space-y-2">
                  <label className="block font-bold text-[#3B2A22]">Select Digital Wallet:</label>
                  <select className="w-full bg-white text-[#3B2A22] p-2 rounded border border-[#C79A3B]/40 font-semibold">
                    <option>Paytm Wallet</option>
                    <option>Amazon Pay</option>
                    <option>PhonePe Wallet</option>
                    <option>Freecharge</option>
                  </select>
                </div>
              )}

            </div>

          </div>

          {/* Submit CTA & Back */}
          <div className="pt-4 space-y-3">
            <button
              onClick={handlePayNow}
              disabled={isProcessing}
              className="sacred-btn w-full bg-[#A6231A] hover:bg-[#801B14] text-white py-3 rounded-xl text-sm font-extrabold flex items-center justify-center space-x-2 border border-[#C79A3B]/50 shadow-lg disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin text-[#C79A3B]" />
                  <span>Securing VIP Passes & Processing...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4 text-[#C79A3B]" />
                  <span>Pay ₹{pricing.grandTotal} & Confirm Booking</span>
                </>
              )}
            </button>

            <button
              onClick={onBack}
              disabled={isProcessing}
              className="w-full bg-transparent hover:bg-gray-100 text-[#3B2A22] py-2 rounded-lg text-xs font-bold border border-gray-300 flex items-center justify-center space-x-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Pooja Sets</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
