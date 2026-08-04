import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageSquare, CheckCircle2, Sparkles } from 'lucide-react';

export const ContactUs: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', topic: 'Day Trip Booking', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', email: '', topic: 'Day Trip Booking', message: '' });
    }, 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Banner */}
      <div className="text-center space-y-2 mb-6">
        <span className="text-[#A6231A] text-[11px] font-bold uppercase tracking-wider">
          24/7 Devotee Support
        </span>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#5C1A1A] drop-shadow-sm flex items-center justify-center gap-3">
          <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-[#C79A3B]" />
          <span>Get in Touch with Swaxthika Travel</span>
        </h1>
        <p className="text-sm font-bold text-[#5C1A1A] max-w-lg mx-auto">
          Have questions about VIP darshan dress code, senior citizen pickup, or custom group temple tours? Our team is available 24/7.
        </p>
      </div>

      {submitted && (
        <div className="bg-[#3E7B4F] text-white p-4 rounded-xl text-xs font-bold flex items-center space-x-2 border border-white/30 animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-[#C79A3B]" />
          <span>Thank you! Your message has been received. Our Devotee Relations Executive will call you within 30 minutes.</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-[#C79A3B]/30 shadow-sm space-y-4">
          <h2 className="font-heading font-bold text-lg text-[#5C1A1A]">Send Us a Message</h2>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block font-bold text-[#3B2A22]">Your Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Ramesh Kumar"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#FBF4E7] p-2.5 rounded-lg border border-[#C79A3B]/30 font-medium"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-[#3B2A22]">Mobile Number *</label>
                <input
                  type="tel"
                  placeholder="10-digit phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-[#FBF4E7] p-2.5 rounded-lg border border-[#C79A3B]/30 font-medium"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block font-bold text-[#3B2A22]">Email Address</label>
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#FBF4E7] p-2.5 rounded-lg border border-[#C79A3B]/30 font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-bold text-[#3B2A22]">Query Topic</label>
                <select
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="w-full bg-[#FBF4E7] p-2.5 rounded-lg border border-[#C79A3B]/30 font-medium"
                >
                  <option value="Day Trip Booking">Day Trip Booking Query</option>
                  <option value="VIP Darshan Token">VIP Darshan & Dress Code</option>
                  <option value="Custom Family Tour">Custom Family Group Tour</option>
                  <option value="Pooja Set Prasadam">Pooja Set & Prasadam Delivery</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block font-bold text-[#3B2A22]">Message / Special Requirement</label>
              <textarea
                rows={4}
                placeholder="Type your questions or special requirements here..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-[#FBF4E7] p-2.5 rounded-lg border border-[#C79A3B]/30 font-medium"
                required
              />
            </div>

            <button
              type="submit"
              className="sacred-btn w-full bg-[#A6231A] hover:bg-[#801B14] text-white py-3 rounded-lg font-bold flex items-center justify-center space-x-2 border border-[#C79A3B]/40 shadow-md"
            >
              <Send className="w-4 h-4 text-[#C79A3B]" />
              <span>Submit Query</span>
            </button>
          </form>
        </div>

        {/* Office Details & Map */}
        <div className="lg:col-span-5 space-y-4 text-xs">
          
          <div className="bg-[#5C1A1A] text-white p-6 rounded-2xl space-y-4">
            <h3 className="font-heading font-bold text-base text-[#C79A3B]">Head Office & Helpline</h3>
            
            <div className="space-y-3 text-xs">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#C79A3B] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white">Chennai Branch (Headquarters)</strong>
                  <span className="text-[#FBF4E7]/80">No. 42, Gopuram Street, T. Nagar, Chennai - 600017</span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#C79A3B] shrink-0" />
                <div>
                  <strong className="block text-white">24/7 Helpline Phone</strong>
                  <span className="text-[#FBF4E7]/80">+91 98765 43210 / 044 2834 9988</span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#C79A3B] shrink-0" />
                <div>
                  <strong className="block text-white">Email Address</strong>
                  <span className="text-[#FBF4E7]/80">support@swaxthikatravel.com</span>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Button */}
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-[#3E7B4F] hover:bg-[#3E7B4F]/90 text-white py-2.5 rounded-xl text-center font-bold text-xs shadow-md"
            >
              WhatsApp Devotee Support
            </a>
          </div>

          {/* Interactive Map Graphic Representation */}
          <div className="bg-white p-4 rounded-2xl border border-[#C79A3B]/30 space-y-2">
            <h4 className="font-heading font-bold text-xs text-[#5C1A1A] uppercase tracking-wider">Office Map & Location</h4>
            <div className="h-40 bg-[#3B2A22] rounded-xl overflow-hidden relative flex items-center justify-center p-4">
              <div className="absolute inset-0 bg-[radial-gradient(#C79A3B_1px,transparent_1px)] [background-size:12px_12px] opacity-20" />
              <div className="relative z-10 text-center space-y-1 text-white">
                <MapPin className="w-8 h-8 text-[#A6231A] mx-auto animate-bounce" />
                <p className="font-bold text-xs">Swaxthika Travel Head Office</p>
                <p className="text-[10px] text-[#C79A3B]">T. Nagar, Chennai, Tamil Nadu</p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
