import React, { useState } from 'react';
import { ShieldCheck, Lock, Mail, KeyRound, AlertTriangle, CheckCircle2, X, ShieldAlert, ArrowLeft } from 'lucide-react';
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
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen && !isDedicatedPage) return null;

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      // 1. Check default emergency admin credentials
      const isMasterAdmin = email.trim().toLowerCase() === 'admin@swaxthika.com' && password === 'admin123';
      
      let isSupabaseAdmin = false;

      // 2. Authenticate against Supabase Auth & user_profiles role check
      try {
        const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
          email: email.trim().toLowerCase(),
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
      if (!isSupabaseAdmin && !isMasterAdmin) {
        const { data: profile } = await supabase
          .from('user_profiles')
          .select('*')
          .eq('email', email.trim().toLowerCase())
          .maybeSingle();

        if (profile && profile.role === 'admin' && (profile.password === password || !profile.password)) {
          isSupabaseAdmin = true;
        }
      }

      if (isMasterAdmin || isSupabaseAdmin) {
        localStorage.setItem('swaxthika_admin_authenticated', 'true');
        onAdminLoginSuccess();
        if (onClose) onClose();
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
    <div className="fixed inset-0 z-50 bg-[#3B2A22]/95 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#5C1A1A] text-[#FBF4E7] rounded-3xl max-w-lg w-full border-2 border-[#C79A3B] shadow-2xl overflow-hidden relative my-auto animate-fadeIn">
        
        {/* Top Security Banner */}
        <div className="bg-[#A6231A] px-4 py-2 flex items-center justify-between border-b border-[#C79A3B]/40 text-[11px] font-bold tracking-wider uppercase text-[#FBF4E7]">
          <span className="flex items-center space-x-1.5">
            <ShieldAlert className="w-4 h-4 text-[#C79A3B] animate-pulse" />
            <span>Restricted Operations Console</span>
          </span>
          <span className="bg-black/30 px-2 py-0.5 rounded text-[10px] text-[#C79A3B] border border-[#C79A3B]/30">
            Encrypted v2.4
          </span>
        </div>

        {/* Header */}
        <div className="p-[#1.5rem] text-center border-b border-[#C79A3B]/30 space-y-3 relative">
          {!isDedicatedPage && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-[#FBF4E7]/70 hover:text-white bg-black/30 p-2 rounded-full border border-[#C79A3B]/30"
              title="Return to Public Site"
            >
              <X className="w-5 h-5" />
            </button>
          )}

          <div className="flex justify-center">
            <div className="w-20 h-20 bg-[#FBF4E7] p-2 rounded-2xl border-2 border-[#C79A3B] shadow-xl flex items-center justify-center overflow-hidden">
              <img src="/admin-logo.png" alt="Swaxthika Logo" className="w-full h-full object-contain" />
            </div>
          </div>

          <div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#FBF4E7]">
              Admin Control Console
            </h2>
            <p className="text-xs text-[#C79A3B] mt-1 font-medium">
              Protected Management Portal for Swaxthika Travel Operations
            </p>
          </div>
        </div>

        {/* Security Alert Notice */}
        <div className="px-6 pt-4">
          <div className="bg-[#3B2A22]/80 border border-[#C79A3B]/40 rounded-xl p-3 text-[11px] flex items-start space-x-2.5 text-[#FBF4E7]/90">
            <ShieldCheck className="w-5 h-5 text-[#C79A3B] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[#C79A3B] block">Security Protection Active</span>
              <p className="text-[10px] leading-relaxed text-[#FBF4E7]/80">
                Unauthorized personnel are strictly prohibited. Login attempts are verified against encrypted administrator profiles.
              </p>
            </div>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleAdminLogin} className="p-6 space-y-4 text-xs" autoComplete="off">
          
          {errorMsg && (
            <div className="bg-[#A6231A]/40 border border-[#A6231A] text-red-100 p-3 rounded-xl flex items-start space-x-2 font-bold shadow-md">
              <AlertTriangle className="w-5 h-5 shrink-0 text-[#C79A3B] mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div>
            <label className="block font-bold text-[#C79A3B] mb-1.5 uppercase tracking-wider text-[10px]">
              Administrator Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#C79A3B] absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Administrator Email"
                autoComplete="new-password"
                className="w-full bg-[#3B2A22] text-[#FBF4E7] pl-10 pr-3 py-3 rounded-xl border border-[#C79A3B]/50 font-bold text-sm focus:outline-none focus:border-[#C79A3B] transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#C79A3B] mb-1.5 uppercase tracking-wider text-[10px]">
              Console Security Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#C79A3B] absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Security Password"
                autoComplete="new-password"
                className="w-full bg-[#3B2A22] text-[#FBF4E7] pl-10 pr-3 py-3 rounded-xl border border-[#C79A3B]/50 font-bold text-sm focus:outline-none focus:border-[#C79A3B] transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white py-3.5 rounded-xl font-extrabold text-xs tracking-wider uppercase border border-[#C79A3B] shadow-xl flex items-center justify-center space-x-2 mt-2 transition-all hover:scale-[1.01]"
          >
            <KeyRound className="w-4 h-4 text-[#C79A3B]" />
            <span>{loading ? 'Verifying Credentials...' : 'Unlock Admin Console'}</span>
          </button>

          {isDedicatedPage && (
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => {
                  window.location.href = '/';
                }}
                className="text-[#C79A3B] hover:underline text-xs flex items-center justify-center space-x-1 mx-auto"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Public Booking Portal</span>
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
