import React from 'react';
import { Printer, X, CheckCircle2, ShieldCheck, Wrench, Calendar, DollarSign } from 'lucide-react';

export const PrintReceiptModal = ({ isOpen, onClose, data, type = 'repair' }) => {
  if (!isOpen || !data) return null;

  const handlePrint = () => {
    window.print();
  };

  const isRepair = type === 'repair';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm no-print-backdrop">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Controls (Not printed) */}
        <div className="p-4 bg-slate-800 border-b border-slate-700 flex items-center justify-between no-print">
          <div className="flex items-center gap-2">
            <Printer className="w-5 h-5 text-blue-400" />
            <h3 className="font-bold text-slate-100 text-sm">
              {isRepair ? `Repair Job Invoice & Warranty Receipt` : `Sales Invoice & Receipt`}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold shadow-md active:scale-95 transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Receipt</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-700/60 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Area (Styled for both dark screen and white paper print) */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 bg-white text-slate-900" id="printable-receipt">
          
          {/* Shop Header */}
          <div className="border-b-2 border-slate-800 pb-6 text-center">
            <div className="flex items-center justify-center gap-2 text-2xl font-black tracking-tight text-slate-900 uppercase">
              <Wrench className="w-6 h-6 text-blue-600 inline" />
              Esmail Electronics
            </div>
            <p className="text-xs text-slate-600 font-semibold mt-1">
              Smart TVs • Laptops • Phones • Satellite Decoders • Spare Parts • Certified Device Repairs
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              Bole Road (Near Edna Mall), Addis Ababa, Ethiopia • Tel: +251 91 122 3344 / +251 11 654 3210
            </p>
          </div>

          {/* Document Reference Info */}
          <div className="grid grid-cols-2 gap-4 py-4 border-b border-slate-200 text-xs">
            <div>
              <p className="text-slate-500 font-medium uppercase text-[10px]">Document / Reference</p>
              <p className="font-mono font-bold text-sm text-slate-900 mt-0.5">
                {isRepair ? data.repair_no : data.invoice_no}
              </p>
              <p className="text-slate-600 mt-1">
                Date: <span className="font-semibold text-slate-800">{isRepair ? data.received_date : data.created_at}</span>
              </p>
              {isRepair && (
                <p className="text-slate-600">
                  Technician: <span className="font-semibold text-slate-800">{data.technician_name || 'Yonas Tadesse'}</span>
                </p>
              )}
            </div>

            <div className="text-right">
              <p className="text-slate-500 font-medium uppercase text-[10px]">Customer Details</p>
              <p className="font-bold text-slate-900 text-sm mt-0.5">
                {data.customer_name || data.customer?.name || 'Walk-in Customer'}
              </p>
              <p className="text-slate-600 mt-1">
                {data.customer_phone || data.customer?.phone || '+251 91 123 4567'}
              </p>
              <p className="text-slate-500 text-[11px]">Addis Ababa</p>
            </div>
          </div>

          {/* Electronic Device Specs (if Repair) */}
          {isRepair && data.device && (
            <div className="my-4 p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
              <div className="font-bold text-slate-800 uppercase text-[11px] mb-1 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-600" />
                Electronic Device Specifications
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-slate-700">
                <div><span className="text-slate-500">Category:</span> <span className="font-semibold capitalize">{data.device.category}</span></div>
                <div><span className="text-slate-500">Brand:</span> <span className="font-semibold">{data.device.brand}</span></div>
                <div><span className="text-slate-500">Model:</span> <span className="font-semibold">{data.device.model}</span></div>
                <div><span className="text-slate-500">Serial:</span> <span className="font-semibold">{data.device.serial_no || 'N/A'}</span></div>
              </div>
              {data.device.accessories_received && (
                <div className="mt-2 text-[11px] text-slate-600 border-t border-slate-200 pt-1.5">
                  <span className="text-slate-500">Accessories Received:</span> {data.device.accessories_received}
                </div>
              )}
            </div>
          )}

          {/* Itemized Table */}
          <div className="my-4">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-800 text-slate-600 text-[10px] uppercase font-bold">
                  <th className="py-2">Description / Component</th>
                  <th className="py-2 text-center">Qty</th>
                  <th className="py-2 text-right">Unit Price</th>
                  <th className="py-2 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                {isRepair ? (
                  <>
                    {/* Spare Parts */}
                    {data.parts_used?.map((part, idx) => (
                      <tr key={idx}>
                        <td className="py-2 font-medium">{part.name} (Spare Part)</td>
                        <td className="py-2 text-center">{part.quantity}</td>
                        <td className="py-2 text-right">{part.unit_price?.toLocaleString()} ETB</td>
                        <td className="py-2 text-right font-semibold">{part.subtotal?.toLocaleString()} ETB</td>
                      </tr>
                    ))}

                    {/* Labor Charge */}
                    <tr>
                      <td className="py-2 font-medium">Professional Electronic Diagnostic & Labor Service</td>
                      <td className="py-2 text-center">1</td>
                      <td className="py-2 text-right">{(data.diagnosis?.labor_cost || 0)?.toLocaleString()} ETB</td>
                      <td className="py-2 text-right font-semibold">{(data.diagnosis?.labor_cost || 0)?.toLocaleString()} ETB</td>
                    </tr>
                  </>
                ) : (
                  data.items?.map((item, idx) => (
                    <tr key={idx}>
                      <td className="py-2 font-medium">{item.name}</td>
                      <td className="py-2 text-center">{item.quantity}</td>
                      <td className="py-2 text-right">{item.unit_price?.toLocaleString()} ETB</td>
                      <td className="py-2 text-right font-semibold">{item.total?.toLocaleString()} ETB</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Financial Calculation Summary */}
          <div className="border-t-2 border-slate-800 pt-3 flex justify-end">
            <div className="w-64 space-y-1.5 text-xs text-slate-700">
              {isRepair ? (
                <>
                  <div className="flex justify-between">
                    <span>Parts Subtotal:</span>
                    <span className="font-medium">{(data.diagnosis?.parts_cost || 0).toLocaleString()} ETB</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Labor Service:</span>
                    <span className="font-medium">{(data.diagnosis?.labor_cost || 0).toLocaleString()} ETB</span>
                  </div>
                  {data.diagnosis?.discount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-medium">
                      <span>Discount:</span>
                      <span>-{(data.diagnosis.discount).toLocaleString()} ETB</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-bold border-t border-slate-300 pt-1 text-slate-900">
                    <span>Grand Total:</span>
                    <span>{(data.diagnosis?.total_cost || 0).toLocaleString()} ETB</span>
                  </div>
                  <div className="flex justify-between text-xs text-blue-700 font-semibold">
                    <span>Paid Amount:</span>
                    <span>{(data.paid_amount || 0).toLocaleString()} ETB</span>
                  </div>
                  {Math.max(0, (data.diagnosis?.total_cost || 0) - (data.paid_amount || 0)) > 0 && (
                    <div className="flex justify-between text-xs text-rose-600 font-bold border-t border-dashed border-slate-300 pt-1">
                      <span>Balance Due:</span>
                      <span>{(Math.max(0, (data.diagnosis?.total_cost || 0) - (data.paid_amount || 0))).toLocaleString()} ETB</span>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="font-medium">{(data.subtotal || 0).toLocaleString()} ETB</span>
                  </div>
                  {data.discount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-medium">
                      <span>Discount:</span>
                      <span>-{(data.discount).toLocaleString()} ETB</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-bold border-t border-slate-300 pt-1 text-slate-900">
                    <span>Total Paid ({data.payment_method || 'CASH'}):</span>
                    <span>{(data.total || 0).toLocaleString()} ETB</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Warranty Terms & Conditions */}
          <div className="mt-6 pt-4 border-t border-slate-200 text-[10px] text-slate-500 space-y-1">
            <div className="flex items-center gap-1 font-bold text-slate-700 uppercase">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Warranty Policy ({data.warranty_days || 30} Days Guarantee)
            </div>
            <p>1. Repair service warranty covers replaced spare parts and related workmanship for {data.warranty_days || 30} days.</p>
            <p>2. Warranty is void if the electronic device experiences external physical damage, liquid ingress, or unauthorized opening.</p>
            <p>3. Please present this original receipt upon collecting or claiming warranty service on this device.</p>
          </div>

          {/* Signatures */}
          <div className="mt-8 pt-4 grid grid-cols-2 gap-8 text-center text-xs text-slate-600 border-t border-dashed border-slate-300">
            <div>
              <div className="border-b border-slate-400 pb-1 mb-1 font-mono text-[11px]">
                {isRepair ? (data.delivered_by || 'Sara Bekele') : (data.employee_name || 'Blen Haile')}
              </div>
              <p className="text-[10px] text-slate-400 uppercase font-semibold">Authorized Shop Signature</p>
            </div>
            <div>
              <div className="border-b border-slate-400 pb-1 mb-1 font-mono text-[11px] text-slate-400 italic">
                (Customer Signature)
              </div>
              <p className="text-[10px] text-slate-400 uppercase font-semibold">Customer Acceptance</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
