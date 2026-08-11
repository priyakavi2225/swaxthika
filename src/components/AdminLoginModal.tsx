import React, { useState, useEffect } from 'react';
import { ShieldCheck, Lock, Mail, KeyRound, AlertTriangle, X, ShieldAlert, ArrowLeft, Eye, EyeOff, Sparkles, CheckCircle2, LockKeyhole } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdminLoginSuccess: () => void;
  isDedicatedPage?: boolean;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onAdminLoginSuccess,
  isDedicatedPage = false
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(() => {
    return localStorage.getItem('swaxthika_admin_remember_flag') === 'true';
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Auto-restore saved email ONLY IF Remember Me was explicitly enabled earlier
  useEffect(() => {
    if (isOpen || isDedicatedPage) {
      const isRemembered = localStorage.getItem('swaxthika_admin_remember_flag') === 'true';
      const savedAdminEmail = localStorage.getItem('swaxthika_admin_remember_email');
      if (isRemembered && savedAdminEmail) {
        setEmail(savedAdminEmail);
        setRememberMe(true);
      } else {
        setEmail('');
        setPassword('');
        setRememberMe(false);
        localStorage.removeItem('swaxthika_admin_remember_email');
        localStorage.removeItem('swaxthika_admin_remember_flag');
      }
    }
  }, [isOpen, isDedicatedPage]);

  if (!isOpen && !isDedicatedPage) return null;

  const handleRememberToggle = (checked: boolean) => {
    setRememberMe(checked);
    if (!checked) {
      localStorage.removeItem('swaxthika_admin_remember_email');
      localStorage.removeItem('swaxthika_admin_remember_flag');
      setEmail('');
      setPassword('');
    } else {
      localStorage.setItem('swaxthika_admin_remember_flag', 'true');
    }
  };

  const handleAdminLogin = async (e: React.FormEvent | React.MouseEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const cleanEmail = email.trim().toLowerCase();

      // Save or clear remember me status instantly
      if (rememberMe) {
        localStorage.setItem('swaxthika_admin_remember_email', cleanEmail);
        localStorage.setItem('swaxthika_admin_remember_flag', 'true');
      } else {
        localStorage.removeItem('swaxthika_admin_remember_email');
        localStorage.removeItem('swaxthika_admin_remember_flag');
      }

      // 1. Immediate Master Admin verification check
      const isMasterAdmin = cleanEmail === 'admin@swaxthika.com' && password === 'admin123';
      
      if (isMasterAdmin) {
        if (onAdminLoginSuccess) onAdminLoginSuccess();
        if (onClose) onClose();
        window.location.href = '/admin';
        return;
      }

      let isSupabaseAdmin = false;

      // 2. Authenticate against Supabase Auth & user_profiles role check
      try {
        const { data: authData } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password: password
        });

        if (authData?.user) {
          const { data: profile } = await supabase
            .from('user_profiles')
            .select('role')
            .eq('id', authData.user.id)
            .maybeSingle();

          if (profile?.role === 'admin' || authData.user.email === 'admin@swaxthika.com') {
            isSupabaseAdmin = true;
          }
        }
      } catch (e) {
        console.warn('Supabase Auth check fallback:', e);
      }

      // Check database table fallback
      if (!isSupabaseAdmin) {
        const { data: profile } = await supabase
          .from('user_profiles')
          .select('*')
          .eq('email', cleanEmail)
          .maybeSingle();

        if (profile && profile.role === 'admin' && (profile.password === password || !profile.password)) {
          isSupabaseAdmin = true;
        }
      }

      if (isSupabaseAdmin) {
        if (onAdminLoginSuccess) onAdminLoginSuccess();
        if (onClose) onClose();
        window.location.href = '/admin';
        return;
      } else {
        setErrorMsg('Access Denied: Invalid Admin credentials or insufficient privilege role!');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication error. Unauthorized access prevented.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#FBF4E7] flex items-center justify-center p-0 md:p-6 overflow-y-auto min-h-screen">
      
      {/* Light Background Atmosphere & Ambient Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FBF4E7] via-[#F4EA9] to-[#EFE2C8] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(199,154,59,0.18)_0,transparent_70%)] pointer-events-none" />

      {/* Split-Screen Console Container with Metallic Gold Border Frame */}
      <div className="bg-white/95 backdrop-blur-xl text-[#3B2A22] w-full max-w-4xl min-h-[580px] border-y md:border-4 border-[#C79A3B]/40 outline outline-1 outline-[#C79A3B] shadow-[0_25px_60px_rgba(92,26,26,0.16)] md:rounded-[2.5rem] overflow-hidden relative my-auto animate-fadeIn z-10 flex flex-col md:flex-row">
        
        {/* LEFT COLUMN: Deep Maroon & Gold Operations Panel (Structure 1) */}
        <div className="md:w-5/12 bg-gradient-to-b from-[#5C1A1A] via-[#4A1515] to-[#3B2A22] text-white p-8 flex flex-col justify-between relative border-b md:border-b-0 md:border-r-2 border-[#C79A3B]/40">
          
          {/* Decorative Corner Glow */}
          <div className="absolute top-0 left-0 w-36 h-36 bg-[radial-gradient(circle_at_top_left,rgba(199,154,59,0.35),transparent)] pointer-events-none" />

          {/* Top Brand Logo */}
          <div className="space-y-4 relative z-10">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white p-1.5 rounded-2xl border-2 border-[#C79A3B] shadow-xl flex items-center justify-center">
                <img src="/admin-logo.png" alt="Swaxthika Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="font-heading font-black text-lg text-[#FBF4E7] tracking-wide">Swaxthika Travel</h3>
                <span className="text-[10px] text-[#C79A3B] font-bold uppercase tracking-wider block">Devotional Operations</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#C79A3B]/30 space-y-2">
              <h1 className="font-heading font-extrabold text-2xl text-[#FBF4E7] flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-[#C79A3B]" />
                <span>Admin Control Console</span>
              </h1>
              <p className="text-xs text-[#FBF4E7]/80 leading-relaxed font-medium">
                Authorized management portal for temple day trips, VIP queue passes, bus fleet tracking, and pooja inventories.
              </p>
            </div>
          </div>

          {/* Middle Security Badges */}
          <div className="py-6 space-y-3 relative z-10">
            <div className="bg-[#3B2A22]/60 border border-[#C79A3B]/40 p-3 rounded-xl flex items-start space-x-3 text-xs shadow-sm">
              <ShieldCheck className="w-5 h-5 text-[#C79A3B] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#C79A3B] block">256-Bit Encrypted Gate</span>
                <span className="text-[11px] text-[#FBF4E7]/70">Strict role verification for administrators.</span>
              </div>
            </div>

            <div className="bg-[#3B2A22]/60 border border-[#C79A3B]/40 p-3 rounded-xl flex items-start space-x-3 text-xs shadow-sm">
              <LockKeyhole className="w-5 h-5 text-[#C79A3B] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#C79A3B] block">Real-time Operations Access</span>
                <span className="text-[11px] text-[#FBF4E7]/70">Manage live bookings & bus tracking.</span>
              </div>
            </div>
          </div>

          {/* Bottom Security Footer Note */}
          <div className="pt-4 border-t border-[#C79A3B]/30 text-[10px] text-[#C79A3B] font-extrabold tracking-wider uppercase flex items-center justify-between relative z-10">
            <span>Security Protocol v2.4</span>
            <span className="bg-[#A6231A] text-white px-2.5 py-0.5 rounded-full text-[9px] border border-[#C79A3B]/40 shadow-sm">Active Gate</span>
          </div>
        </div>

        {/* RIGHT COLUMN: Light Sandal Login Form with Option 3 UI Controls */}
        <div className="md:w-7/12 bg-[#FBF4E7]/30 p-6 md:p-10 flex flex-col justify-between relative">
          
          {!isDedicatedPage && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-[#5C1A1A]/70 hover:text-[#5C1A1A] bg-white p-2 rounded-full border border-[#C79A3B]/40 shadow-sm transition-colors"
              title="Return to Public Site"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <div>
            {/* Dual Status Badges Header (Option 3 UI) */}
            <div className="flex items-center justify-between gap-2 border-b border-[#C79A3B]/20 pb-4 mb-6">
              <span className="bg-[#5C1A1A]/10 text-[#5C1A1A] text-[10px] font-extrabold px-3 py-1 rounded-full border border-[#C79A3B]/30 uppercase tracking-wider flex items-center space-x-1">
                <ShieldAlert className="w-3.5 h-3.5 text-[#A6231A]" />
                <span>Restricted Gateway</span>
              </span>

              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-3 py-1 rounded-full border border-emerald-300 uppercase tracking-wider flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Portal Online</span>
              </span>
            </div>

            {/* Form Heading */}
            <div className="space-y-1 mb-5">
              <h2 className="font-heading font-extrabold text-2xl text-[#5C1A1A]">Sign In to Admin Console</h2>
              <p className="text-xs text-[#6E655D] font-bold">Please enter your verified administrator credentials.</p>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="bg-red-50 border-2 border-red-500 text-red-800 p-3 rounded-xl flex items-start space-x-2 font-bold shadow-sm mb-4 text-xs">
                <AlertTriangle className="w-5 h-5 shrink-0 text-red-600 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Login Form Container - Using div & type=button to prevent Chrome Password Manager popup freezing */}
            <div 
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAdminLogin(e);
                }
              }} 
              className="space-y-4 text-xs"
            >
              
              {/* Email Field */}
              <div className="space-y-1.5">
                <label className="block font-bold text-[#5C1A1A] uppercase tracking-wider text-[10px]">
                  Administrator Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#A6231A] absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@swaxthika.com"
                    autoComplete="off"
                    className="w-full bg-white text-[#3B2A22] pl-10 pr-3 py-3 rounded-xl border border-[#C79A3B]/50 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-[#A6231A] transition-all shadow-sm"
                  />
                </div>
              </div>

              {/* Passcode Field with Eye Toggle */}
              <div className="space-y-1.5">
                <label className="block font-bold text-[#5C1A1A] uppercase tracking-wider text-[10px]">
                  Console Passcode
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#A6231A] absolute left-3.5 top-3.5" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter console passcode"
                    autoComplete="off"
                    className="w-full bg-white text-[#3B2A22] pl-10 pr-10 py-3 rounded-xl border border-[#C79A3B]/50 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-[#A6231A] transition-all shadow-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-[#A6231A] hover:text-[#5C1A1A] transition-colors"
                    title={showPassword ? "Hide Passcode" : "Show Passcode"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me Checkbox */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center space-x-2 text-xs text-[#3B2A22] cursor-pointer font-bold select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => handleRememberToggle(e.target.checked)}
                    className="w-4 h-4 rounded border-[#C79A3B] text-[#A6231A] focus:ring-[#A6231A] accent-[#A6231A] cursor-pointer"
                  />
                  <span>Remember login on this browser</span>
                </label>
              </div>

              {/* Unlock Submit Button */}
              <button
                type="button"
                onClick={(e) => handleAdminLogin(e)}
                disabled={loading}
                className="w-full sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white py-3.5 rounded-2xl font-extrabold text-xs tracking-wider uppercase border border-[#C79A3B]/60 shadow-lg flex items-center justify-center space-x-2 mt-4 transition-all hover:scale-[1.01] active:scale-95 min-h-[44px]"
              >
                <KeyRound className="w-4 h-4 text-[#C79A3B]" />
                <span>{loading ? 'Verifying Credentials...' : 'Unlock Admin Console'}</span>
              </button>
            </div>
          </div>

          {/* Bottom Return Link */}
          {isDedicatedPage && (
            <div className="pt-4 mt-6 border-t border-[#C79A3B]/20 text-center">
              <button
                type="button"
                onClick={() => {
                  window.location.href = '/';
                }}
                className="text-[#A6231A] font-bold hover:underline text-xs flex items-center justify-center space-x-1 mx-auto"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#A6231A]" />
                <span>Return to Public Devotional Portal</span>
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
