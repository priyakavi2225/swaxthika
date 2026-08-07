import React, { useState } from 'react';
import { TempleTrip, Booking, PoojaSet, CrowdLevel } from '../types';
import { ShieldCheck, Plus, Edit, Trash2, Bus, Users, DollarSign, Calendar, AlertCircle, Search, Save, CheckCircle2, Navigation, RefreshCw, Star } from 'lucide-react';

interface AdminDashboardProps {
  trips: TempleTrip[];
  setTrips: React.Dispatch<React.SetStateAction<TempleTrip[]>>;
  bookings: Booking[];
  setBookings: React.Dispatch<React.SetStateAction<Booking[]>>;
  poojaSets: PoojaSet[];
  setPoojaSets: React.Dispatch<React.SetStateAction<PoojaSet[]>>;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  trips,
  setTrips,
  bookings,
  setBookings,
  poojaSets,
  setPoojaSets
}) => {
  const [activeTab, setActiveTab] = useState<'Overview' | 'Trips' | 'Bookings' | 'Pooja' | 'BusFleet'>('Overview');
  const [editingTrip, setEditingTrip] = useState<TempleTrip | null>(null);
  const [showNewTripModal, setShowNewTripModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Calculate KPIs
  const totalRevenue = bookings.reduce((sum, b) => sum + (b.paymentStatus === 'Paid' ? b.pricing.grandTotal : 0), 0);
  const totalDevotees = bookings.reduce((sum, b) => sum + b.passengers.length, 0);
  const activeTripsCount = trips.length;

  const handleUpdateCrowdLevel = (tripId: string, level: CrowdLevel) => {
    setTrips((prev) =>
      prev.map((t) => (t.id === tripId ? { ...t, crowdLevel: level } : t))
    );
  };

  const handleSaveTrip = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingTrip) {
      setTrips((prev) => prev.map((t) => (t.id === editingTrip.id ? editingTrip : t)));
      setEditingTrip(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-[#5C1A1A] text-white p-6 rounded-2xl border-2 border-[#C79A3B] shadow-xl flex flex-col items-center justify-center gap-4 text-center">
        <div className="flex flex-col items-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <ShieldCheck className="w-6 h-6 text-[#C79A3B]" />
            <span className="bg-[#A6231A] text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded uppercase tracking-wider">
              Swaxthika Operations Control
            </span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#FBF4E7] flex items-center justify-center gap-3">
            <Star className="w-6 h-6 sm:w-8 sm:h-8 text-[#C79A3B]" />
            <span>Admin Management Dashboard</span>
          </h1>
          <p className="text-xs text-[#FBF4E7]/80 mt-2 max-w-lg">
            Real-time control panel for trip routes, crowd alert indicators, devotee Aadhar passes, and bus fleet GPS.
          </p>
        </div>

        <div className="mt-2">
          <button
            onClick={() => setShowNewTripModal(true)}
            className="sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white px-4 py-2 rounded-xl text-xs font-bold border border-[#C79A3B]/40 flex items-center justify-center space-x-1 shadow-md"
          >
            <Plus className="w-4 h-4 text-[#C79A3B]" />
            <span>Add Day Trip Package</span>
          </button>
        </div>
      </div>

      {/* Tabs Row */}
      <div className="flex border-b border-[#C79A3B]/30 space-x-2 text-xs font-bold overflow-x-auto pb-1">
        {(['Overview', 'Trips', 'Bookings', 'Pooja', 'BusFleet'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 px-4 transition-all border-b-2 flex items-center space-x-1.5 shrink-0 ${
              activeTab === tab
                ? 'border-[#A6231A] text-[#A6231A] font-extrabold'
                : 'border-transparent text-[#6E655D] hover:text-[#3B2A22]'
            }`}
          >
            <span>{tab === 'BusFleet' ? 'Bus Fleet GPS' : tab}</span>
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
              <span className="text-[11px] text-[#3E7B4F] font-bold">100% Paid Online</span>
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
              <span className="text-[11px] text-[#6E655D] font-bold">Instant Confirmation</span>
            </div>

          </div>

          {/* Quick Route Status Overview Table */}
          <div className="bg-white p-5 rounded-xl border border-[#C79A3B]/30 shadow-sm space-y-3">
            <h3 className="font-heading font-bold text-base text-[#5C1A1A]">Active Trip Routes & Crowd Alert Status</h3>
            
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
                          className={`p-1 rounded text-xs font-bold ${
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
                  <span className="text-[#6E655D]">Bus: {trip.vehicleType}</span>
                  <span className="font-bold text-[#3E7B4F]">{trip.availableSeats} / {trip.capacity} Seats Available</span>
                </div>

                <div className="pt-2 flex justify-end space-x-2">
                  <button
                    onClick={() => setEditingTrip(trip)}
                    className="bg-[#5C1A1A] text-white px-3 py-1 rounded text-xs font-bold"
                  >
                    Edit Route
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
          <h3 className="font-heading font-bold text-base text-[#5C1A1A]">Devotee Bookings & Aadhar Verification</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#FBF4E7] text-[#5C1A1A] font-bold uppercase border-b border-[#C79A3B]/30">
                <tr>
                  <th className="p-3">Booking ID</th>
                  <th className="p-3">Devotee Name & Phone</th>
                  <th className="p-3">Temple & Date</th>
                  <th className="p-3">Seats</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Aadhar Verified</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-gray-50">
                    <td className="p-3 font-mono font-bold text-[#A6231A]">{b.id}</td>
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
                      ) : b.tripId.startsWith('darshan-') ? (
                        <span className="bg-[#D98E2B] text-white px-2 py-0.5 rounded-full text-[10px] font-bold">Darshan Only</span>
                      ) : (
                        b.seatNumbers.join(', ')
                      )}
                    </td>
                    <td className="p-3 font-bold text-[#A6231A]">₹{b.pricing.grandTotal}</td>
                    <td className="p-3">
                      <span className="text-[#3E7B4F] font-bold flex items-center space-x-1 text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Aadhar Checked</span>
                      </span>
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        b.status === 'Upcoming' ? 'bg-[#3E7B4F] text-white' : 'bg-gray-200 text-[#3B2A22]'
                      }`}>
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
                    <span className="text-[10px] text-[#C79A3B] font-bold uppercase">{b.busNumber}</span>
                    <h4 className="font-heading font-bold text-sm text-[#FBF4E7]">{b.templeName}</h4>
                  </div>
                  <span className="bg-[#3E7B4F] text-white text-[10px] font-bold px-2 py-0.5 rounded">GPS Active</span>
                </div>

                <div className="text-xs space-y-1">
                  <p className="text-[#FBF4E7]/90"><strong>Current GPS:</strong> {b.busLocation?.currentLocation || 'En Route'}</p>
                  <p className="text-[#C79A3B]"><strong>Next Boarding Stop:</strong> {b.pickupPoint}</p>
                  <p className="text-[#FBF4E7]/80">Captain: {b.driverName} ({b.driverPhone})</p>
                </div>
              </div>
            ))}
          </div>
        </div>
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

              <div>
                <label className="block font-bold text-[#3B2A22]">Crowd Level Alert</label>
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
                Save Changes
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
            const newTrip: TempleTrip = {
              id: 'trip-' + Date.now(),
              templeName: formData.get('templeName') as string,
              city: formData.get('city') as string,
              state: 'Tamil Nadu',
              category: 'Popular Day Trip',
              image: './madurai.jpg', // Placeholder
              pricePerSeat: Number(formData.get('price')),
              departureTime: '05:00 AM',
              returnTime: '09:00 PM',
              pickupPoints: ['Central Station'],
              dropPoints: ['Central Station'],
              vehicleType: 'Volvo AC Seater',
              capacity: Number(formData.get('capacity')),
              availableSeats: Number(formData.get('capacity')),
              crowdLevel: 'Low',
              description: 'Newly created day trip package.',
              darshanClosingTime: '08:00 PM',
              features: ['AC Bus', 'Guide'],
              rating: 5.0,
              reviewCount: 0
            };
            setTrips(prev => [...prev, newTrip]);
            setShowNewTripModal(false);
          }} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 border-2 border-[#C79A3B]">
            <h3 className="font-heading font-bold text-lg text-[#5C1A1A]">Add New Day Trip Package</h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#3B2A22]">Temple Package Name</label>
                <input
                  name="templeName"
                  type="text"
                  required
                  placeholder="e.g. Kanchipuram Divya Desam Tour"
                  className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold placeholder-[#C79A3B]/60"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-[#3B2A22]">Price Per Seat (₹)</label>
                  <input
                    name="price"
                    type="number"
                    required
                    placeholder="e.g. 1500"
                    className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold placeholder-[#C79A3B]/60"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#3B2A22]">Total Capacity</label>
                  <input
                    name="capacity"
                    type="number"
                    required
                    placeholder="e.g. 25"
                    className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold placeholder-[#C79A3B]/60"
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
                  className="w-full bg-[#FBF4E7] p-2 rounded border border-[#C79A3B]/40 font-bold placeholder-[#C79A3B]/60"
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
                Create Package
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};
