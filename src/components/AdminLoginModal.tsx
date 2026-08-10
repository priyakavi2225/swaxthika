import React, { useState } from 'react';
import { ShieldCheck, Lock, Mail, KeyRound, AlertTriangle, CheckCircle2, X } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdminLoginSuccess: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onAdminLoginSuccess
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      // 1. Check default admin credentials or query Supabase user_profiles role='admin'
      const isDefaultAdmin = email.trim().toLowerCase() === 'admin@swaxthika.com' && password === 'admin123';
      
      let isSupabaseAdmin = false;
      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('email', email.trim().toLowerCase())
        .maybeSingle();

      if (data && data.role === 'admin') {
        isSupabaseAdmin = true;
      }

      if (isDefaultAdmin || isSupabaseAdmin) {
        localStorage.setItem('swaxthika_admin_authenticated', 'true');
        onAdminLoginSuccess();
        onClose();
      } else {
        setErrorMsg('Invalid Admin credentials! Access denied to Admin Operations Console.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication error. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#5C1A1A] text-[#FBF4E7] rounded-3xl max-w-md w-full border-2 border-[#C79A3B] shadow-2xl overflow-hidden relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#FBF4E7]/70 hover:text-white bg-black/30 p-1.5 rounded-full"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="p-6 text-center border-b border-[#C79A3B]/40 space-y-2">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-[#FBF4E7] p-1.5 rounded-2xl border-2 border-[#C79A3B] shadow-lg flex items-center justify-center overflow-hidden">
              <img src="/admin-logo.png" alt="Swaxthika Logo" className="w-full h-full object-contain" />
            </div>
          </div>
          <h2 className="font-heading font-extrabold text-2xl text-[#FBF4E7]">
            Admin Control Console
          </h2>
          <p className="text-xs text-[#FBF4E7]/80">
            Protected area for Swaxthika Operations Manager. Authorized credentials required.
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleAdminLogin} className="p-6 space-y-4 text-xs">
          
          {errorMsg && (
            <div className="bg-[#A6231A]/30 border border-[#A6231A] text-red-200 px-3 py-2 rounded-xl flex items-center space-x-2 font-bold">
              <AlertTriangle className="w-5 h-5 shrink-0 text-[#C79A3B]" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div>
            <label className="block font-bold text-[#C79A3B] mb-1">Admin Official Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#C79A3B] absolute left-3 top-2.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@swaxthika.com"
                className="w-full bg-[#3B2A22] text-[#FBF4E7] pl-9 pr-3 py-2.5 rounded-xl border border-[#C79A3B]/50 font-bold focus:outline-none focus:border-[#C79A3B]"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#C79A3B] mb-1">Security Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#C79A3B] absolute left-3 top-2.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#3B2A22] text-[#FBF4E7] pl-9 pr-3 py-2.5 rounded-xl border border-[#C79A3B]/50 font-bold focus:outline-none focus:border-[#C79A3B]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full sacred-btn bg-[#A6231A] hover:bg-[#801B14] text-white py-3 rounded-xl font-bold text-xs border border-[#C79A3B]/60 shadow-lg flex items-center justify-center space-x-2 mt-2"
          >
            <KeyRound className="w-4 h-4 text-[#C79A3B]" />
            <span>{loading ? 'Authenticating...' : 'Authenticate & Open Console'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
