import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  X, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Tv, 
  Sparkles, 
  UserCheck, 
  AlertCircle 
} from 'lucide-react';
import { api } from '../services/api';

export const AdminLoginModal = ({ 
  isOpen, 
  onClose, 
  onLoginSuccess, 
  theme = 'dark',
  notify 
}) => {
  const isDark = theme === 'dark';
  const [email, setEmail] = useState('admin@electrotech.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleLogin = async (e) => {
    if (e) e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    try {
      const user = await api.login(email.trim(), password);
      notify(`Welcome back, ${user.name}! Accessing Admin Portal.`, 'success');
      onLoginSuccess(user);
      onClose();
    } catch (err) {
      setErrorMessage(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickDemo = (demoEmail) => {
    setEmail(demoEmail);
    setPassword('password123');
    setErrorMessage('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
      <div className={`w-full max-w-md rounded-3xl border shadow-2xl overflow-hidden transition-all transform scale-100 ${
        isDark ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        
        {/* Modal Header with Workshop Banner */}
        <div className="relative h-28 w-full overflow-hidden">
          <img 
            src="/images/workshop-hero.jpg" 
            alt="Esmail Electronics Laboratory" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/20" />
          
          <div className="absolute inset-0 p-5 flex items-center justify-between z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-600/90 backdrop-blur-md flex items-center justify-center shadow-lg shadow-blue-500/30 border border-white/20">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-white tracking-tight">Staff Authentication</h3>
                <p className="text-[11px] text-slate-300">
                  Esmail Electronics • Workshop ERP Portal
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-white backdrop-blur-md border border-slate-700/80 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Form Body */}
        <div className="p-6 space-y-5">
          
          {errorMessage && (
            <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            
            {/* Email Field */}
            <div>
              <label className="text-xs font-bold block mb-1.5">Staff Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@electrotech.com"
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-xs font-medium border outline-none transition-all ${
                    isDark 
                      ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder-slate-500 focus:border-blue-500' 
                      : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-500'
                  }`}
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="text-xs font-bold block mb-1.5">Account Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full pl-10 pr-10 py-2.5 rounded-xl text-xs font-medium border outline-none transition-all ${
                    isDark 
                      ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder-slate-500 focus:border-blue-500' 
                      : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-500'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs sm:text-sm font-black shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
            >
              {isLoading ? (
                <span>Verifying Credentials...</span>
              ) : (
                <>
                  <span>Sign In to Admin Workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Logins Section */}
          <div className="pt-4 border-t border-slate-800/40">
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block mb-2 text-center">
              1-Click Demo Accounts (Pass: password123)
            </span>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickDemo('admin@electrotech.com')}
                className={`p-2 rounded-xl border text-left transition-all text-xs font-semibold flex items-center gap-2 cursor-pointer ${
                  email === 'admin@electrotech.com'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : isDark ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800' : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>🛡️</span>
                <div>
                  <div className="font-bold text-[11px]">System Admin</div>
                  <div className="text-[9px] opacity-70">admin@electrotech.com</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo('tech@electrotech.com')}
                className={`p-2 rounded-xl border text-left transition-all text-xs font-semibold flex items-center gap-2 cursor-pointer ${
                  email === 'tech@electrotech.com'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : isDark ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800' : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>👨‍🔧</span>
                <div>
                  <div className="font-bold text-[11px]">Technician</div>
                  <div className="text-[9px] opacity-70">tech@electrotech.com</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo('owner@electrotech.com')}
                className={`p-2 rounded-xl border text-left transition-all text-xs font-semibold flex items-center gap-2 cursor-pointer ${
                  email === 'owner@electrotech.com'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : isDark ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800' : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>👨‍💼</span>
                <div>
                  <div className="font-bold text-[11px]">Shop Owner</div>
                  <div className="text-[9px] opacity-70">owner@electrotech.com</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo('sales@electrotech.com')}
                className={`p-2 rounded-xl border text-left transition-all text-xs font-semibold flex items-center gap-2 cursor-pointer ${
                  email === 'sales@electrotech.com'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : isDark ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800' : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>👩‍💻</span>
                <div>
                  <div className="font-bold text-[11px]">Sales / POS</div>
                  <div className="text-[9px] opacity-70">sales@electrotech.com</div>
                </div>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
