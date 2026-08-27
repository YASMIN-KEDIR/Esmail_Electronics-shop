import React, { useState } from 'react';
import { DEVICE_CATEGORIES, REPAIR_PRIORITIES, DEMO_USERS } from '../constants';
import { useAuth } from '../context/AuthContext';
import { X, Plus, Wrench, Tv, CheckCircle, ArrowRight, UserPlus } from 'lucide-react';

export const NewRepairModal = ({ isOpen, onClose, customers, onRepairCreated, onCreateCustomer }) => {
  const { currentUser, notify } = useAuth();

  const [step, setStep] = useState(1);
  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || '');
  const [showQuickCustomer, setShowQuickCustomer] = useState(false);

  // New customer inline form
  const [newCustName, setNewCustName] = useState('');
  const [newCustPhone, setNewCustPhone] = useState('');

  // Device Form
  const [category, setCategory] = useState('tv');
  const [brand, setBrand] = useState('Samsung');
  const [model, setModel] = useState('');
  const [serialNo, setSerialNo] = useState('');
  const [color, setColor] = useState('Black');
  const [conditionNotes, setConditionNotes] = useState('No external screen crack, normal wear');
  const [accessories, setAccessories] = useState('Remote Control, Power Cable');
  const [complaint, setComplaint] = useState('');
  const [priority, setPriority] = useState('NORMAL');
  const [technicianId, setTechnicianId] = useState(3);
  const [estimatedLabor, setEstimatedLabor] = useState(300);

  if (!isOpen) return null;

  const handleQuickAddCustomer = async (e) => {
    e.preventDefault();
    if (!newCustName || !newCustPhone) return;
    const created = await onCreateCustomer({
      name: newCustName,
      phone: newCustPhone,
      address: 'Addis Ababa'
    });
    setSelectedCustomerId(created.id);
    setShowQuickCustomer(false);
    setNewCustName('');
    setNewCustPhone('');
    notify(`Customer ${created.name} registered successfully!`);
  };

  const handleSubmitRepair = async (e) => {
    e.preventDefault();
    if (!complaint) {
      notify('Please describe the customer reported problem.', 'error');
      return;
    }

    const techUser = DEMO_USERS.find(u => u.id === Number(technicianId)) || DEMO_USERS[2];

    const repairPayload = {
      customer_id: Number(selectedCustomerId),
      device: {
        category,
        brand,
        model: model || 'Standard Model',
        serial_no: serialNo || 'SN-UNKNOWN',
        color,
        condition_notes: conditionNotes,
        accessories_received: accessories,
        complaint
      },
      priority,
      technician_id: techUser.id,
      technician_name: techUser.name,
      estimated_labor: Number(estimatedLabor) || 300,
      created_by: currentUser.name,
      complaint
    };

    await onRepairCreated(repairPayload);
    notify(`Repair job registered successfully!`);
    onClose();
  };

  const selectedCategoryObj = DEVICE_CATEGORIES.find(c => c.id === category) || DEVICE_CATEGORIES[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="p-4 sm:px-6 bg-slate-800/80 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">Intake Electronic Device for Repair</h2>
              <p className="text-xs text-slate-400">Step {step} of 2: {step === 1 ? 'Customer & Device Selection' : 'Diagnosis & Assignment'}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Wizard */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          {step === 1 ? (
            <>
              {/* Step 1: Customer Selection */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Customer Owner
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowQuickCustomer(!showQuickCustomer)}
                    className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1 cursor-pointer"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    {showQuickCustomer ? 'Select Existing Customer' : '+ Add New Customer'}
                  </button>
                </div>

                {showQuickCustomer ? (
                  <div className="p-3.5 bg-slate-800/80 border border-blue-500/30 rounded-xl space-y-3">
                    <p className="text-xs font-semibold text-blue-300">Quick Register New Customer</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] text-slate-400">Full Name</label>
                        <input
                          type="text"
                          placeholder="e.g. Abebe Kebede"
                          value={newCustName}
                          onChange={(e) => setNewCustName(e.target.value)}
                          className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] text-slate-400">Phone Number</label>
                        <input
                          type="text"
                          placeholder="e.g. +251 91 123 4567"
                          value={newCustPhone}
                          onChange={(e) => setNewCustPhone(e.target.value)}
                          className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleQuickAddCustomer}
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      Save & Select Customer
                    </button>
                  </div>
                ) : (
                  <select
                    value={selectedCustomerId}
                    onChange={(e) => setSelectedCustomerId(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    {customers.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.customer_no} — {c.name} ({c.phone})
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Electronic Device Category */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 block">
                  Electronic Device Category
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {DEVICE_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setCategory(cat.id);
                        if (cat.popularBrands?.[0]) setBrand(cat.popularBrands[0]);
                      }}
                      className={`p-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                        category === cat.id
                          ? 'bg-blue-600/20 border-blue-500 text-blue-300 font-semibold shadow-sm'
                          : 'bg-slate-800/60 border-slate-700/60 text-slate-400 hover:border-slate-600 hover:text-slate-200'
                      }`}
                    >
                      <div className="truncate font-medium">{cat.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Brand & Model */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-400">Brand</label>
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="e.g. Samsung / Strong / HP"
                    className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                  {selectedCategoryObj.popularBrands && (
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {selectedCategoryObj.popularBrands.map(b => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBrand(b)}
                          className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 border border-slate-700 cursor-pointer"
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-400">Model Number / Specs</label>
                  <input
                    type="text"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    placeholder="e.g. UA55AU7000 / SRT-4922"
                    className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-400">Serial No / Chassis ID</label>
                  <input
                    type="text"
                    value={serialNo}
                    onChange={(e) => setSerialNo(e.target.value)}
                    placeholder="e.g. SN-882319-X"
                    className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Physical Condition & Accessories */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-400">Physical Condition at Intake</label>
                  <input
                    type="text"
                    value={conditionNotes}
                    onChange={(e) => setConditionNotes(e.target.value)}
                    placeholder="e.g. Minor scratches, no screen crack"
                    className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-400">Accessories Received with Device</label>
                  <input
                    type="text"
                    value={accessories}
                    onChange={(e) => setAccessories(e.target.value)}
                    placeholder="e.g. Remote, Power Adapter, HDMI Cable"
                    className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Step 2: Complaint, Priority & Tech Assignment */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1 block">
                  Customer Reported Problem / Defect Complaint *
                </label>
                <textarea
                  rows={3}
                  value={complaint}
                  onChange={(e) => setComplaint(e.target.value)}
                  placeholder="e.g. TV turns on with audio but no backlight display; or receiver has no signal on all satellite channels..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Priority */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 block">
                  Repair Priority Level
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {Object.entries(REPAIR_PRIORITIES).map(([key, item]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPriority(key)}
                      className={`p-2.5 rounded-xl border text-center text-xs font-semibold transition-all cursor-pointer ${
                        priority === key
                          ? 'border-blue-500 bg-blue-600/20 text-white ring-1 ring-blue-500'
                          : 'border-slate-700 bg-slate-800/60 text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Technician & Initial Labor Fee */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-400">Assigned Technician</label>
                  <select
                    value={technicianId}
                    onChange={(e) => setTechnicianId(e.target.value)}
                    className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    {DEMO_USERS.filter(u => u.role === 'TECHNICIAN' || u.role === 'OWNER').map(tech => (
                      <option key={tech.id} value={tech.id}>
                        {tech.name} ({tech.role})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-400">Initial Estimated Labor Fee (ETB)</label>
                  <input
                    type="number"
                    value={estimatedLabor}
                    onChange={(e) => setEstimatedLabor(e.target.value)}
                    className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Summary Card */}
              <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/60 text-xs space-y-1">
                <div className="text-slate-400 font-medium">Device Intake Summary:</div>
                <div className="text-slate-200 font-semibold">{brand} {model || category.toUpperCase()} ({category})</div>
                <div className="text-slate-400">Accessories: <span className="text-slate-300">{accessories || 'None'}</span></div>
              </div>
            </>
          )}
        </div>

        {/* Footer Controls */}
        <div className="p-4 bg-slate-800 border-t border-slate-700 flex items-center justify-between">
          {step === 2 ? (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-slate-700 transition-colors cursor-pointer"
            >
              Back
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:bg-slate-700/60 transition-colors cursor-pointer"
            >
              Cancel
            </button>
          )}

          {step === 1 ? (
            <button
              type="button"
              onClick={() => setStep(2)}
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/20 active:scale-95 transition-all cursor-pointer"
            >
              <span>Next: Problem & Technician</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmitRepair}
              className="flex items-center gap-2 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-lg shadow-blue-600/30 active:scale-95 transition-all cursor-pointer"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Create Repair Ticket</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
