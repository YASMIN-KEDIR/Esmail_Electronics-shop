import React, { useState } from 'react';
import { REPAIR_STATUSES, PAYMENT_METHODS } from '../constants';
import { StatusBadge } from './StatusBadge';
import { PriorityBadge } from './PriorityBadge';
import { useAuth } from '../context/AuthContext';
import { 
  X, 
  Wrench, 
  Printer, 
  DollarSign, 
  Plus, 
  Package, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Send, 
  ShieldCheck,
  UserCheck
} from 'lucide-react';

export const RepairDetailModal = ({ 
  isOpen, 
  onClose, 
  repair, 
  products = [], 
  onUpdateStatus, 
  onUpdateDiagnosis, 
  onAddPart, 
  onProcessPayment, 
  onDeliverDevice,
  onOpenReceipt 
}) => {
  const { currentUser, notify } = useAuth();

  // Active sub-tab in detail view
  const [activeTab, setActiveTab] = useState('diagnosis'); // diagnosis | parts | payments | activities

  // Diagnosis State
  const [problemFound, setProblemFound] = useState('');
  const [rootCause, setRootCause] = useState('');
  const [solution, setSolution] = useState('');
  const [laborCost, setLaborCost] = useState(300);
  const [discount, setDiscount] = useState(0);

  // Spare Part Adding
  const [selectedPartId, setSelectedPartId] = useState('');
  const [partQty, setPartQty] = useState(1);

  // Payment Recording
  const [payAmount, setPayAmount] = useState('');
  const [payMethod, setPayMethod] = useState('CASH');

  // Status Note
  const [statusNote, setStatusNote] = useState('');

  // Delivery Notes
  const [deliveryNotes, setDeliveryNotes] = useState('Customer confirmed device is functioning properly.');

  // Sync state when repair changes
  React.useEffect(() => {
    if (repair) {
      setProblemFound(repair.diagnosis?.problem_found || '');
      setRootCause(repair.diagnosis?.root_cause || '');
      setSolution(repair.diagnosis?.recommended_solution || '');
      setLaborCost(repair.diagnosis?.labor_cost || 300);
      setDiscount(repair.diagnosis?.discount || 0);
    }
  }, [repair]);

  if (!isOpen || !repair) return null;

  const handleSaveDiagnosis = async (e) => {
    e.preventDefault();
    await onUpdateDiagnosis(repair.id, {
      problem_found: problemFound,
      root_cause: rootCause,
      recommended_solution: solution,
      labor_cost: Number(laborCost),
      discount: Number(discount)
    }, currentUser.name);
    notify('Diagnostic findings and cost calculation saved.');
  };

  const handleAddSparePart = async (e) => {
    e.preventDefault();
    const prod = products.find(p => p.id === Number(selectedPartId));
    if (!prod) return;

    if (prod.stock_quantity < partQty) {
      notify(`Only ${prod.stock_quantity} units available in stock.`, 'error');
      return;
    }

    await onAddPart(repair.id, prod, Number(partQty), currentUser.name);
    notify(`Added ${prod.name} (Qty: ${partQty}) to repair job.`);
    setPartQty(1);
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!payAmount || Number(payAmount) <= 0) return;
    await onProcessPayment(repair.id, Number(payAmount), payMethod, currentUser.name);
    notify(`Payment of ${payAmount} ETB recorded.`);
    setPayAmount('');
  };

  const handleStatusChange = async (newStatus) => {
    await onUpdateStatus(repair.id, newStatus, statusNote || `Status set to ${newStatus}`, currentUser.name);
    setStatusNote('');
    notify(`Status updated to ${newStatus}`);
  };

  const handleDelivery = async () => {
    const totalCost = Number(repair.diagnosis?.total_cost) || 0;
    const paid = Number(repair.paid_amount) || 0;
    if (paid < totalCost) {
      const confirmCredit = window.confirm(`There is an unpaid balance of ${totalCost - paid} ETB. Proceed with delivery on credit?`);
      if (!confirmCredit) return;
    }
    await onDeliverDevice(repair.id, currentUser.name, deliveryNotes);
    notify('Device successfully marked as Delivered!');
  };

  const totalCost = Number(repair.diagnosis?.total_cost) || 0;
  const paidAmount = Number(repair.paid_amount) || 0;
  const balanceDue = Math.max(0, totalCost - paidAmount);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[94vh]">
        
        {/* Header */}
        <div className="p-4 sm:px-6 bg-slate-800 border-b border-slate-700 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-mono font-bold text-sm">
              REP
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-slate-100 font-mono">{repair.repair_no}</h2>
                <StatusBadge status={repair.status} />
                <PriorityBadge priority={repair.priority} />
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Customer: <span className="text-slate-200 font-semibold">{repair.customer?.name || 'Customer'}</span> • Received: {repair.received_date} • Tech: <span className="text-blue-400">{repair.technician_name}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onOpenReceipt(repair, 'repair')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-semibold shadow-sm transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-blue-400" />
              <span>Print Invoice</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Device Snapshot Banner */}
        <div className="bg-slate-950/60 px-6 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-4">
            <div>
              <span className="text-slate-500">Device:</span>{' '}
              <span className="font-semibold text-slate-200">{repair.device?.brand} {repair.device?.model} ({repair.device?.category})</span>
            </div>
            <div>
              <span className="text-slate-500">Accessories:</span>{' '}
              <span className="text-slate-300">{repair.device?.accessories_received || 'None'}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-slate-500 text-[10px] uppercase">Total Cost:</span>{' '}
              <span className="font-bold text-slate-100">{totalCost.toLocaleString()} ETB</span>
            </div>
            <div className="text-right">
              <span className="text-slate-500 text-[10px] uppercase">Balance Due:</span>{' '}
              <span className={`font-bold ${balanceDue > 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
                {balanceDue.toLocaleString()} ETB
              </span>
            </div>
          </div>
        </div>

        {/* Sub-Navigation Tabs */}
        <div className="px-6 bg-slate-800/40 border-b border-slate-800 flex gap-4 text-xs font-medium">
          {[
            { id: 'diagnosis', label: 'Diagnosis & Cost', icon: Wrench },
            { id: 'parts', label: `Parts Used (${repair.parts_used?.length || 0})`, icon: Package },
            { id: 'payments', label: `Payments (${paidAmount}/${totalCost} ETB)`, icon: DollarSign },
            { id: 'workflow', label: 'Status & Workflow', icon: Clock }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 flex items-center gap-1.5 border-b-2 font-semibold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* TAB 1: DIAGNOSIS & COST */}
          {activeTab === 'diagnosis' && (
            <div className="space-y-4">
              <div className="p-3 bg-blue-900/10 border border-blue-500/20 rounded-xl text-xs text-blue-300">
                <span className="font-bold">Customer Reported Complaint:</span> "{repair.device?.complaint || 'No complaint notes'}"
              </div>

              <form onSubmit={handleSaveDiagnosis} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Problem Found / Diagnosis
                    </label>
                    <textarea
                      rows={3}
                      value={problemFound}
                      onChange={(e) => setProblemFound(e.target.value)}
                      placeholder="e.g. Backlight LED array blown due to degraded diodes..."
                      className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Recommended Solution / Work Done
                    </label>
                    <textarea
                      rows={3}
                      value={solution}
                      onChange={(e) => setSolution(e.target.value)}
                      placeholder="e.g. Replaced LED backlight strip set and reapplied thermal tape..."
                      className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                  <div>
                    <label className="text-xs font-medium text-slate-400">Labor Service Fee (ETB)</label>
                    <input
                      type="number"
                      value={laborCost}
                      onChange={(e) => setLaborCost(e.target.value)}
                      className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-400">Discount (ETB)</label>
                    <input
                      type="number"
                      value={discount}
                      onChange={(e) => setDiscount(e.target.value)}
                      className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-400">Parts Subtotal</label>
                    <div className="mt-1 px-3 py-1.5 bg-slate-900/60 border border-slate-800 rounded-lg text-xs font-bold text-slate-300">
                      {(repair.diagnosis?.parts_cost || 0).toLocaleString()} ETB
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold shadow-md active:scale-95 transition-all cursor-pointer"
                  >
                    Save Diagnosis & Pricing
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 2: SPARE PARTS USAGE */}
          {activeTab === 'parts' && (
            <div className="space-y-4">
              <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
                  Add Electronic Spare Part from Shop Stock
                </h4>
                <form onSubmit={handleAddSparePart} className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
                  <div className="sm:col-span-2">
                    <label className="text-[11px] text-slate-400">Select Part / Component</label>
                    <select
                      value={selectedPartId}
                      onChange={(e) => setSelectedPartId(e.target.value)}
                      className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                    >
                      {products.map(p => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.price} ETB — Stock: {p.stock_quantity})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] text-slate-400">Quantity</label>
                    <input
                      type="number"
                      min={1}
                      value={partQty}
                      onChange={(e) => setPartQty(e.target.value)}
                      className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold shadow-md active:scale-95 transition-all cursor-pointer"
                  >
                    + Allocate Part
                  </button>
                </form>
              </div>

              {/* Allocated Parts Table */}
              <div className="border border-slate-800 rounded-xl overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-800/80 text-slate-400 text-[10px] uppercase">
                    <tr>
                      <th className="p-3">Spare Part Name</th>
                      <th className="p-3 text-center">Qty</th>
                      <th className="p-3 text-right">Unit Price</th>
                      <th className="p-3 text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    {repair.parts_used?.length > 0 ? (
                      repair.parts_used.map((part, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/40">
                          <td className="p-3 font-medium text-slate-100">{part.name}</td>
                          <td className="p-3 text-center">{part.quantity}</td>
                          <td className="p-3 text-right">{part.unit_price?.toLocaleString()} ETB</td>
                          <td className="p-3 text-right font-bold text-emerald-400">{part.subtotal?.toLocaleString()} ETB</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="p-4 text-center text-slate-500">
                          No spare parts allocated yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: PAYMENTS & FINANCIALS */}
          {activeTab === 'payments' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700/60">
                  <p className="text-xs text-slate-400">Total Repair Bill</p>
                  <p className="text-xl font-bold text-slate-100 mt-1">{totalCost.toLocaleString()} ETB</p>
                </div>
                <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700/60">
                  <p className="text-xs text-slate-400">Paid Amount</p>
                  <p className="text-xl font-bold text-emerald-400 mt-1">{paidAmount.toLocaleString()} ETB</p>
                </div>
                <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700/60">
                  <p className="text-xs text-slate-400">Outstanding Balance</p>
                  <p className={`text-xl font-bold mt-1 ${balanceDue > 0 ? 'text-amber-400' : 'text-slate-400'}`}>
                    {balanceDue.toLocaleString()} ETB
                  </p>
                </div>
              </div>

              {/* Record Payment Form */}
              <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
                  Record Repair Payment
                </h4>
                <form onSubmit={handlePayment} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                  <div>
                    <label className="text-[11px] text-slate-400">Amount (ETB)</label>
                    <input
                      type="number"
                      placeholder={`Max: ${balanceDue || totalCost}`}
                      value={payAmount}
                      onChange={(e) => setPayAmount(e.target.value)}
                      className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-slate-400">Payment Channel</label>
                    <select
                      value={payMethod}
                      onChange={(e) => setPayMethod(e.target.value)}
                      className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                    >
                      {PAYMENT_METHODS.map(m => (
                        <option key={m.id} value={m.id}>{m.name}</option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-lg text-xs font-semibold shadow-md active:scale-95 transition-all cursor-pointer"
                  >
                    Receive Payment
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 4: WORKFLOW & STATUS ENGINE */}
          {activeTab === 'workflow' && (
            <div className="space-y-5">
              {/* Quick Status Buttons */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 block">
                  Advance Repair Workflow Status
                </label>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(REPAIR_STATUSES).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => handleStatusChange(st)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border cursor-pointer ${
                        repair.status === st
                          ? 'bg-blue-600 text-white border-blue-500 shadow-md ring-2 ring-blue-400/30'
                          : 'bg-slate-800/80 text-slate-400 border-slate-700 hover:bg-slate-700 hover:text-slate-200'
                      }`}
                    >
                      {REPAIR_STATUSES[st]?.label || st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Delivery Action Banner */}
              {repair.status === 'READY_FOR_PICKUP' && (
                <div className="p-4 bg-teal-950/40 border border-teal-500/40 rounded-xl space-y-3">
                  <div className="flex items-center gap-2 text-teal-300 font-bold text-xs">
                    <UserCheck className="w-4 h-4" />
                    Device Ready for Delivery & Pickup
                  </div>
                  <input
                    type="text"
                    value={deliveryNotes}
                    onChange={(e) => setDeliveryNotes(e.target.value)}
                    placeholder="Recipient confirmation notes..."
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-teal-500"
                  />
                  <button
                    type="button"
                    onClick={handleDelivery}
                    className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-lg text-xs font-semibold shadow-md active:scale-95 transition-all cursor-pointer"
                  >
                    Confirm Device Delivery to Customer
                  </button>
                </div>
              )}

              {/* Activity Audit Log */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Audit History & Activity Feed
                </h4>
                <div className="space-y-2 max-h-56 overflow-y-auto pr-2">
                  {repair.activities?.map((act, idx) => (
                    <div key={idx} className="p-2.5 bg-slate-800/40 border border-slate-800 rounded-lg text-xs flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                      <div className="flex-1">
                        <div className="flex justify-between text-[11px] text-slate-400">
                          <span className="font-semibold text-slate-300">{act.user}</span>
                          <span>{act.timestamp}</span>
                        </div>
                        <p className="text-slate-300 mt-0.5">{act.action}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-800 border-t border-slate-700 flex items-center justify-between text-xs">
          <div className="text-slate-400">
            Warranty: <span className="text-emerald-400 font-semibold">{repair.warranty_days || 30} Days</span> ({repair.warranty_end || 'Pending delivery'})
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 font-medium transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
