import React, { useState, useEffect, useMemo } from 'react';
import { TempleTrip, Booking, PoojaSet, CrowdLevel, UserProfile, Passenger } from '../types';
import { 
  updateTripCrowdLevelInSupabase, 
  upsertTripInSupabase, 
  upsertPoojaInSupabase, 
  deletePoojaInSupabase, 
  supabase, 
  mapRowToProfile 
} from '../lib/supabase';
import { 
  ShieldCheck, Plus, Edit, Trash2, Bus, Users, DollarSign, Calendar, AlertCircle, 
  Search, Save, CheckCircle2, Navigation, RefreshCw, Star, Package, UserCheck,
  Store, Printer, CreditCard, QrCode, PhoneCall, Check, X
} from 'lucide-react';

interface AdminDashboardProps {
  trips: TempleTrip[];
  setTrips: React.Dispatch<React.SetStateAction<TempleTrip[]>>;
  bookings: Booking[];
  setBookings: React.Dispatch<React.SetStateAction<Booking[]>>;
  poojaSets: PoojaSet[];
  setPoojaSets: React.Dispatch<React.SetStateAction<PoojaSet[]>>;
}

const MASTER_KOVIL_SLOTS = [
  'Sri Venkateswara Swamy Temple (Tirupati)',
  'Srikalahasteeswara Temple (Srikalahasti)',
  'Sri Padmavathi Ammavari Temple (Tiruchanur)',
  'Meenakshi Amman Temple (Madurai)',
  'Thiruparankundram Murugan Temple (Madurai)',
  'Pazhamudhircholai Murugan Temple (Madurai)',
  'Ramanathaswamy Temple (Rameshwaram)',
  '22 Holy Theerthams (Rameshwaram)',
  'Dhanushkodi Ruins & Sangam (Rameshwaram)',
  'Pamban Bridge Viewpoint (Rameshwaram)',
  'Brihadeeswarar Temple (Thanjavur)',
  'Chidambaram Natarajar Temple (Chidambaram)',
  'Thingaloor Chandran Navagraha Shrine',
  'Kamakshi Amman Temple (Kanchipuram)',
  'Varadharaja Perumal Temple (Kanchipuram)',
  'Ekambareswarar Temple (Kanchipuram)',
  'Kailasanathar Temple (Kanchipuram)',
  'Kumarakottam Murugan Shrine (Kanchipuram)',
  'Vadapalani Murugan Temple (Chennai)',
  'Kapaleeshwarar Temple (Mylapore, Chennai)',
  'Parthasarathy Temple (Triplicane, Chennai)',
  'Ashtalakshmi Temple (Besant Nagar, Chennai)',
  'Sri Ranganathaswamy Temple (Srirangam)',
  'Samayapuram Mariamman Temple (Trichy)',
  'Thiruvanaikaval Jambukeshwarar Water Shrine'
];

interface KovilSlotPickerProps {
  selectedShrines: string[];
  onChange: (shrines: string[]) => void;
}

const KovilCircuitSlotPicker: React.FC<KovilSlotPickerProps> = ({ selectedShrines, onChange }) => {
  const [inputQuery, setInputQuery] = useState('');

  const topMatchSuggestions = useMemo(() => {
    if (!inputQuery.trim()) return MASTER_KOVIL_SLOTS;
    const words = inputQuery.toLowerCase().split(/\s+/).filter(Boolean);

    const scored = MASTER_KOVIL_SLOTS.map((kovil) => {
      let score = 0;
      const kLower = kovil.toLowerCase();
      words.forEach(w => {
        if (kLower.includes(w)) score += 10;
      });
      return { kovil, score };
    });

    return scored
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map(item => item.kovil);
  }, [inputQuery]);

  const addShrine = (shrine: string) => {
    const cleaned = shrine.trim();
    if (!cleaned) return;
    if (!selectedShrines.includes(cleaned)) {
      onChange([...selectedShrines, cleaned]);
    }
    setInputQuery('');
  };

  const removeShrine = (index: number) => {
    onChange(selectedShrines.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-3 bg-[#FBF4E7] p-3 rounded-xl border border-[#C79A3B]/40 text-xs">
      <div className="flex items-center justify-between">
        <label className="font-extrabold text-[#5C1A1A] flex items-center space-x-1">
          <span>🏛️</span>
          <span>Included Circuit Slots ({selectedShrines.length} Kovils)</span>
        </label>
        <span className="text-[10px] text-[#3E7B4F] font-bold">Top Match Relevance Ranking</span>
      </div>

      {selectedShrines.length > 0 ? (
        <div className="flex flex-wrap gap-1.5 p-2 bg-white rounded-lg border border-[#C79A3B]/30 max-h-32 overflow-y-auto">
          {selectedShrines.map((shrine, idx) => (
            <span 
              key={idx} 
              className="text-[11px] bg-[#5C1A1A] text-[#FBF4E7] font-bold px-2.5 py-1 rounded-md flex items-center space-x-1.5 border border-[#C79A3B]/50 shadow-2xs"
            >
              <span className="text-[#C79A3B] text-[9px]">Slot {idx + 1}:</span>
              <span className="truncate max-w-[180px]">{shrine}</span>
              <button
                type="button"
                onClick={() => removeShrine(idx)}
                className="text-amber-300 hover:text-white font-black ml-1 text-xs"
                title="Remove slot"
              >
                ✕
              </button>
            </span>
          ))}
        </div>
      ) : (
        <div className="p-2 text-center text-[11px] text-[#6E655D] bg-white rounded-lg border border-dashed border-gray-300">
          No Kovil slots added yet. Select from top matches below or type a Kovil name.
        </div>
      )}

      <div className="space-y-1.5">
        <div className="flex gap-1.5">
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Type Kovil name (e.g. Kanchipuram, Meenakshi, Tirupati)..."
            className="flex-1 bg-white p-2 rounded-lg border border-[#C79A3B]/40 font-bold text-[#3B2A22]"
          />
          {inputQuery.trim() && (
            <button
              type="button"
              onClick={() => addShrine(inputQuery)}
              className="bg-[#3E7B4F] text-white px-3 py-1.5 rounded-lg font-bold shrink-0 text-xs"
            >
              + Add Slot
            </button>
          )}
        </div>

        {inputQuery.trim() && (
          <div className="bg-white rounded-lg border border-[#C79A3B]/40 shadow-lg max-h-36 overflow-y-auto p-1 space-y-1">
            <span className="text-[10px] text-[#A6231A] font-extrabold uppercase px-2 py-0.5 block">
              Top Matching Kovils ({topMatchSuggestions.length}):
            </span>
            {topMatchSuggestions.map((kovil, i) => (
              <button
                key={i}
                type="button"
                onClick={() => addShrine(kovil)}
                className="w-full text-left px-2.5 py-1.5 hover:bg-[#FBF4E7] rounded font-semibold text-[#3B2A22] flex justify-between items-center text-[11px]"
              >
                <span>{kovil}</span>
                <span className="text-[10px] bg-[#3E7B4F]/20 text-[#3E7B4F] font-bold px-1.5 py-0.5 rounded">
                  + Add Slot
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  trips,
  setTrips,
  bookings,
  setBookings,
  poojaSets,
  setPoojaSets
}) => {
  const [activeTab, setActiveTab] = useState<'Overview' | 'Trips' | 'Bookings' | 'Pooja' | 'Profiles' | 'BusFleet'>('Overview');
  const [editingTrip, setEditingTrip] = useState<TempleTrip | null>(null);
  const [showNewTripModal, setShowNewTripModal] = useState(false);
  const [newTripShrines, setNewTripShrines] = useState<string[]>([]);
  const [showNewPoojaModal, setShowNewPoojaModal] = useState(false);
  const [editingPooja, setEditingPooja] = useState<PoojaSet | null>(null);

  // Offline Counter / Walk-in / Phone Booking State
  const [showOfflineBookingModal, setShowOfflineBookingModal] = useState(false);
  const [printedBookingPass, setPrintedBookingPass] = useState<Booking | null>(null);

  // Customer Profiles loaded from Supabase for Admin view
  const [customerProfiles, setCustomerProfiles] = useState<UserProfile[]>([]);
  const [loadingProfiles, setLoadingProfiles] = useState(false);

  // Calculate KPIs
  const totalRevenue = bookings.reduce((sum, b) => sum + (b.paymentStatus === 'Paid' ? b.pricing?.grandTotal || 0 : 0), 0);
  const totalDevotees = bookings.reduce((sum, b) => sum + (b.passengers?.length || 0), 0);
  const activeTripsCount = trips.length;

  // Load customer profiles when Profiles tab is selected
  useEffect(() => {
    if (activeTab === 'Profiles') {
      fetchProfiles();
    }
  }, [activeTab]);

  const fetchProfiles = async () => {
    setLoadingProfiles(true);
    try {
      const { data, error } = await supabase.from('user_profiles').select('*');
      if (data && !error) {
        setCustomerProfiles(data.map(mapRowToProfile));
      }
    } catch (err) {
      console.error('Error fetching customer profiles:', err);
    } finally {
      setLoadingProfiles(false);
    }
  };

  const handleUpdateCrowdLevel = (tripId: string, level: CrowdLevel) => {
    const targetTrip = trips.find((t) => t.id === tripId);
    setTrips((prev) =>
      prev.map((t) => (t.id === tripId ? { ...t, crowdLevel: level } : t))
    );
    // Persist live update to Supabase
    if (targetTrip) {
      updateTripCrowdLevelInSupabase({ ...targetTrip, crowdLevel: level }, level);
    }
  };

  const handleSaveTrip = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingTrip) {
      setTrips((prev) => prev.map((t) => (t.id === editingTrip.id ? editingTrip : t)));
      upsertTripInSupabase(editingTrip);
      setEditingTrip(null);
    }
  };

  const handleSavePooja = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPooja) {
      setPoojaSets((prev) => prev.map((p) => (p.id === editingPooja.id ? editingPooja : p)));
      upsertPoojaInSupabase(editingPooja);
      setEditingPooja(null);
    }
  };

  const handleDeletePooja = (id: string) => {
    setPoojaSets((prev) => prev.filter((p) => p.id !== id));
    deletePoojaInSupabase(id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-[#5C1A1A] text-white p-6 rounded-2xl border-2 border-[#C79A3B] shadow-xl flex flex-col items-center justify-center gap-4 text-center">
        <div className="flex flex-col items-center">
          {/* Swaxthika Red 3D Logo */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#FBF4E7] p-2 border-2 border-[#C79A3B] shadow-lg mb-3 overflow-hidden flex items-center justify-center group hover:scale-105 transition-transform">
            <img src="/admin-logo.png" alt="Swaxthika Logo" className="w-full h-full object-contain" />
          </div>

          <div className="flex items-center justify-center space-x-2 mb-2">
            <ShieldCheck className="w-5 h-5 text-[#C79A3B]" />
            <span className="bg-[#A6231A] text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded uppercase tracking-wider border border-[#C79A3B]/40">
              Swaxthika Operations Control
            </span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#FBF4E7] flex items-center justify-center gap-3">
            <span>Admin Management Portal</span>
          </h1>
          <p className="text-xs text-[#FBF4E7]/80 mt-2 max-w-lg">
            Real-time control panel for offline walk-in bookings, live crowd alert indicators, trip packages, devotee onboarding profiles, and Pooja kits.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          <button
            onClick={() => setShowOfflineBookingModal(true)}
            className="sacred-btn bg-[#3E7B4F] hover:bg-[#2E5E3B] text-white px-4 py-2.5 rounded-xl text-xs font-bold border border-[#C79A3B]/40 flex items-center justify-center space-x-1.5 shadow-md"
          >
            <Store className="w-4 h-4 text-[#C79A3B]" />
            <span>+ Offline / Walk-In Counter Booking</span>
          </button>

          <button
            onClick={() => setShowNewTripModal(true)}
            className="sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white px-4 py-2.5 rounded-xl text-xs font-bold border border-[#C79A3B]/40 flex items-center justify-center space-x-1.5 shadow-md"
          >
            <Plus className="w-4 h-4 text-[#C79A3B]" />
            <span>Add Day Trip Package</span>
          </button>
          
          <button
            onClick={() => setShowNewPoojaModal(true)}
            className="sacred-btn bg-[#3B2A22] hover:bg-[#2A1E18] text-[#FBF4E7] px-4 py-2.5 rounded-xl text-xs font-bold border border-[#C79A3B]/40 flex items-center justify-center space-x-1.5 shadow-md"
          >
            <Package className="w-4 h-4 text-[#C79A3B]" />
            <span>Add Pooja Kit</span>
          </button>
        </div>
      </div>

      {/* Tabs Row */}
      <div className="flex border-b border-[#C79A3B]/30 space-x-2 text-xs font-bold overflow-x-auto pb-1">
        {(['Overview', 'Trips', 'Bookings', 'Pooja', 'Profiles', 'BusFleet'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 px-4 transition-all border-b-2 flex items-center space-x-1.5 shrink-0 ${
              activeTab === tab
                ? 'border-[#A6231A] text-[#A6231A] font-extrabold'
                : 'border-transparent text-[#6E655D] hover:text-[#3B2A22]'
            }`}
          >
            <span>
              {tab === 'BusFleet' ? 'Bus Fleet GPS' : tab === 'Profiles' ? 'Customer Onboarding Profiles' : tab}
            </span>
          </button>
        ))}
      </div>

      {/* Overview KPI Stats Tab */}
      {activeTab === 'Overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="bg-white p-5 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-1">
              <span className="text-[10px] text-[#6E655D] font-bold uppercase block">Total Booking Revenue</span>
              <p className="font-heading font-extrabold text-2xl text-[#A6231A]">₹{totalRevenue.toLocaleString()}</p>
              <span className="text-[11px] text-[#3E7B4F] font-bold">Online & Counter Payments</span>
            </div>

            <div className="bg-white p-5 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-1">
              <span className="text-[10px] text-[#6E655D] font-bold uppercase block">Total Devotees Transported</span>
              <p className="font-heading font-extrabold text-2xl text-[#5C1A1A]">{totalDevotees}</p>
              <span className="text-[11px] text-[#C79A3B] font-bold">VIP Passes Issued</span>
            </div>

            <div className="bg-white p-5 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-1">
              <span className="text-[10px] text-[#6E655D] font-bold uppercase block">Active Temple Routes</span>
              <p className="font-heading font-extrabold text-2xl text-[#3B2A22]">{activeTripsCount}</p>
              <span className="text-[11px] text-[#3E7B4F] font-bold">Tamil Nadu & AP Circuits</span>
            </div>

            <div className="bg-white p-5 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-1">
              <span className="text-[10px] text-[#6E655D] font-bold uppercase block">Total Bookings Recorded</span>
              <p className="font-heading font-extrabold text-2xl text-[#A6231A]">{bookings.length}</p>
              <span className="text-[11px] text-[#6E655D] font-bold">Online & Walk-In Counter</span>
            </div>

          </div>

          {/* Quick Route Status Overview Table */}
          <div className="bg-white p-5 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-3">
            <h3 className="font-heading font-bold text-base text-[#5C1A1A]">Active Trip Routes & Crowd Alert Status (Live Route Status)</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#FBF4E7] text-[#5C1A1A] font-bold uppercase border-b border-[#C79A3B]/30">
                  <tr>
                    <th className="p-3">Temple Package</th>
                    <th className="p-3">Departure</th>
                    <th className="p-3">Price / Seat</th>
                    <th className="p-3">Available Seats</th>
                    <th className="p-3">Crowd Alert Level</th>
                    <th className="p-3 text-right">Quick Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {trips.map((trip) => (
                    <tr key={trip.id} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#3B2A22]">{trip.templeName} ({trip.city})</td>
                      <td className="p-3 text-[#6E655D]">{trip.departureTime}</td>
                      <td className="p-3 font-bold text-[#A6231A]">₹{trip.pricePerSeat}</td>
                      <td className="p-3 font-semibold text-[#3E7B4F]">{trip.availableSeats} / {trip.capacity}</td>
                      <td className="p-3">
                        <select
                          value={trip.crowdLevel}
                          onChange={(e) => handleUpdateCrowdLevel(trip.id, e.target.value as CrowdLevel)}
                          className={`p-1 rounded text-xs font-bold cursor-pointer border border-[#C79A3B]/40 ${
                            trip.crowdLevel === 'Low' ? 'bg-[#3E7B4F] text-white' :
                            trip.crowdLevel === 'Medium' ? 'bg-[#D98E2B] text-white' : 'bg-[#B3382C] text-white'
                          }`}
                        >
                          <option value="Low">Low Crowd</option>
                          <option value="Medium">Medium Crowd</option>
                          <option value="High">High Peak Crowd</option>
                        </select>
                      </td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => setEditingTrip(trip)}
                          className="bg-[#5C1A1A] text-white px-2.5 py-1 rounded text-[11px] font-bold hover:bg-[#801B14]"
                        >
                          Edit Route
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Trips Management Tab */}
      {activeTab === 'Trips' && (
        <div className="bg-white p-5 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-[#C79A3B]/20 pb-3">
            <h3 className="font-heading font-bold text-base text-[#5C1A1A]">Manage Temple Day Trip Packages</h3>
            <button
              onClick={() => setShowNewTripModal(true)}
              className="bg-[#A6231A] text-white px-3 py-1.5 rounded-lg text-xs font-bold"
            >
              + Add Package
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {trips.map((trip) => (
              <div key={trip.id} className="p-4 rounded-xl border border-[#C79A3B]/30 bg-[#FBF4E7]/40 space-y-2 text-xs">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] bg-[#A6231A] text-white px-2 py-0.5 rounded font-bold uppercase">{trip.category}</span>
                    <h4 className="font-heading font-bold text-sm text-[#3B2A22] mt-1">{trip.templeName}</h4>
                    <p className="text-[#6E655D]">{trip.city}, {trip.state}</p>
                  </div>
                  <span className="font-heading font-extrabold text-base text-[#A6231A]">₹{trip.pricePerSeat}</span>
                </div>

                <div className="flex justify-between items-center text-[11px] border-t border-gray-200/60 pt-2">
                  <span className="text-[#6E655D]">Bus: {trip.vehicleType || 'Volvo AC Deluxe (Single Bus 25-Seat)'}</span>
                  <span className="font-bold text-[#3E7B4F]">{trip.availableSeats ?? 25} / {trip.capacity || 25} Seats Available</span>
                </div>

                {/* Circuit Shrines Badge & Shrines List for Admin */}
                <div className="bg-white p-2 rounded-lg border border-[#C79A3B]/30 space-y-1 my-1">
                  <span className="text-[10px] text-[#A6231A] font-extrabold uppercase tracking-wider flex items-center space-x-1">
                    <span>🏛️</span>
                    <span>Circuit Shrines ({trip.templesCovered?.length || 0}):</span>
                  </span>
                  <p className="text-[11px] text-[#3B2A22] font-semibold">
                    {trip.templesCovered && trip.templesCovered.length > 0
                      ? trip.templesCovered.join(' • ')
                      : 'Single Shrine Tour'}
                  </p>
                </div>

                <div className="pt-2 flex justify-between items-center">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    trip.crowdLevel === 'High' ? 'bg-red-100 text-red-700 border border-red-300' : 'bg-green-100 text-green-700'
                  }`}>
                    Alert: {trip.crowdLevel}
                  </span>
                  <button
                    onClick={() => setEditingTrip(trip)}
                    className="bg-[#5C1A1A] hover:bg-[#A6231A] text-white px-3 py-1 rounded text-xs font-bold flex items-center space-x-1"
                  >
                    <Edit className="w-3 h-3 text-[#C79A3B]" />
                    <span>Edit Circuit & Route</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bookings Management Tab */}
      {activeTab === 'Bookings' && (
        <div className="bg-white p-5 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-[#C79A3B]/20 pb-3">
            <div>
              <h3 className="font-heading font-bold text-base text-[#5C1A1A]">Devotee Bookings (Online & Offline Counter)</h3>
              <p className="text-xs text-[#6E655D]">Manage verified online & offline walk-in bookings with instant ticket printing.</p>
            </div>
            
            <button
              onClick={() => setShowOfflineBookingModal(true)}
              className="bg-[#3E7B4F] hover:bg-[#2E5E3B] text-white px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1.5 shadow-sm"
            >
              <Store className="w-4 h-4 text-[#C79A3B]" />
              <span>+ Add Offline Counter Booking</span>
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#FBF4E7] text-[#5C1A1A] font-bold uppercase border-b border-[#C79A3B]/30">
                <tr>
                  <th className="p-3">Booking ID</th>
                  <th className="p-3">Devotee Name & Phone</th>
                  <th className="p-3">Temple & Date</th>
                  <th className="p-3">Seats / Channel</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-gray-50">
                    <td className="p-3 font-mono font-bold text-[#A6231A]">
                      {b.id}
                      {b.id.includes('COUNTER') || b.id.includes('OFFLINE') ? (
                        <span className="block text-[9px] bg-[#C79A3B]/20 text-[#5C1A1A] font-bold px-1.5 py-0.2 rounded w-fit mt-0.5">
                          Walk-In Counter
                        </span>
                      ) : (
                        <span className="block text-[9px] bg-blue-100 text-blue-800 font-bold px-1.5 py-0.2 rounded w-fit mt-0.5">
                          Online Web
                        </span>
                      )}
                    </td>
                    <td className="p-3">
                      <p className="font-bold text-[#3B2A22]">{b.passengers[0]?.name || 'Devotee'}</p>
                      <p className="text-[10px] text-[#6E655D]">{b.passengers[0]?.phone}</p>
                    </td>
                    <td className="p-3">
                      <p className="font-semibold text-[#3B2A22]">{b.templeName}</p>
                      <p className="text-[10px] text-[#6E655D]">{b.travelDate}</p>
                    </td>
                    <td className="p-3 font-mono text-[11px] text-[#5C1A1A]">
                      {b.tripId === 'standalone-pooja' ? (
                        <span className="bg-[#A6231A] text-white px-2 py-0.5 rounded-full text-[10px] font-bold">Pooja Order</span>
                      ) : b.tripId?.startsWith('darshan-') ? (
                        <span className="bg-[#D98E2B] text-white px-2 py-0.5 rounded-full text-[10px] font-bold">Darshan Only</span>
                      ) : (
                        b.seatNumbers?.join(', ') || 'Standard'
                      )}
                    </td>
                    <td className="p-3 font-bold text-[#A6231A]">₹{b.pricing?.grandTotal || 0}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        b.status === 'Upcoming' ? 'bg-[#3E7B4F] text-white' : 'bg-gray-200 text-[#3B2A22]'
                      }`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => setPrintedBookingPass(b)}
                        className="bg-[#5C1A1A] text-white px-2.5 py-1 rounded text-[10px] font-bold hover:bg-[#801B14] flex items-center space-x-1 ml-auto"
                      >
                        <Printer className="w-3 h-3 text-[#C79A3B]" />
                        <span>Print Pass</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pooja Sets Management Tab */}
      {activeTab === 'Pooja' && (
        <div className="bg-white p-5 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-[#C79A3B]/20 pb-3">
            <div>
              <h3 className="font-heading font-bold text-base text-[#5C1A1A] flex items-center space-x-2">
                <Package className="w-5 h-5 text-[#A6231A]" />
                <span>Pooja Sets & Prasadam Management</span>
              </h3>
              <p className="text-xs text-[#6E655D]">Manage Archana kits, Abhishekam items, and Prasadam packages synced with Supabase database.</p>
            </div>
            <button
              onClick={() => setShowNewPoojaModal(true)}
              className="bg-[#A6231A] text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1"
            >
              <Plus className="w-4 h-4" />
              <span>Add Pooja Kit</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {poojaSets.map((pooja) => (
              <div key={pooja.id} className="p-4 rounded-xl border border-[#C79A3B]/30 bg-[#FBF4E7]/40 space-y-3 text-xs flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] bg-[#5C1A1A] text-white px-2 py-0.5 rounded font-bold uppercase">{pooja.category}</span>
                    <span className="font-heading font-extrabold text-base text-[#A6231A]">₹{pooja.price}</span>
                  </div>
                  <h4 className="font-heading font-bold text-sm text-[#3B2A22]">{pooja.title}</h4>
                  <p className="text-[#6E655D] line-clamp-2">{pooja.description}</p>
                  
                  <div className="border-t border-gray-200 pt-2 space-y-1">
                    <p className="font-bold text-[#5C1A1A] text-[11px]">Included Items:</p>
                    <ul className="list-disc list-inside text-[11px] text-[#6E655D]">
                      {pooja.includedItems?.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#C79A3B]/20 flex justify-end space-x-2">
                  <button
                    onClick={() => setEditingPooja(pooja)}
                    className="bg-[#5C1A1A] text-white px-3 py-1 rounded text-xs font-bold"
                  >
                    Edit Kit
                  </button>
                  <button
                    onClick={() => handleDeletePooja(pooja.id)}
                    className="bg-red-700 text-white px-2.5 py-1 rounded text-xs font-bold hover:bg-red-800"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Customer Onboarding Profiles Tab (ROLE-BASED ADMIN VIEW) */}
      {activeTab === 'Profiles' && (
        <div className="bg-white p-5 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-[#C79A3B]/20 pb-3">
            <div>
              <h3 className="font-heading font-bold text-base text-[#5C1A1A] flex items-center space-x-2">
                <UserCheck className="w-5 h-5 text-[#A6231A]" />
                <span>Registered Customer Onboarding Profiles</span>
              </h3>
              <p className="text-xs text-[#6E655D]">Role-Based Access: Admin master view of all onboarded devotees & saved passengers.</p>
            </div>
            <button
              onClick={fetchProfiles}
              className="bg-[#5C1A1A] text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh Profiles</span>
            </button>
          </div>

          {loadingProfiles ? (
            <p className="text-center py-6 text-xs text-[#6E655D]">Loading registered customer profiles from Supabase...</p>
          ) : customerProfiles.length === 0 ? (
            <div className="text-center py-8 bg-[#FBF4E7]/50 rounded-xl space-y-2">
              <Users className="w-8 h-8 text-[#C79A3B] mx-auto" />
              <p className="font-bold text-sm text-[#5C1A1A]">No customer profiles registered yet in database.</p>
              <p className="text-xs text-[#6E655D]">Profiles onboarded by customers will appear here for Admin review.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#FBF4E7] text-[#5C1A1A] font-bold uppercase border-b border-[#C79A3B]/30">
                  <tr>
                    <th className="p-3">Devotee Name</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Mobile Phone</th>
                    <th className="p-3">Role</th>
                    <th className="p-3">Saved Passengers</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {customerProfiles.map((prof, idx) => (
                    <tr key={prof.id || idx} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#3B2A22]">{prof.name}</td>
                      <td className="p-3 text-[#6E655D]">{prof.email}</td>
                      <td className="p-3 font-mono text-[#5C1A1A]">{prof.phone || 'N/A'}</td>
                      <td className="p-3">
                        <span className="bg-[#3E7B4F] text-white text-[10px] font-extrabold px-2 py-0.5 rounded uppercase">
                          {prof.role || 'customer'}
                        </span>
                      </td>
                      <td className="p-3 font-bold text-[#A6231A]">
                        {prof.savedPassengers?.length || 0} Devotees Saved
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Bus Fleet GPS Simulation Tab */}
      {activeTab === 'BusFleet' && (
        <div className="bg-white p-5 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-4">
          <h3 className="font-heading font-bold text-base text-[#5C1A1A] flex items-center space-x-2">
            <Bus className="w-5 h-5 text-[#A6231A]" />
            <span>Active Bus Fleet Real-Time Tracking</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bookings.filter((b) => b.status === 'Upcoming').map((b) => (
              <div key={b.id} className="bg-[#5C1A1A] text-white p-4 rounded-xl space-y-3">
                <div className="flex justify-between items-start border-b border-white/10 pb-2">
                  <div>
                    <span className="text-[10px] text-[#C79A3B] font-bold uppercase">{b.busNumber || 'TN 01 AK 7788'}</span>
                    <h4 className="font-heading font-bold text-sm text-[#FBF4E7]">{b.templeName}</h4>
                  </div>
                  <span className="bg-[#3E7B4F] text-white text-[10px] font-bold px-2 py-0.5 rounded">GPS Active</span>
                </div>

                <div className="text-xs space-y-1">
                  <p className="text-[#FBF4E7]/90"><strong>Current GPS:</strong> {b.busLocation?.currentLocation || 'En Route'}</p>
                  <p className="text-[#C79A3B]"><strong>Next Boarding Stop:</strong> {b.pickupPoint}</p>
                  <p className="text-[#FBF4E7]/80">Captain: {b.driverName || 'Murugan'} ({b.driverPhone || '+91 94440 12345'})</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* OFFLINE COUNTER / WALK-IN BOOKING MODAL */}
      {showOfflineBookingModal && (
        <OfflineBookingFormModal
          trips={trips}
          onClose={() => setShowOfflineBookingModal(false)}
          onSuccess={(newBooking, updatedTrip) => {
            // Update trips state
            setTrips((prev) => prev.map((t) => (t.id === updatedTrip.id ? updatedTrip : t)));
            // Update bookings state
            setBookings((prev) => [newBooking, ...prev]);
            // Close modal & open print pass modal
            setShowOfflineBookingModal(false);
            setPrintedBookingPass(newBooking);
          }}
        />
      )}

      {/* PRINTABLE PASS MODAL */}
      {printedBookingPass && (
        <PrintableTicketModal
          booking={printedBookingPass}
          onClose={() => setPrintedBookingPass(null)}
        />
      )}

      {/* Edit Trip Modal */}
      {editingTrip && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleSaveTrip} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 border-2 border-[#C79A3B]">
            <h3 className="font-heading font-bold text-lg text-[#5C1A1A]">Edit Package Details</h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#3B2A22]">Temple Package Name</label>
                <input
                  type="text"
                  value={editingTrip.templeName}
                  onChange={(e) => setEditingTrip({ ...editingTrip, templeName: e.target.value })}
                  className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-[#3B2A22]">Price Per Seat (₹)</label>
                  <input
                    type="number"
                    value={editingTrip.pricePerSeat}
                    onChange={(e) => setEditingTrip({ ...editingTrip, pricePerSeat: Number(e.target.value) })}
                    className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#3B2A22]">Available Seats</label>
                  <input
                    type="number"
                    value={editingTrip.availableSeats}
                    onChange={(e) => setEditingTrip({ ...editingTrip, availableSeats: Number(e.target.value) })}
                    className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold"
                  />
                </div>
              </div>

              {/* Interactive Kovil Circuit Slot Picker */}
              <KovilCircuitSlotPicker 
                selectedShrines={editingTrip.templesCovered || []}
                onChange={(newShrines) => setEditingTrip({
                  ...editingTrip,
                  templesCovered: newShrines
                })}
              />

              <div>
                <label className="block font-bold text-[#3B2A22]">Crowd Level Alert (Live Route Status)</label>
                <select
                  value={editingTrip.crowdLevel}
                  onChange={(e) => setEditingTrip({ ...editingTrip, crowdLevel: e.target.value as CrowdLevel })}
                  className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold"
                >
                  <option value="Low">Low Crowd</option>
                  <option value="Medium">Medium Crowd</option>
                  <option value="High">High Peak Crowd</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingTrip(null)}
                className="flex-1 bg-gray-100 text-[#3B2A22] py-2 rounded text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-[#A6231A] text-white py-2 rounded text-xs font-bold"
              >
                Save Package Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit Pooja Set Modal */}
      {editingPooja && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleSavePooja} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 border-2 border-[#C79A3B]">
            <h3 className="font-heading font-bold text-lg text-[#5C1A1A]">Edit Pooja Kit Details</h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#3B2A22]">Title</label>
                <input
                  type="text"
                  value={editingPooja.title}
                  onChange={(e) => setEditingPooja({ ...editingPooja, title: e.target.value })}
                  className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-[#3B2A22]">Price (₹)</label>
                <input
                  type="number"
                  value={editingPooja.price}
                  onChange={(e) => setEditingPooja({ ...editingPooja, price: Number(e.target.value) })}
                  className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-[#3B2A22]">Description</label>
                <textarea
                  value={editingPooja.description}
                  onChange={(e) => setEditingPooja({ ...editingPooja, description: e.target.value })}
                  className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold h-16"
                />
              </div>

              <div>
                <label className="block font-bold text-[#3B2A22]">Included Offering Items (Comma Separated)</label>
                <input
                  type="text"
                  value={editingPooja.includedItems ? editingPooja.includedItems.join(', ') : ''}
                  onChange={(e) => setEditingPooja({
                    ...editingPooja,
                    includedItems: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                  })}
                  placeholder="e.g. Fresh Bananas, Betel Leaves, Ghee Diya Lamp"
                  className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingPooja(null)}
                className="flex-1 bg-gray-100 text-[#3B2A22] py-2 rounded text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-[#A6231A] text-white py-2 rounded text-xs font-bold"
              >
                Save Kit Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add New Trip Modal */}
      {showNewTripModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const rawCovered = (formData.get('templesCovered') as string) || '';
            const typedShrines = rawCovered.split(',').map(s => s.trim()).filter(Boolean);
            const templesCovered = newTripShrines.length > 0 ? newTripShrines : typedShrines;

            const newTrip: TempleTrip = {
              id: 'trip-' + Date.now(),
              templeName: formData.get('templeName') as string,
              templesCovered: templesCovered.length > 0 ? templesCovered : [formData.get('templeName') as string],
              city: formData.get('city') as string,
              state: 'Tamil Nadu',
              category: 'Popular Day Trip',
              image: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&q=80&w=1200',
              pricePerSeat: Number(formData.get('price')),
              departureTime: '05:00 AM',
              returnTime: '09:00 PM',
              pickupPoints: ['Central Station'],
              dropPoints: ['Central Station'],
              vehicleType: 'Volvo AC Deluxe (Single Bus 25-Seat)',
              capacity: Number(formData.get('capacity')) || 25,
              availableSeats: Number(formData.get('capacity')) || 25,
              crowdLevel: 'Low',
              description: `Circuit Package covering: ${templesCovered.join(', ')}.`,
              darshanClosingTime: '08:00 PM',
              features: ['AC Deluxe Transport', 'Guided Tour', 'VIP Darshan'],
              rating: 5.0,
              reviewCount: 0
            };
            setTrips(prev => [...prev, newTrip]);
            upsertTripInSupabase(newTrip);
            setNewTripShrines([]);
            setShowNewTripModal(false);
          }} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 border-2 border-[#C79A3B]">
            <h3 className="font-heading font-bold text-lg text-[#5C1A1A]">Add New Day Trip Circuit Package</h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#3B2A22]">Temple Package Name</label>
                <input
                  name="templeName"
                  type="text"
                  required
                  placeholder="e.g. Kanchipuram Divya Desam Tour"
                  className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold"
                />
              </div>

              {/* Kovil Circuit Slot Picker */}
              <KovilCircuitSlotPicker 
                selectedShrines={newTripShrines}
                onChange={setNewTripShrines}
              />

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-[#3B2A22]">Price Per Seat (₹)</label>
                  <input
                    name="price"
                    type="number"
                    required
                    placeholder="e.g. 1500"
                    className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#3B2A22]">Total Capacity (Single Bus 25 Max)</label>
                  <input
                    name="capacity"
                    type="number"
                    required
                    defaultValue={25}
                    placeholder="25"
                    className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#3B2A22]">Destination City</label>
                <input
                  name="city"
                  type="text"
                  required
                  placeholder="e.g. Kanchipuram"
                  className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowNewTripModal(false)}
                className="flex-1 bg-gray-100 text-[#3B2A22] py-2 rounded text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-[#A6231A] text-white py-2 rounded text-xs font-bold"
              >
                Create & Save Package
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add New Pooja Modal */}
      {showNewPoojaModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const newPooja: PoojaSet = {
              id: 'pooja-' + Date.now(),
              title: formData.get('title') as string,
              price: Number(formData.get('price')),
              category: formData.get('category') as any || 'Archana',
              description: formData.get('description') as string,
              image: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&q=80&w=1200',
              includedItems: (formData.get('included') as string).split(',').map(s => s.trim())
            };
            setPoojaSets(prev => [...prev, newPooja]);
            upsertPoojaInSupabase(newPooja);
            setShowNewPoojaModal(false);
          }} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 border-2 border-[#C79A3B]">
            <h3 className="font-heading font-bold text-lg text-[#5C1A1A]">Add New Pooja Set</h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#3B2A22]">Title</label>
                <input
                  name="title"
                  type="text"
                  required
                  placeholder="e.g. Special Deepam Kit"
                  className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-[#3B2A22]">Price (₹)</label>
                  <input
                    name="price"
                    type="number"
                    required
                    placeholder="351"
                    className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#3B2A22]">Category</label>
                  <select name="category" className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold">
                    <option value="Archana">Archana</option>
                    <option value="Abhishekam">Abhishekam</option>
                    <option value="Homam">Homam</option>
                    <option value="Prasadam">Prasadam</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#3B2A22]">Description</label>
                <textarea
                  name="description"
                  required
                  placeholder="Description of the pooja kit..."
                  className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold h-16"
                />
              </div>

              <div>
                <label className="block font-bold text-[#3B2A22]">Included Items (Comma Separated)</label>
                <input
                  name="included"
                  type="text"
                  placeholder="Flowers, Ghee lamps, Kumkum"
                  className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowNewPoojaModal(false)}
                className="flex-1 bg-gray-100 text-[#3B2A22] py-2 rounded text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-[#A6231A] text-white py-2 rounded text-xs font-bold"
              >
                Save Pooja Kit
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};

// --- SUB-COMPONENT 1: OFFLINE WALK-IN COUNTER BOOKING FORM MODAL ---
interface OfflineModalProps {
  trips: TempleTrip[];
  onClose: () => void;
  onSuccess: (newBooking: Booking, updatedTrip: TempleTrip) => void;
}

const OfflineBookingFormModal: React.FC<OfflineModalProps> = ({ trips, onClose, onSuccess }) => {
  const [selectedTripId, setSelectedTripId] = useState<string>(trips[0]?.id || '');
  const [seatCount, setSeatCount] = useState<number>(1);
  const [travelDate, setTravelDate] = useState<string>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [pickupPoint, setPickupPoint] = useState<string>('');
  const [paymentChannel, setPaymentChannel] = useState<'Cash' | 'UPI' | 'POS Card' | 'Bank Transfer'>('Cash');
  const [passengers, setPassengers] = useState<Passenger[]>([
    { name: '', age: '' as any, gender: '' as any, phone: '', emergencyContact: '', aadharNumber: '' }
  ]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const selectedTrip = trips.find((t) => t.id === selectedTripId) || trips[0];

  useEffect(() => {
    if (selectedTrip) {
      setPickupPoint(selectedTrip.pickupPoints?.[0] || 'Main Counter Station');
    }
  }, [selectedTripId]);

  const handleSeatCountChange = (count: number) => {
    if (count < 1) return;
    if (selectedTrip && count > selectedTrip.availableSeats) {
      setErrorMsg(`Only ${selectedTrip.availableSeats} available seat(s) remaining for this trip!`);
      return;
    }
    setErrorMsg('');
    setSeatCount(count);

    if (count > passengers.length) {
      const added: Passenger[] = Array.from({ length: count - passengers.length }, (_, idx) => ({
        name: `Devotee ${passengers.length + idx + 1}`,
        age: '' as any,
        gender: '' as any,
        phone: passengers[0]?.phone || '',
        emergencyContact: '',
        aadharNumber: ''
      }));
      setPassengers([...passengers, ...added]);
    } else if (count < passengers.length) {
      setPassengers(passengers.slice(0, count));
    }
  };

  const handlePassengerChange = (index: number, field: keyof Passenger, value: any) => {
    const updated = [...passengers];
    updated[index] = { ...updated[index], [field]: value };
    setPassengers(updated);
  };

  const handleSubmitOfflineBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTrip) {
      setErrorMsg('Please select a temple trip package.');
      return;
    }
    const lead = passengers[0];
    if (!lead || !lead.name.trim()) {
      setErrorMsg('Please enter primary devotee name.');
      return;
    }
    if (!lead.phone.trim() || lead.phone.trim().length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number for devotee.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const pricePerSeat = selectedTrip.pricePerSeat;
      const seatTotal = pricePerSeat * seatCount;
      const poojaTotal = 0;
      const serviceFee = 0;
      const gst = Math.round(seatTotal * 0.05);
      const grandTotal = seatTotal + gst;

      // Allocate seat numbers
      const seatNumbers = Array.from({ length: seatCount }, (_, i) => `Seat ${(i + 1).toString().padStart(2, '0')}${i % 2 === 0 ? 'A' : 'B'}`);

      const bookingId = `SWX-COUNTER-${Math.floor(1000 + Math.random() * 9000)}`;
      const qrCode = `SWX-VIP-${Math.floor(100000 + Math.random() * 900000)}`;

      const sanitizedPassengers = passengers.map((p, idx) => ({
        name: p.name.trim() || `Devotee ${idx + 1}`,
        age: p.age ? Number(p.age) : ('' as any),
        gender: (p.gender as any) || '',
        phone: p.phone.trim() || lead.phone.trim(),
        emergencyContact: p.emergencyContact || '',
        aadharNumber: p.aadharNumber || ''
      }));

      const newBooking: Booking = {
        id: bookingId,
        tripId: selectedTrip.id,
        templeName: selectedTrip.templeName,
        city: selectedTrip.city,
        travelDate: travelDate,
        pickupPoint: pickupPoint,
        seatNumbers: seatNumbers,
        passengers: sanitizedPassengers,
        selectedPoojaSets: [],
        status: 'Upcoming',
        paymentStatus: 'Paid',
        paymentMethod: `Offline (${paymentChannel})`,
        bookingDate: new Date().toISOString().split('T')[0],
        pricing: {
          seatTotal,
          poojaTotal,
          serviceFee,
          gst,
          grandTotal
        },
        qrCode: qrCode,
        driverName: 'Captain Murugan',
        driverPhone: '+91 94440 12345',
        busNumber: 'TN 01 AK 7788',
        busLocation: {
          currentLocation: 'Swaxthika Counter Office Boarding Hub',
          nextStop: pickupPoint,
          etaMinutes: 15,
          speedKm: 45,
          lastUpdated: 'Just now'
        }
      };

      // 1. Update trip available seats in database
      const updatedAvailable = Math.max(0, selectedTrip.availableSeats - seatCount);
      const updatedTrip: TempleTrip = { ...selectedTrip, availableSeats: updatedAvailable };

      await upsertTripInSupabase(updatedTrip);

      // 2. Persist offline booking into Supabase bookings table
      const rowToInsert = {
        id: newBooking.id,
        trip_id: newBooking.tripId,
        temple_name: newBooking.templeName,
        city: newBooking.city,
        travel_date: newBooking.travelDate,
        pickup_point: newBooking.pickupPoint,
        seat_numbers: newBooking.seatNumbers,
        passengers: newBooking.passengers,
        status: newBooking.status,
        payment_status: newBooking.paymentStatus,
        pricing: newBooking.pricing,
        qr_code: newBooking.qrCode
      };

      const { error: bookingErr } = await supabase.from('bookings').upsert(rowToInsert);
      if (bookingErr) {
        console.warn('Supabase booking upsert notice:', bookingErr.message);
      }

      onSuccess(newBooking, updatedTrip);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to create counter booking.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-[#FBF4E7] text-[#3B2A22] w-full max-w-2xl rounded-3xl border-2 border-[#C79A3B] shadow-2xl overflow-hidden relative my-auto animate-fadeIn">
        
        {/* Header */}
        <div className="bg-[#5C1A1A] text-white p-5 flex items-center justify-between border-b border-[#C79A3B]/40">
          <div className="flex items-center space-x-2">
            <Store className="w-6 h-6 text-[#C79A3B]" />
            <div>
              <h3 className="font-heading font-extrabold text-lg text-[#FBF4E7]">Offline / Walk-In Counter Booking</h3>
              <p className="text-xs text-[#C79A3B] font-bold">Direct office counter or phone booking ticket generation</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#FBF4E7]/70 hover:text-white bg-black/30 p-2 rounded-full border border-[#C79A3B]/30"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmitOfflineBooking} className="p-6 space-y-5 text-xs max-h-[80vh] overflow-y-auto">
          
          {errorMsg && (
            <div className="bg-red-100 border border-red-400 text-red-700 p-3 rounded-xl font-bold">
              {errorMsg}
            </div>
          )}

          {/* Select Trip Package */}
          <div className="space-y-1">
            <label className="block font-bold text-[#5C1A1A] uppercase tracking-wider text-[10px]">
              Select Temple Trip Package <span className="text-[#A6231A]">*</span>
            </label>
            <select
              value={selectedTripId}
              onChange={(e) => setSelectedTripId(e.target.value)}
              className="w-full bg-white p-3 rounded-xl border border-[#C79A3B]/40 font-bold text-sm text-[#3B2A22]"
            >
              {trips.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.templeName} ({t.city}) — ₹{t.pricePerSeat} / seat [{t.availableSeats} balance seats]
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Travel Date */}
            <div>
              <label className="block font-bold text-[#5C1A1A] uppercase tracking-wider text-[10px]">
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

            {/* Seat Count Stepper */}
            <div>
              <label className="block font-bold text-[#5C1A1A] uppercase tracking-wider text-[10px]">
                Number of Seats
              </label>
              <div className="flex items-center space-x-2 bg-white p-1.5 rounded-xl border border-[#C79A3B]/40">
                <button
                  type="button"
                  onClick={() => handleSeatCountChange(seatCount - 1)}
                  disabled={seatCount <= 1}
                  className="w-8 h-8 rounded bg-[#FBF4E7] font-bold text-[#5C1A1A] border border-[#C79A3B]/40"
                >
                  -
                </button>
                <span className="font-extrabold text-sm text-[#A6231A] px-2 flex-1 text-center">{seatCount}</span>
                <button
                  type="button"
                  onClick={() => handleSeatCountChange(seatCount + 1)}
                  className="w-8 h-8 rounded bg-[#A6231A] text-white font-bold border border-[#C79A3B]/40"
                >
                  +
                </button>
              </div>
            </div>

            {/* Pickup Point */}
            <div>
              <label className="block font-bold text-[#5C1A1A] uppercase tracking-wider text-[10px]">
                Boarding / Pickup Point
              </label>
              <select
                value={pickupPoint}
                onChange={(e) => setPickupPoint(e.target.value)}
                className="w-full bg-white p-2.5 rounded-xl border border-[#C79A3B]/40 font-bold text-xs"
              >
                {selectedTrip?.pickupPoints?.map((p, idx) => (
                  <option key={idx} value={p}>{p}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Devotees Passenger List */}
          <div className="space-y-3 pt-2 border-t border-[#C79A3B]/20">
            <h4 className="font-heading font-bold text-sm text-[#5C1A1A] flex items-center space-x-1.5">
              <Users className="w-4 h-4 text-[#A6231A]" />
              <span>Devotee Passenger Details ({seatCount})</span>
            </h4>

            {passengers.map((p, idx) => (
              <div key={idx} className="bg-white p-3 rounded-xl border border-[#C79A3B]/30 space-y-2 text-xs">
                <div className="font-bold text-[#5C1A1A] text-[11px] flex justify-between">
                  <span>Devotee #{idx + 1} (Seat {(idx + 1).toString().padStart(2, '0')})</span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <input
                    type="text"
                    required={idx === 0}
                    placeholder="Full Name as per ID"
                    value={p.name}
                    onChange={(e) => handlePassengerChange(idx, 'name', e.target.value)}
                    className="sm:col-span-2 bg-[#FBF4E7]/60 p-2 rounded-lg border border-[#C79A3B]/30 font-bold"
                  />
                  <input
                    type="number"
                    min={1}
                    placeholder="Age"
                    value={p.age || ''}
                    onChange={(e) => handlePassengerChange(idx, 'age', e.target.value)}
                    className="bg-[#FBF4E7]/60 p-2 rounded-lg border border-[#C79A3B]/30 font-bold"
                  />
                  <select
                    value={p.gender || ''}
                    onChange={(e) => handlePassengerChange(idx, 'gender', e.target.value)}
                    className="bg-[#FBF4E7]/60 p-2 rounded-lg border border-[#C79A3B]/30 font-bold"
                  >
                    <option value="" disabled>Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <input
                    type="tel"
                    required={idx === 0}
                    placeholder="Mobile Phone (10-digit)"
                    value={p.phone}
                    onChange={(e) => handlePassengerChange(idx, 'phone', e.target.value)}
                    className="bg-[#FBF4E7]/60 p-2 rounded-lg border border-[#C79A3B]/30 font-bold"
                  />
                  <input
                    type="text"
                    placeholder="Aadhar Number (Optional)"
                    value={p.aadharNumber || ''}
                    onChange={(e) => handlePassengerChange(idx, 'aadharNumber', e.target.value)}
                    className="bg-[#FBF4E7]/60 p-2 rounded-lg border border-[#C79A3B]/30 font-bold"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Payment Method Section */}
          <div className="space-y-2 pt-2 border-t border-[#C79A3B]/20">
            <label className="block font-bold text-[#5C1A1A] uppercase tracking-wider text-[10px]">
              Offline Payment Method Collected at Counter
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(['Cash', 'UPI', 'POS Card', 'Bank Transfer'] as const).map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentChannel(method)}
                  className={`p-2.5 rounded-xl text-xs font-bold border transition-all flex items-center justify-center space-x-1 ${
                    paymentChannel === method
                      ? 'bg-[#5C1A1A] text-white border-[#C79A3B]'
                      : 'bg-white text-[#3B2A22] border-[#C79A3B]/30 hover:bg-[#FBF4E7]'
                  }`}
                >
                  <CreditCard className="w-3.5 h-3.5 text-[#C79A3B]" />
                  <span>{method}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Price Calculation Summary */}
          <div className="bg-[#5C1A1A] text-white p-4 rounded-xl flex items-center justify-between">
            <div>
              <span className="text-[10px] text-[#C79A3B] font-bold uppercase block">Counter Total Collection</span>
              <p className="font-heading font-extrabold text-xl text-white">
                ₹{((selectedTrip?.pricePerSeat || 0) * seatCount * 1.05).toLocaleString()}
                <span className="text-[10px] text-[#FBF4E7]/70 font-normal ml-1.5">(Incl. 5% GST)</span>
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white px-5 py-3 rounded-xl font-extrabold text-xs border border-[#C79A3B] shadow-xl flex items-center space-x-1.5"
            >
              <Printer className="w-4 h-4 text-[#C79A3B]" />
              <span>{loading ? 'Creating...' : 'Save & Print Counter Ticket'}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

// --- SUB-COMPONENT 2: PRINTABLE TICKET PASS MODAL FOR WALK-IN DEVOTEES ---
interface PrintModalProps {
  booking: Booking;
  onClose: () => void;
}

const PrintableTicketModal: React.FC<PrintModalProps> = ({ booking, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white text-[#3B2A22] max-w-lg w-full rounded-2xl border-2 border-[#C79A3B] shadow-2xl overflow-hidden relative my-auto p-6 space-y-4">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-[#C79A3B]/30 pb-3">
          <div className="flex items-center space-x-2">
            <Printer className="w-5 h-5 text-[#A6231A]" />
            <h3 className="font-heading font-bold text-base text-[#5C1A1A]">Official Devotee Trip Pass</h3>
          </div>
          <button onClick={onClose} className="text-[#3B2A22]/70 hover:text-[#5C1A1A] p-1 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Ticket Container */}
        <div id="printable-pass-area" className="border-2 border-[#C79A3B] rounded-xl p-4 bg-[#FBF4E7]/40 space-y-3 text-xs">
          
          {/* Header Pass */}
          <div className="bg-[#5C1A1A] text-white p-3 rounded-lg flex items-center justify-between">
            <div>
              <span className="text-[10px] text-[#C79A3B] font-bold uppercase tracking-wider block">SWAXTHIKA SACRED TRAVEL</span>
              <h4 className="font-heading font-extrabold text-base text-[#FBF4E7]">{booking.templeName}</h4>
            </div>
            <span className="bg-[#A6231A] text-white font-mono text-xs font-extrabold px-2.5 py-1 rounded border border-[#C79A3B]/40">
              {booking.id}
            </span>
          </div>

          {/* Ticket Grid Info */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-[10px] text-[#6E655D] font-bold block uppercase">Travel Date</span>
              <p className="font-bold text-[#3B2A22]">{booking.travelDate}</p>
            </div>
            <div>
              <span className="text-[10px] text-[#6E655D] font-bold block uppercase">Boarding Point</span>
              <p className="font-bold text-[#3B2A22]">{booking.pickupPoint}</p>
            </div>
            <div>
              <span className="text-[10px] text-[#6E655D] font-bold block uppercase">Allocated Seats</span>
              <p className="font-bold text-[#A6231A]">{booking.seatNumbers?.join(', ')}</p>
            </div>
            <div>
              <span className="text-[10px] text-[#6E655D] font-bold block uppercase">Total Paid</span>
              <p className="font-bold text-[#3E7B4F]">₹{booking.pricing?.grandTotal}</p>
            </div>
          </div>

          {/* Passengers List */}
          <div className="border-t border-gray-200 pt-2 space-y-1">
            <span className="font-bold text-[#5C1A1A] text-[11px] block">Devotee Passengers:</span>
            <div className="space-y-1">
              {booking.passengers.map((p, idx) => (
                <div key={idx} className="flex justify-between items-center bg-white p-1.5 rounded border border-[#C79A3B]/20 text-[11px]">
                  <span className="font-bold text-[#3B2A22]">{idx + 1}. {p.name} ({p.age}y, {p.gender})</span>
                  <span className="text-[#6E655D] font-mono">{p.phone}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Simulated QR Pass */}
          <div className="bg-[#5C1A1A] text-white p-3 rounded-lg flex items-center justify-between">
            <div>
              <span className="text-[10px] text-[#C79A3B] font-bold uppercase block">VIP Entry QR Pass</span>
              <p className="font-mono text-xs font-bold">{booking.qrCode}</p>
            </div>
            <div className="w-12 h-12 bg-white p-1 rounded">
              <svg viewBox="0 0 100 100" className="w-full h-full text-[#3B2A22]" fill="currentColor">
                <path d="M10,10 h30 v30 h-30 z M15,15 h20 v20 h-20 z M22,22 h6 v6 h-6 z" />
                <path d="M60,10 h30 v30 h-30 z M65,15 h20 v20 h-20 z M72,22 h6 v6 h-6 z" />
                <path d="M10,60 h30 v30 h-30 z M15,65 h20 v20 h-20 z M22,72 h6 v6 h-6 z" />
              </svg>
            </div>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-100 text-[#3B2A22] py-2.5 rounded-xl font-bold text-xs"
          >
            Close
          </button>
          <button
            onClick={() => window.print()}
            className="flex-1 sacred-btn bg-[#A6231A] text-white py-2.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 shadow-md"
          >
            <Printer className="w-4 h-4 text-[#C79A3B]" />
            <span>Print Ticket Pass</span>
          </button>
        </div>

      </div>
    </div>
  );
};
