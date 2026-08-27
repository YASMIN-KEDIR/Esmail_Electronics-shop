import React, { useState } from 'react';
import { DEVICE_CATEGORIES } from '../constants';
import { Tv, Search, Wrench, Shield, CheckCircle2 } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';

export const DevicesPage = ({ devices, repairs, customers, onSelectRepair }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');

  const filteredDevices = devices.filter(d => {
    const customer = customers.find(c => c.id === d.customer_id) || {};
    const matchesSearch = 
      d.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (d.serial_no && d.serial_no.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (customer.name && customer.name.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCat = categoryFilter === 'ALL' || d.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-5">
      
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <Tv className="w-5 h-5 text-blue-400" />
          Electronic Equipment Registry
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          TVs, Satellite Receivers, Dishes, Remotes, Audio Amplifiers, PCs, and Power Supplies
        </p>
      </div>

      {/* Filter Bar */}
      <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between backdrop-blur-sm">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by brand, model, serial no, or customer name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800/80 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="bg-slate-800/80 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
        >
          <option value="ALL">All Electronic Categories ({devices.length})</option>
          {DEVICE_CATEGORIES.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
      </div>

      {/* Devices Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDevices.map(d => {
          const customer = customers.find(c => c.id === d.customer_id) || {};
          const deviceRepairs = repairs.filter(r => r.device_id === d.id || (r.device?.brand === d.brand && r.device?.model === d.model));

          return (
            <div
              key={d.id}
              className="p-5 bg-slate-900/70 border border-slate-800 rounded-2xl flex flex-col justify-between space-y-4 hover:border-slate-700 transition-all backdrop-blur-sm"
            >
              <div>
                <div className="flex justify-between items-start">
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    {d.category}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">{d.serial_no || 'No Serial'}</span>
                </div>

                <h3 className="font-bold text-sm text-slate-100 mt-2">{d.brand} {d.model}</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Owner: <span className="text-slate-300 font-semibold">{customer.name || 'Customer'}</span> ({customer.phone || 'N/A'})
                </p>

                <div className="mt-3 pt-3 border-t border-slate-800 text-xs text-slate-400 space-y-1">
                  <div><span className="text-slate-500">Condition:</span> {d.condition_notes || 'Normal wear'}</div>
                  <div><span className="text-slate-500">Accessories:</span> {d.accessories_received || 'None'}</div>
                </div>
              </div>

              {/* Maintenance History Indicator */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-slate-400 text-[11px] flex items-center gap-1">
                  <Wrench className="w-3.5 h-3.5 text-blue-400" />
                  {deviceRepairs.length} Repair Ticket(s)
                </span>

                {deviceRepairs.length > 0 && (
                  <button
                    onClick={() => onSelectRepair(deviceRepairs[0])}
                    className="text-[11px] text-blue-400 hover:text-blue-300 font-semibold cursor-pointer"
                  >
                    View Latest Repair →
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
