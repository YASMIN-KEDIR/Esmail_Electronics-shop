import React, { useState } from 'react';
import { Search, UserPlus, Phone, MapPin, Wrench, ShoppingBag, Tv, DollarSign } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';

export const CustomersPage = ({ customers, repairs, devices, onOpenNewCustomer, onSelectRepair }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || null);

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phone.includes(searchTerm) ||
    c.customer_no.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeCustomer = customers.find(c => c.id === selectedCustomerId) || filteredCustomers[0];
  const customerRepairs = activeCustomer ? repairs.filter(r => r.customer_id === activeCustomer.id) : [];
  const customerDevices = activeCustomer ? devices.filter(d => d.customer_id === activeCustomer.id) : [];

  return (
    <div className="space-y-5">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-blue-400" />
            Customer Management
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Profiles, linked electronic devices, repeat repair history, and balance tracking
          </p>
        </div>

        <button
          onClick={onOpenNewCustomer}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-blue-600/20 active:scale-95 transition-all cursor-pointer self-start sm:self-auto"
        >
          <UserPlus className="w-4 h-4" />
          <span>New Customer</span>
        </button>
      </div>

      {/* Main Grid: Customer List + Customer Detail Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT 5 COLS: CUSTOMER DIRECTORY */}
        <div className="lg:col-span-5 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search customer name, phone, or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900/80 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="space-y-2 max-h-[70vh] overflow-y-auto pr-1">
            {filteredCustomers.map(c => {
              const isSelected = activeCustomer?.id === c.id;
              const repCount = repairs.filter(r => r.customer_id === c.id).length;
              return (
                <div
                  key={c.id}
                  onClick={() => setSelectedCustomerId(c.id)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-blue-600/20 border-blue-500 text-white shadow-md'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40 text-slate-300'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className="font-mono text-[11px] text-blue-400 font-semibold">{c.customer_no}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 font-medium">
                      {repCount} Repairs
                    </span>
                  </div>
                  <h4 className="font-bold text-xs text-slate-100 mt-1">{c.name}</h4>
                  <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-1">
                    <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-slate-500" />{c.phone}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-slate-500" />{c.address || 'Addis Ababa'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT 7 COLS: ACTIVE CUSTOMER DETAILS & REPAIR HISTORY */}
        <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 backdrop-blur-md space-y-6">
          {activeCustomer ? (
            <>
              {/* Customer Profile Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-slate-100">{activeCustomer.name}</h2>
                    <span className="font-mono text-xs text-blue-400 font-bold px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20">
                      {activeCustomer.customer_no}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    {activeCustomer.phone} • {activeCustomer.email || 'No email provided'} • {activeCustomer.address}
                  </p>
                </div>

                <div className="text-right sm:self-center">
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">Total Revenue</div>
                  <div className="text-sm font-bold text-emerald-400">
                    {(activeCustomer.total_spent || 0).toLocaleString()} ETB
                  </div>
                </div>
              </div>

              {/* Linked Electronic Devices */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-1.5">
                  <Tv className="w-4 h-4 text-blue-400" />
                  Registered Electronic Devices ({customerDevices.length})
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {customerDevices.length > 0 ? (
                    customerDevices.map(d => (
                      <div key={d.id} className="p-3 bg-slate-800/50 rounded-xl border border-slate-800 text-xs">
                        <div className="font-bold text-slate-200">{d.brand} {d.model}</div>
                        <div className="text-[11px] text-slate-400 capitalize mt-0.5">Category: {d.category}</div>
                        <div className="text-[10px] font-mono text-slate-500 mt-1">Serial: {d.serial_no || 'N/A'}</div>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-2 p-4 text-center text-xs text-slate-500 bg-slate-800/20 rounded-xl">
                      No standalone devices registered yet. Devices intake on repair creation.
                    </div>
                  )}
                </div>
              </div>

              {/* Customer Repair History */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-1.5">
                  <Wrench className="w-4 h-4 text-amber-400" />
                  Complete Repair History ({customerRepairs.length})
                </h3>

                <div className="space-y-2.5">
                  {customerRepairs.length > 0 ? (
                    customerRepairs.map(r => (
                      <div
                        key={r.id}
                        onClick={() => onSelectRepair(r)}
                        className="p-3.5 bg-slate-800/40 hover:bg-slate-800/70 border border-slate-800 rounded-xl transition-all cursor-pointer flex items-center justify-between gap-3 text-xs"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-slate-200">{r.repair_no}</span>
                            <StatusBadge status={r.status} />
                          </div>
                          <p className="text-slate-300 font-medium mt-1">
                            {r.device?.brand} {r.device?.model}
                          </p>
                          <p className="text-[11px] text-slate-500 line-clamp-1">{r.device?.complaint}</p>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="font-bold text-slate-200">
                            {(r.diagnosis?.total_cost || 0).toLocaleString()} ETB
                          </div>
                          <div className="text-[10px] text-slate-400">{r.received_date}</div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-6 text-center text-xs text-slate-500 bg-slate-800/20 rounded-xl">
                      No repair jobs on record for this customer.
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="p-12 text-center text-slate-500 text-xs">
              Select a customer from the left to view details and history.
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
