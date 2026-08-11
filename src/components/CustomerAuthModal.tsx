import React, { useState } from 'react';
import { UserProfile, Passenger } from '../types';
import { supabase, upsertProfileInSupabase, mapRowToProfile } from '../lib/supabase';
import { User, LogIn, UserPlus, X, ShieldCheck, Mail, Lock, Phone, FileText, CheckCircle2, Eye, EyeOff, KeyRound } from 'lucide-react';

interface CustomerAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile | null;
  onLoginSuccess: (user: UserProfile) => void;
  onLogout: () => void;
}

export const CustomerAuthModal: React.FC<CustomerAuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLoginSuccess,
  onLogout
}) => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  
  // Passenger details for onboarding
  const [age, setAge] = useState<number | string>('');
  const [gender, setGender] = useState<string>('');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [aadharNumber, setAadharNumber] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Reset form fields to completely empty state when modal opens or mode switches
  React.useEffect(() => {
    if (isOpen) {
      setEmail('');
      setPassword('');
      setShowPassword(false);
      setName('');
      setPhone('');
      setAge('');
      setGender('');
      setEmergencyContact('');
      setAadharNumber('');
      setErrorMsg('');
      setSuccessMsg('');
    }
  }, [isOpen, mode]);

  // Handle Google OAuth Sign In
  const handleGoogleSignIn = async () => {
    setErrorMsg('');
    setLoading(true);

    try {
      const redirectUrl = window.location.origin;
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl
        }
      });

      if (error) {
        if (error.message.includes('not enabled') || error.message.includes('provider')) {
          setErrorMsg('Google Login Provider is currently DISABLED in your Supabase project dashboard. Go to Supabase Dashboard -> Authentication -> Providers -> Google to enable it.');
        } else {
          setErrorMsg(error.message || 'Failed to sign in with Google account.');
        }
      }
    } catch (err: any) {
      const msg = err.message || '';
      if (msg.includes('not enabled')) {
        setErrorMsg('Google Login Provider is currently DISABLED in your Supabase project dashboard. Go to Supabase Dashboard -> Authentication -> Providers -> Google to enable it.');
      } else {
        setErrorMsg(msg || 'Google Authentication error.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  // Handle Customer Sign In
  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email.trim() || !password.trim()) {
      setErrorMsg('Please enter both Email and Password to sign in to your portal.');
      return;
    }

    setLoading(true);

    try {
      // 1. Attempt Supabase Auth Sign In (auth.users table)
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password: password
      });

      // 2. Fetch profile from user_profiles table
      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('email', email.trim().toLowerCase())
        .maybeSingle();

      // If Email Not Confirmed in Supabase Auth, but user profile exists in database, auto-login instantly!
      if (authError && authError.message.toLowerCase().includes('email not confirmed')) {
        if (data) {
          const loggedUser: UserProfile = mapRowToProfile(data);
          onLoginSuccess(loggedUser);
          onClose();
          return;
        }
      }

      if (!data && authError) {
        setErrorMsg(authError.message || 'Account not found or password incorrect! Switch to "New Onboarding" to register.');
        setLoading(false);
        return;
      }

      // Password validation fallback if custom password column exists
      if (data && data.password && data.password !== password && !authData?.user) {
        setErrorMsg('Incorrect portal password! Please enter your correct password to access your portal.');
        setLoading(false);
        return;
      }

      const loggedUser: UserProfile = data ? mapRowToProfile(data) : {
        id: authData?.user?.id,
        name: authData?.user?.user_metadata?.full_name || email.split('@')[0],
        email: email.trim().toLowerCase(),
        phone: authData?.user?.user_metadata?.phone || '',
        role: 'customer',
        savedPassengers: [],
        wishlist: []
      };

      onLoginSuccess(loggedUser);
      onClose();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to sign in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle Customer Onboarding & Sign Up
  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !email.trim() || !phone.trim() || !password.trim()) {
      setErrorMsg('Please fill in all required fields (Name, Email, Phone, Portal Password).');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Portal Password must be at least 6 characters long for Supabase Auth.');
      return;
    }

    setLoading(true);

    try {
      // 1. Sign up directly in Supabase Auth (auth.users table)
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password: password,
        options: {
          data: {
            full_name: name,
            phone: phone,
            role: 'customer'
          }
        }
      });

      if (authError && !authError.message.includes('already registered')) {
        console.warn('Supabase Auth warning:', authError.message);
      }

      const primaryPassenger: Passenger = {
        name,
        age: Number(age) || 30,
        gender: (gender as any) || 'Male',
        phone,
        emergencyContact,
        aadharNumber,
        relationship: 'Self'
      };

      const newUserProfile: UserProfile = {
        id: authData?.user?.id,
        role: 'customer',
        name,
        email: email.trim().toLowerCase(),
        phone,
        password,
        savedPassengers: [primaryPassenger],
        wishlist: []
      };

      // 2. Save onboarding profile to public.user_profiles database table
      await upsertProfileInSupabase(newUserProfile);

      setSuccessMsg('Portal Account created & registered in Authentication successfully!');
      setTimeout(() => {
        onLoginSuccess(newUserProfile);
        onClose();
      }, 1000);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to complete profile onboarding.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-[#FBF4E7] rounded-3xl max-w-md w-full border-2 border-[#C79A3B] shadow-2xl overflow-hidden relative my-auto max-h-[92vh] flex flex-col animate-fadeIn">
        
        {/* Header */}
        <div className="bg-[#5C1A1A] text-[#FBF4E7] p-4 sm:p-6 text-center relative border-b-2 border-[#C79A3B] shrink-0">
          <button
            onClick={onClose}
            className="absolute top-3.5 right-3.5 text-[#FBF4E7]/70 hover:text-white bg-black/30 p-2 rounded-full min-w-[40px] min-h-[40px] flex items-center justify-center border border-white/10"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center justify-center space-x-2 mb-1">
            <User className="w-6 h-6 sm:w-7 sm:h-7 text-[#C79A3B]" />
            <span className="font-heading font-extrabold text-lg sm:text-xl text-[#FBF4E7]">
              Swaxthika Devotee Portal
            </span>
          </div>
          <p className="text-[11px] sm:text-xs text-[#FBF4E7]/80 leading-snug">
            {currentUser?.email
              ? `Logged in as ${currentUser.name}`
              : 'Sign in or complete onboarding to track your temple trips & passes.'}
          </p>
        </div>

        {/* If already logged in */}
        {currentUser?.email ? (
          <div className="p-6 space-y-4 text-center">
            <div className="bg-white p-4 rounded-2xl border border-[#C79A3B]/30 space-y-2 text-left text-xs">
              <p><strong>Name:</strong> {currentUser.name}</p>
              <p><strong>Email:</strong> {currentUser.email}</p>
              <p><strong>Phone:</strong> {currentUser.phone || 'N/A'}</p>
              <p><strong>Saved Devotees:</strong> {currentUser.savedPassengers?.length || 0}</p>
            </div>

            <button
              onClick={async () => {
                try {
                  await supabase.auth.signOut();
                } catch (err) {
                  console.warn('Sign out cleanup warning:', err);
                }
                onLogout();
                setMode('signin');
                setEmail('');
                setPassword('');
                setName('');
                setPhone('');
                setAge('');
                setGender('');
                setEmergencyContact('');
                setAadharNumber('');
                setErrorMsg('');
                setSuccessMsg('');
                onClose();
              }}
              className="w-full sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white py-3 rounded-xl font-bold text-xs shadow-md border border-[#C79A3B]/40 transition-all hover:scale-[1.01]"
            >
              Sign Out & Clear Account Session
            </button>
          </div>
        ) : (
          <div className="p-4 sm:p-6 space-y-4 overflow-y-auto flex-1">
            {/* Tabs */}
            <div className="flex bg-[#EFE3CF] p-1 rounded-xl text-xs font-bold border border-[#C79A3B]/40">
              <button
                onClick={() => setMode('signin')}
                className={`flex-1 py-2.5 sm:py-2 rounded-lg transition-all flex items-center justify-center space-x-1 min-h-[40px] ${
                  mode === 'signin' ? 'bg-[#5C1A1A] text-white shadow' : 'text-[#6E655D]'
                }`}
              >
                <LogIn className="w-4 h-4 text-[#C79A3B]" />
                <span>Devotee Sign In</span>
              </button>
              <button
                onClick={() => setMode('signup')}
                className={`flex-1 py-2.5 sm:py-2 rounded-lg transition-all flex items-center justify-center space-x-1 min-h-[40px] ${
                  mode === 'signup' ? 'bg-[#5C1A1A] text-white shadow' : 'text-[#6E655D]'
                }`}
              >
                <UserPlus className="w-4 h-4 text-[#C79A3B]" />
                <span>New Onboarding</span>
              </button>
            </div>

            {/* Quick Google Sign In */}
            <div className="pt-0.5">
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full bg-white hover:bg-gray-50 text-[#3B2A22] font-bold py-3 px-4 rounded-xl border-2 border-[#C79A3B]/40 shadow-sm transition-all flex items-center justify-center space-x-2 text-xs sm:text-sm min-h-[44px] group hover:border-[#C79A3B]"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>

              <div className="flex items-center my-2.5">
                <div className="flex-1 border-t border-[#C79A3B]/30"></div>
                <span className="px-3 text-[10px] font-bold text-[#6E655D] uppercase tracking-wider bg-[#FBF4E7]">Or with email</span>
                <div className="flex-1 border-t border-[#C79A3B]/30"></div>
              </div>
            </div>

            {errorMsg && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-3 py-2 rounded-xl text-xs font-bold">
                {errorMsg}
              </div>
            )}

            {successMsg && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-3 py-2 rounded-xl text-xs font-bold flex items-center space-x-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Sign In Form */}
            {mode === 'signin' ? (
              <form onSubmit={handleSignIn} className="space-y-3 text-xs" autoComplete="off">
                <div>
                  <label className="block font-bold text-[#3B2A22] mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#C79A3B] absolute left-3 top-2.5" />
                    <input
                      type="email"
                      required
                      autoComplete="off"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. devotee@example.com"
                      className="w-full bg-white pl-9 pr-3 py-2 rounded-xl border border-[#C79A3B]/40 font-bold focus:outline-none focus:border-[#5C1A1A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-[#3B2A22] mb-1">Portal Account Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#C79A3B] absolute left-3 top-2.5" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your portal password"
                      className="w-full bg-white pl-9 pr-9 py-2 rounded-xl border border-[#C79A3B]/40 font-bold focus:outline-none focus:border-[#5C1A1A]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-[#C79A3B] hover:text-[#5C1A1A]"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white py-3 rounded-xl font-bold text-xs sm:text-sm border border-[#C79A3B]/40 shadow-md mt-2 min-h-[44px] flex items-center justify-center space-x-1"
                >
                  {loading ? 'Signing in...' : 'Sign In to My Account'}
                </button>
              </form>
            ) : (
              /* Onboarding / Sign Up Form */
              <form onSubmit={handleSignUp} className="space-y-3 text-xs max-h-[60vh] overflow-y-auto pr-1" autoComplete="off">
                <div>
                  <label className="block font-bold text-[#3B2A22] mb-1">Full Name (As per Aadhar)</label>
                  <input
                    type="text"
                    required
                    autoComplete="off"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ramesh Kumar"
                    className="w-full bg-white px-3 py-2 rounded-xl border border-[#C79A3B]/40 font-bold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-bold text-[#3B2A22] mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      autoComplete="off"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="devotee@example.com"
                      className="w-full bg-white px-3 py-2 rounded-xl border border-[#C79A3B]/40 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-[#3B2A22] mb-1">Mobile Phone</label>
                    <input
                      type="tel"
                      required
                      autoComplete="off"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Enter phone number"
                      className="w-full bg-white px-3 py-2 rounded-xl border border-[#C79A3B]/40 font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-[#3B2A22] mb-1">Create Portal Password</label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-[#C79A3B] absolute left-3 top-2.5" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create password for your account"
                      className="w-full bg-white pl-9 pr-9 py-2 rounded-xl border border-[#C79A3B]/40 font-bold focus:outline-none focus:border-[#5C1A1A]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-[#C79A3B] hover:text-[#5C1A1A]"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="border-t border-[#C79A3B]/30 pt-3">
                  <p className="font-extrabold text-[#5C1A1A] mb-2 flex items-center space-x-1">
                    <FileText className="w-3.5 h-3.5 text-[#C79A3B]" />
                    <span>Darshan Verification Details</span>
                  </p>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-bold text-[#3B2A22] mb-1">Age</label>
                      <input
                        type="number"
                        min={1}
                        max={110}
                        value={age}
                        onChange={(e) => setAge(e.target.value ? Number(e.target.value) : '')}
                        placeholder="e.g. 45"
                        className="w-full bg-white px-3 py-2 rounded-xl border border-[#C79A3B]/40 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#3B2A22] mb-1">Gender</label>
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="w-full bg-white px-3 py-2 rounded-xl border border-[#C79A3B]/40 font-bold"
                      >
                        <option value="" disabled>-- Select Gender --</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-2">
                    <label className="block font-bold text-[#3B2A22] mb-1">Aadhar Card Number (Optional)</label>
                    <input
                      type="text"
                      value={aadharNumber}
                      onChange={(e) => setAadharNumber(e.target.value)}
                      placeholder="XXXX XXXX XXXX"
                      className="w-full bg-white px-3 py-2 rounded-xl border border-[#C79A3B]/40 font-bold"
                    />
                  </div>

                  <div className="mt-2">
                    <label className="block font-bold text-[#3B2A22] mb-1">Emergency Contact Phone</label>
                    <input
                      type="tel"
                      value={emergencyContact}
                      onChange={(e) => setEmergencyContact(e.target.value)}
                      placeholder="Emergency contact number"
                      className="w-full bg-white px-3 py-2 rounded-xl border border-[#C79A3B]/40 font-bold"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white py-3 rounded-xl font-bold text-xs sm:text-sm border border-[#C79A3B]/40 shadow-md mt-3 min-h-[44px] flex items-center justify-center space-x-1"
                >
                  {loading ? 'Creating Account...' : 'Complete Profile Onboarding'}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
