import React from 'react';
import { useAuth } from '../context/AuthContext';
import { USER_ROLES, DEMO_USERS } from '../constants';
import { Wrench, Shield, Bell, User, Sparkles, Plus, ShoppingCart } from 'lucide-react';

export const Navbar = ({ onOpenNewRepair, onOpenPOS }) => {
  const { currentUser, switchRole } = useAuth();

  return (
    <header className="sticky top-0 z-30 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-4 sm:px-6 py-3">
      <div className="flex items-center justify-between gap-4">
        
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20 ring-1 ring-white/20">
            <Wrench className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-blue-200 bg-clip-text text-transparent">
                ElectroFix Pro
              </span>
              <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                Shop & Maintenance
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Electronics Repair • Parts • Point of Sale
            </p>
          </div>
        </div>

        {/* Center: Quick Actions */}
        <div className="flex items-center gap-2">
          {currentUser.role !== 'TECHNICIAN' && (
            <button
              onClick={onOpenPOS}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-semibold transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Open POS</span>
            </button>
          )}

          <button
            onClick={onOpenNewRepair}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold transition-all shadow-md shadow-blue-600/20 active:scale-95 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Repair Job</span>
          </button>
        </div>

        {/* Right: Role Switcher & User Profile */}
        <div className="flex items-center gap-3">
          {/* Interactive Role Switcher for Pair Programming / Demonstration */}
          <div className="hidden lg:flex items-center gap-1.5 bg-slate-800/80 p-1 rounded-lg border border-slate-700/60">
            <span className="text-[11px] text-slate-400 px-2 font-medium flex items-center gap-1">
              <Shield className="w-3 h-3 text-blue-400" />
              Role:
            </span>
            {USER_ROLES.map((role) => (
              <button
                key={role.id}
                onClick={() => switchRole(role.id)}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-all cursor-pointer ${
                  currentUser.role === role.id
                    ? 'bg-blue-600 text-white shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
                }`}
                title={role.desc}
              >
                {role.id}
              </button>
            ))}
          </div>

          {/* Current User Pill */}
          <div className="flex items-center gap-2.5 bg-slate-800/60 border border-slate-700/60 rounded-xl px-3 py-1.5">
            <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center text-sm shadow-inner">
              {currentUser.avatar || '👤'}
            </div>
            <div className="text-left hidden sm:block">
              <div className="text-xs font-semibold text-slate-200 leading-tight">
                {currentUser.name}
              </div>
              <div className="text-[10px] text-blue-400 font-medium">
                {currentUser.role}
              </div>
            </div>
          </div>

        </div>

      </div>
    </header>
  );
};
