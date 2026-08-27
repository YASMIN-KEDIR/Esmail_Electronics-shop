import React from 'react';
import { 
  LayoutDashboard, 
  Wrench, 
  ShoppingCart, 
  Users, 
  Tv, 
  Package, 
  Receipt, 
  CreditCard, 
  BarChart3,
  Sparkles
} from 'lucide-react';

export const Sidebar = ({ activeTab, setActiveTab, counts = {} }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'repairs', label: 'Repair Jobs', icon: Wrench, badge: counts.activeRepairs || 0, badgeColor: 'bg-blue-500' },
    { id: 'pos', label: 'Point of Sale (POS)', icon: ShoppingCart, highlight: true },
    { id: 'customers', label: 'Customers', icon: Users, badge: counts.customers || null },
    { id: 'devices', label: 'Electronic Devices', icon: Tv },
    { id: 'products', label: 'Products & Parts', icon: Package, badge: counts.lowStock ? `${counts.lowStock} low` : null, badgeColor: 'bg-amber-500' },
    { id: 'sales', label: 'Sales Invoices', icon: Receipt },
    { id: 'reports', label: 'Analytics & Reports', icon: BarChart3 },
  ];

  return (
    <aside className="w-64 bg-slate-900/60 backdrop-blur-md border-r border-slate-800 flex flex-col shrink-0 min-h-[calc(100vh-61px)]">
      <div className="p-4 flex-1 space-y-1">
        <div className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase px-3 mb-2">
          Operations
        </div>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all group cursor-pointer ${
                isActive
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-sm font-semibold'
                  : item.highlight
                  ? 'text-emerald-400 hover:bg-emerald-500/10'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 transition-colors ${
                  isActive ? 'text-blue-400' : item.highlight ? 'text-emerald-400' : 'text-slate-400 group-hover:text-slate-200'
                }`} />
                <span>{item.label}</span>
              </div>

              {item.badge && (
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full text-white ${
                  item.badgeColor || 'bg-slate-700'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer System Status Banner */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-950/40">
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="font-medium text-slate-300">System Ready</span>
        </div>
        <div className="text-[11px] text-slate-400 leading-relaxed">
          Ready for <span className="text-blue-400">External Inventory</span> & <span className="text-indigo-400">Chapa Gateway</span>.
        </div>
      </div>
    </aside>
  );
};
