import React from 'react';

export const StatCard = ({ title, value, subtitle, icon: Icon, color = 'blue', trend }) => {
  const colorMap = {
    blue: {
      bg: 'from-blue-600/10 to-indigo-600/5 border-blue-500/20 text-blue-400',
      iconBg: 'bg-blue-500/10 text-blue-400 border-blue-500/30'
    },
    emerald: {
      bg: 'from-emerald-600/10 to-teal-600/5 border-emerald-500/20 text-emerald-400',
      iconBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
    },
    amber: {
      bg: 'from-amber-600/10 to-orange-600/5 border-amber-500/20 text-amber-400',
      iconBg: 'bg-amber-500/10 text-amber-400 border-amber-500/30'
    },
    purple: {
      bg: 'from-purple-600/10 to-pink-600/5 border-purple-500/20 text-purple-400',
      iconBg: 'bg-purple-500/10 text-purple-400 border-purple-500/30'
    },
    rose: {
      bg: 'from-rose-600/10 to-red-600/5 border-rose-500/20 text-rose-400',
      iconBg: 'bg-rose-500/10 text-rose-400 border-rose-500/30'
    }
  };

  const currentTheme = colorMap[color] || colorMap.blue;

  return (
    <div className={`p-5 rounded-2xl bg-gradient-to-br ${currentTheme.bg} border backdrop-blur-sm relative overflow-hidden transition-all duration-200 hover:border-slate-600/60 shadow-lg shadow-black/20`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{title}</p>
          <h3 className="text-2xl font-bold text-slate-100 mt-1 tracking-tight">{value}</h3>
          {subtitle && (
            <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
              {subtitle}
            </p>
          )}
        </div>
        {Icon && (
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${currentTheme.iconBg}`}>
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>

      {trend && (
        <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
          <span className="text-emerald-400 font-semibold">{trend}</span>
          <span className="text-slate-400">vs yesterday</span>
        </div>
      )}
    </div>
  );
};
