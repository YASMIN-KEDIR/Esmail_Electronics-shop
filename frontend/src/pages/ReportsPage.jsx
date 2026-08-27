import React from 'react';
import { BarChart3, Wrench, DollarSign, TrendingUp, Users, Tv, CheckCircle2, ShieldAlert } from 'lucide-react';
import { DEVICE_CATEGORIES, DEMO_USERS } from '../constants';

export const ReportsPage = ({ stats, repairs, sales, products }) => {
  // Compute analytics
  const totalRepairRevenue = repairs.reduce((acc, r) => acc + (Number(r.paid_amount) || 0), 0);
  const totalSalesRevenue = sales.reduce((acc, s) => acc + (Number(s.total) || 0), 0);
  const totalLaborRevenue = repairs.reduce((acc, r) => acc + (Number(r.diagnosis?.labor_cost) || 0), 0);
  const totalPartsInRepairs = repairs.reduce((acc, r) => acc + (Number(r.diagnosis?.parts_cost) || 0), 0);

  // Category breakdown
  const categoryCounts = DEVICE_CATEGORIES.map(cat => {
    const count = repairs.filter(r => r.device?.category === cat.id).length;
    return { name: cat.name.split(' (')[0], count, catId: cat.id };
  }).sort((a, b) => b.count - a.count);

  const technicians = DEMO_USERS.filter(u => u.role === 'TECHNICIAN' || u.role === 'OWNER');

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-400" />
            Executive Business Analytics & Performance Reports
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Maintenance revenue, device failure distribution, technician productivity, and parts utilization
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold shadow-sm transition-all cursor-pointer self-start sm:self-auto"
        >
          Print Executive Summary
        </button>
      </div>

      {/* Revenue Breakdown Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 bg-gradient-to-br from-blue-900/30 to-slate-900 border border-blue-500/30 rounded-2xl">
          <p className="text-xs font-medium text-slate-400">Total Business Revenue</p>
          <h3 className="text-2xl font-bold text-slate-100 mt-1">
            {(totalRepairRevenue + totalSalesRevenue).toLocaleString()} ETB
          </h3>
          <div className="mt-2 text-xs text-blue-300">
            Maintenance + Retail Products
          </div>
        </div>

        <div className="p-5 bg-gradient-to-br from-emerald-900/30 to-slate-900 border border-emerald-500/30 rounded-2xl">
          <p className="text-xs font-medium text-slate-400">Repair Services & Labor</p>
          <h3 className="text-2xl font-bold text-emerald-400 mt-1">
            {totalLaborRevenue.toLocaleString()} ETB
          </h3>
          <div className="mt-2 text-xs text-emerald-300">
            Direct technician service earnings
          </div>
        </div>

        <div className="p-5 bg-gradient-to-br from-purple-900/30 to-slate-900 border border-purple-500/30 rounded-2xl">
          <p className="text-xs font-medium text-slate-400">Spare Parts & Retail Goods</p>
          <h3 className="text-2xl font-bold text-purple-400 mt-1">
            {(totalPartsInRepairs + totalSalesRevenue).toLocaleString()} ETB
          </h3>
          <div className="mt-2 text-xs text-purple-300">
            Components, strips, adapters, remotes
          </div>
        </div>
      </div>

      {/* 2-Column Analytics: Device Types vs Technician Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Category Breakdown */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 backdrop-blur-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Tv className="w-4 h-4 text-blue-400" />
              Most Repaired Electronics Categories
            </h3>
            <span className="text-xs text-slate-400">Volume</span>
          </div>

          <div className="space-y-3">
            {categoryCounts.map((c, idx) => {
              const maxCount = Math.max(1, categoryCounts[0]?.count || 1);
              const percentage = Math.round((c.count / maxCount) * 100);

              return (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-200">{c.name}</span>
                    <span className="text-slate-400 font-mono">{c.count} repairs</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(5, percentage)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Technician Performance Table */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 backdrop-blur-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Wrench className="w-4 h-4 text-emerald-400" />
              Technician Productivity & Bench Stats
            </h3>
            <span className="text-xs text-slate-400">Activity</span>
          </div>

          <div className="divide-y divide-slate-800">
            {technicians.map((t) => {
              const techRepairs = repairs.filter(r => r.technician_id === t.id);
              const completed = techRepairs.filter(r => ['COMPLETED', 'READY_FOR_PICKUP', 'DELIVERED'].includes(r.status)).length;
              const revenue = techRepairs.reduce((acc, r) => acc + (Number(r.paid_amount) || 0), 0);

              return (
                <div key={t.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-sm">
                      {t.avatar}
                    </div>
                    <div>
                      <div className="font-bold text-slate-200">{t.name}</div>
                      <div className="text-[11px] text-slate-400">{t.role}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-semibold text-slate-100">{completed} Completed / {techRepairs.length} Total</div>
                    <div className="text-[11px] font-bold text-emerald-400">{revenue.toLocaleString()} ETB Revenue</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};
