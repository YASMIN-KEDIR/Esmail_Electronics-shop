import React from 'react';
import { StatCard } from '../components/StatCard';
import { StatusBadge } from '../components/StatusBadge';
import { PriorityBadge } from '../components/PriorityBadge';
import { useAuth } from '../context/AuthContext';
import { 
  DollarSign, 
  Wrench, 
  PackageCheck, 
  AlertTriangle, 
  Users, 
  Tv, 
  ArrowUpRight, 
  Plus, 
  ShoppingCart,
  TrendingUp,
  Clock
} from 'lucide-react';

export const DashboardPage = ({ 
  stats, 
  repairs, 
  customers, 
  sales, 
  onSelectRepair, 
  onOpenNewRepair, 
  onOpenPOS, 
  onOpenReceipt 
}) => {
  const { currentUser } = useAuth();

  const recentRepairs = repairs.slice(0, 5);
  const readyPickupList = repairs.filter(r => r.status === 'READY_FOR_PICKUP');
  const urgentRepairs = repairs.filter(r => r.priority === 'URGENT' && r.status !== 'DELIVERED');

  return (
    <div className="space-y-6">
      
      {/* Top Greeting & Quick Action Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-slate-900 p-6 rounded-2xl border border-blue-500/20 backdrop-blur-md">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <span>Welcome back, {currentUser.name}!</span>
            <span className="text-sm font-normal text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded-full border border-blue-500/20">
              {currentUser.role} View
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Electronics Maintenance, Spare Parts & Retail Shop Management System.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenPOS}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 rounded-xl text-xs font-semibold shadow-sm transition-all active:scale-95 cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>POS Checkout</span>
          </button>
          <button
            onClick={onOpenNewRepair}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-blue-600/20 transition-all active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Receive Device</span>
          </button>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Today's Repair Revenue"
          value={`${(stats?.today_repair_revenue || 0).toLocaleString()} ETB`}
          subtitle="Maintenance services"
          icon={Wrench}
          color="blue"
          trend="+14.2%"
        />
        <StatCard
          title="Today's Retail Sales"
          value={`${(stats?.today_sales || 0).toLocaleString()} ETB`}
          subtitle="Products & spare parts"
          icon={DollarSign}
          color="emerald"
          trend="+8.5%"
        />
        <StatCard
          title="Ready for Pickup"
          value={stats?.ready_for_pickup || 0}
          subtitle="Repaired & tested devices"
          icon={PackageCheck}
          color="amber"
        />
        <StatCard
          title="Outstanding Balances"
          value={`${(stats?.outstanding_payments || 0).toLocaleString()} ETB`}
          subtitle="Pending customer credit"
          icon={AlertTriangle}
          color="rose"
        />
      </div>

      {/* Main Grid: Live Repair Backlog & Ready for Pickup Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Recent Active Repairs */}
        <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800 rounded-2xl p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-400" />
                Active Electronics Repair Pipeline
              </h2>
              <p className="text-xs text-slate-400">Live technician bench status and tickets</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
              {stats?.pending_repairs || 0} In Progress
            </span>
          </div>

          <div className="divide-y divide-slate-800/80">
            {recentRepairs.map((r) => {
              const total = Number(r.diagnosis?.total_cost) || 0;
              const customer = customers.find(c => c.id === r.customer_id) || {};
              return (
                <div
                  key={r.id}
                  onClick={() => onSelectRepair(r)}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-800/40 p-2 rounded-xl transition-all cursor-pointer group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-blue-400 shrink-0 group-hover:border-blue-500/40 transition-colors">
                      <Tv className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-xs text-slate-200 group-hover:text-blue-300">
                          {r.repair_no}
                        </span>
                        <PriorityBadge priority={r.priority} />
                      </div>
                      <p className="text-xs text-slate-300 font-medium mt-0.5">
                        {r.device?.brand} {r.device?.model} • <span className="text-slate-400">{customer.name || 'Customer'}</span>
                      </p>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                        {r.device?.complaint || 'Diagnostic testing'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    <div className="text-right">
                      <div className="text-xs font-bold text-slate-200">{total.toLocaleString()} ETB</div>
                      <div className="text-[10px] text-slate-400">Tech: {r.technician_name}</div>
                    </div>
                    <StatusBadge status={r.status} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 1 Col: Pickup Queue & Low Stock Alerts */}
        <div className="space-y-6">
          
          {/* Ready for Pickup Widget */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <PackageCheck className="w-4 h-4 text-emerald-400" />
                Ready for Pickup
              </h2>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                {readyPickupList.length}
              </span>
            </div>

            <div className="space-y-2.5">
              {readyPickupList.length > 0 ? (
                readyPickupList.map((r) => {
                  const customer = customers.find(c => c.id === r.customer_id) || {};
                  return (
                    <div
                      key={r.id}
                      onClick={() => onSelectRepair(r)}
                      className="p-3 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 rounded-xl transition-all cursor-pointer"
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-mono text-xs font-bold text-emerald-400">{r.repair_no}</span>
                        <span className="text-[10px] font-semibold text-slate-400">{r.warranty_days || 30}d Warranty</span>
                      </div>
                      <p className="text-xs font-semibold text-slate-200 mt-1">{customer.name || 'Customer'}</p>
                      <p className="text-[11px] text-slate-400">{r.device?.brand} {r.device?.model}</p>
                      <div className="mt-2 pt-2 border-t border-slate-700/50 flex justify-between items-center text-[11px]">
                        <span className="text-slate-400">Bill: {r.diagnosis?.total_cost || 0} ETB</span>
                        <span className="text-emerald-400 font-semibold">Ready to Deliver</span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="p-6 text-center text-xs text-slate-500">
                  No devices currently waiting for pickup.
                </div>
              )}
            </div>
          </div>

          {/* Quick Electronic Services Summary */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-5 text-xs space-y-3">
            <h3 className="font-bold text-slate-200 uppercase text-[11px] tracking-wider">
              Electronics Repair Scope
            </h3>
            <div className="grid grid-cols-2 gap-2 text-slate-400">
              <div className="p-2 rounded-lg bg-slate-800/40 border border-slate-800">📺 Smart/LED TV</div>
              <div className="p-2 rounded-lg bg-slate-800/40 border border-slate-800">📡 Satellite Receivers</div>
              <div className="p-2 rounded-lg bg-slate-800/40 border border-slate-800">🛰️ Satellite Dishes</div>
              <div className="p-2 rounded-lg bg-slate-800/40 border border-slate-800">🔊 Amplifiers & Audio</div>
              <div className="p-2 rounded-lg bg-slate-800/40 border border-slate-800">💻 PCs & Laptops</div>
              <div className="p-2 rounded-lg bg-slate-800/40 border border-slate-800">🔌 Chargers & UPS</div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
