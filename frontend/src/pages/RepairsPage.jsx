import React, { useState } from 'react';
import { StatusBadge } from '../components/StatusBadge';
import { PriorityBadge } from '../components/PriorityBadge';
import { REPAIR_STATUSES, REPAIR_PRIORITIES } from '../constants';
import { 
  Wrench, 
  Search, 
  Plus, 
  Filter, 
  Printer, 
  Tv, 
  Eye, 
  Calendar, 
  User,
  CheckCircle2
} from 'lucide-react';

export const RepairsPage = ({ 
  repairs, 
  customers, 
  onSelectRepair, 
  onOpenNewRepair, 
  onOpenReceipt 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');

  const filteredRepairs = repairs.filter(r => {
    const customer = customers.find(c => c.id === r.customer_id) || {};
    const matchesSearch = 
      r.repair_no.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (customer.name && customer.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (r.device?.brand && r.device.brand.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (r.device?.model && r.device.model.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'ALL' || r.status === statusFilter;
    const matchesPriority = priorityFilter === 'ALL' || r.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="space-y-5">
      
      {/* Header & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Wrench className="w-5 h-5 text-blue-400" />
            Electronics Repair Jobs
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage electronics diagnosis, spare parts usage, labor costs, and device deliveries
          </p>
        </div>

        <button
          onClick={onOpenNewRepair}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-blue-600/20 active:scale-95 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Intake New Device</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between backdrop-blur-sm">
        
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by REP-XXXX, customer name, brand or model..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800/80 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Status Dropdown Filter */}
        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-800/80 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
          >
            <option value="ALL">All Statuses ({repairs.length})</option>
            {Object.keys(REPAIR_STATUSES).map(st => (
              <option key={st} value={st}>
                {REPAIR_STATUSES[st].label} ({repairs.filter(r => r.status === st).length})
              </option>
            ))}
          </select>

          {/* Priority Filter */}
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="bg-slate-800/80 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
          >
            <option value="ALL">All Priorities</option>
            {Object.keys(REPAIR_PRIORITIES).map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

      </div>

      {/* Repairs Table */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead className="bg-slate-800/70 text-slate-400 text-[10px] uppercase font-semibold tracking-wider">
              <tr>
                <th className="p-4">Repair Number</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Electronic Device</th>
                <th className="p-4">Priority</th>
                <th className="p-4">Status</th>
                <th className="p-4">Cost / Paid</th>
                <th className="p-4">Technician</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {filteredRepairs.length > 0 ? (
                filteredRepairs.map((r) => {
                  const customer = customers.find(c => c.id === r.customer_id) || {};
                  const total = Number(r.diagnosis?.total_cost) || 0;
                  const paid = Number(r.paid_amount) || 0;

                  return (
                    <tr 
                      key={r.id}
                      className="hover:bg-slate-800/40 transition-colors group cursor-pointer"
                      onClick={() => onSelectRepair(r)}
                    >
                      <td className="p-4 font-mono font-bold text-slate-100 group-hover:text-blue-400">
                        {r.repair_no}
                        <div className="text-[10px] text-slate-400 font-sans font-normal mt-0.5">{r.received_date}</div>
                      </td>

                      <td className="p-4">
                        <div className="font-semibold text-slate-200">{customer.name || 'Customer'}</div>
                        <div className="text-[11px] text-slate-400">{customer.phone || 'No phone'}</div>
                      </td>

                      <td className="p-4">
                        <div className="font-medium text-slate-100 flex items-center gap-1.5">
                          <Tv className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                          <span>{r.device?.brand} {r.device?.model}</span>
                        </div>
                        <div className="text-[11px] text-slate-400 capitalize">
                          {r.device?.category} • {r.device?.condition_notes || 'Normal'}
                        </div>
                      </td>

                      <td className="p-4">
                        <PriorityBadge priority={r.priority} />
                      </td>

                      <td className="p-4">
                        <StatusBadge status={r.status} />
                      </td>

                      <td className="p-4">
                        <div className="font-bold text-slate-200">{total.toLocaleString()} ETB</div>
                        <div className={`text-[10px] font-semibold ${paid >= total && total > 0 ? 'text-emerald-400' : paid > 0 ? 'text-amber-400' : 'text-slate-400'}`}>
                          Paid: {paid.toLocaleString()} ETB
                        </div>
                      </td>

                      <td className="p-4">
                        <span className="px-2 py-1 bg-slate-800 rounded text-[11px] text-slate-300 font-medium border border-slate-700">
                          {r.technician_name || 'Unassigned'}
                        </span>
                      </td>

                      <td className="p-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => onOpenReceipt(r, 'repair')}
                            className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-700/60 rounded-lg transition-colors cursor-pointer"
                            title="Print Invoice / Receipt"
                          >
                            <Printer className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onSelectRepair(r)}
                            className="px-2.5 py-1 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 rounded-lg text-xs font-semibold transition-all cursor-pointer"
                          >
                            Manage
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-400">
                    No repair tickets match the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
