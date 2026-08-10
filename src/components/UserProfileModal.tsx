import React, { useState } from 'react';
import { UserProfile, Passenger } from '../types';
import { upsertProfileInSupabase } from '../lib/supabase';
import { User, Plus, Trash2, ShieldCheck, Heart, X, BookmarkPlus, CheckCircle2 } from 'lucide-react';

interface UserProfileModalProps {
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  onClose: () => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({ user, setUser, onClose }) => {
  const [newPassenger, setNewPassenger] = useState<Passenger>({
    name: '',
    age: '' as any,
    gender: '' as any,
    phone: '',
    aadharNumber: '',
    relationship: 'Family'
  });
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddPassenger = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassenger.name.trim()) return;

    const updatedPassengers = [...user.savedPassengers, { ...newPassenger, id: `p-${Date.now()}` }];
    const updatedUser: UserProfile = { ...user, savedPassengers: updatedPassengers };

    setUser(updatedUser);
    upsertProfileInSupabase(updatedUser);

    setNewPassenger({ name: '', age: '' as any, gender: '' as any, phone: '', aadharNumber: '', relationship: 'Family' });
    setShowAddForm(false);
  };

  const handleDeletePassenger = (name: string) => {
    const updatedPassengers = user.savedPassengers.filter((p) => p.name !== name);
    const updatedUser: UserProfile = { ...user, savedPassengers: updatedPassengers };

    setUser(updatedUser);
    upsertProfileInSupabase(updatedUser);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FBF4E7] w-full max-w-xl rounded-2xl border-2 border-[#C79A3B] shadow-2xl overflow-hidden my-6 flex flex-col text-[#3B2A22]">
        
        {/* Header */}
        <div className="bg-[#5C1A1A] text-white p-5 flex items-center justify-between border-b border-[#C79A3B]/40">
          <div className="flex items-center space-x-2">
            <User className="w-5 h-5 text-[#C79A3B]" />
            <h2 className="font-heading font-extrabold text-lg text-[#FBF4E7]">Devotee Profile & Saved Passengers</h2>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto max-h-[80vh]">
          
          {/* Devotee Primary Info */}
          <div className="bg-white p-4 rounded-xl border border-[#C79A3B]/30 space-y-1 text-xs">
            <span className="text-[10px] text-[#A6231A] font-bold uppercase tracking-wider block">Primary Account</span>
            <h3 className="font-heading font-bold text-base text-[#3B2A22]">{user.name}</h3>
            <p className="text-[#6E655D]">Phone: {user.phone} • Email: {user.email}</p>
          </div>

          {/* Saved Family Members / Passengers */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-sm text-[#5C1A1A] flex items-center space-x-1.5">
                <BookmarkPlus className="w-4 h-4 text-[#A6231A]" />
                <span>Saved Passengers / Family Members ({user.savedPassengers.length})</span>
              </h3>
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="bg-[#A6231A] text-white px-2.5 py-1 rounded-lg text-xs font-bold flex items-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5 text-[#C79A3B]" />
                <span>Add Member</span>
              </button>
            </div>

            {/* Add Passenger Form */}
            {showAddForm && (
              <form onSubmit={handleAddPassenger} className="bg-white p-4 rounded-xl border border-[#A6231A] space-y-3 text-xs">
                <h4 className="font-bold text-[#5C1A1A]">Add New Family Member for Fast Booking</h4>
                
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={newPassenger.name}
                    onChange={(e) => setNewPassenger({ ...newPassenger, name: e.target.value })}
                    className="p-2 bg-[#FBF4E7] rounded border border-[#C79A3B]/30 font-medium"
                    required
                  />
                  <input
                    type="number"
                    placeholder="Age"
                    value={newPassenger.age}
                    onChange={(e) => setNewPassenger({ ...newPassenger, age: Number(e.target.value) })}
                    className="p-2 bg-[#FBF4E7] rounded border border-[#C79A3B]/30 font-medium"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={newPassenger.gender}
                    onChange={(e) => setNewPassenger({ ...newPassenger, gender: e.target.value as any })}
                    className="p-2 bg-[#FBF4E7] rounded border border-[#C79A3B]/30 font-medium"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>

                  <input
                    type="tel"
                    placeholder="Mobile Number"
                    value={newPassenger.phone}
                    onChange={(e) => setNewPassenger({ ...newPassenger, phone: e.target.value })}
                    className="p-2 bg-[#FBF4E7] rounded border border-[#C79A3B]/30 font-medium"
                  />
                </div>

                <input
                  type="text"
                  placeholder="Aadhar Number (Optional for VIP Pass)"
                  value={newPassenger.aadharNumber || ''}
                  onChange={(e) => setNewPassenger({ ...newPassenger, aadharNumber: e.target.value })}
                  className="w-full p-2 bg-[#FBF4E7] rounded border border-[#C79A3B]/30 font-medium"
                />

                <div className="flex gap-2 pt-1">
                  <button type="button" onClick={() => setShowAddForm(false)} className="flex-1 bg-gray-100 p-1.5 rounded font-bold">
                    Cancel
                  </button>
                  <button type="submit" className="flex-1 bg-[#A6231A] text-white p-1.5 rounded font-bold">
                    Save Devotee
                  </button>
                </div>
              </form>
            )}

            {/* Saved Passengers List */}
            <div className="space-y-2">
              {user.savedPassengers.map((p, idx) => (
                <div key={idx} className="bg-white p-3 rounded-xl border border-[#C79A3B]/30 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-[#3B2A22]">{p.name}</span>
                    <span className="text-[#6E655D] ml-2">({p.age} yrs, {p.gender}) • {p.relationship || 'Family'}</span>
                    {p.aadharNumber && (
                      <p className="text-[10px] text-[#3E7B4F] font-semibold">Aadhar: {p.aadharNumber}</p>
                    )}
                  </div>

                  <button
                    onClick={() => handleDeletePassenger(p.name)}
                    className="text-[#B3382C] p-1 hover:bg-red-50 rounded"
                    title="Remove Passenger"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

          </div>

        </div>

        <div className="p-4 bg-white border-t border-[#C79A3B]/30 text-right">
          <button onClick={onClose} className="sacred-btn bg-[#5C1A1A] text-white px-5 py-2 rounded-lg text-xs font-bold">
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
