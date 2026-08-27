import React, { useState } from 'react';
import { Receipt, Search, Printer, DollarSign, ArrowUpRight, ShoppingBag } from 'lucide-react';

export const SalesPage = ({ sales, onOpenReceipt }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSales = sales.filter(s =>
    s.invoice_no.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (s.customer_name && s.customer_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (s.payment_method && s.payment_method.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const totalRevenue = sales.reduce((acc, s) => acc + Number(s.total || 0), 0);

  return (
    <div className="space-y-5">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Receipt className="w-5 h-5 text-emerald-400" />
            Retail Sales & Invoices
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Completed counter transactions, customer receipts, and revenue logs
          </p>
        </div>

        <div className="bg-emerald-950/40 border border-emerald-500/30 px-4 py-2 rounded-xl text-right self-start sm:self-auto">
          <div className="text-[10px] text-emerald-400 uppercase font-semibold">Total Sales Revenue</div>
          <div className="text-sm font-bold text-slate-100">{totalRevenue.toLocaleString()} ETB</div>
        </div>
      </div>

      {/* Search */}
      <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl backdrop-blur-sm">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by invoice no, customer name, payment method..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800/80 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Invoices Table */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead className="bg-slate-800/70 text-slate-400 text-[10px] uppercase font-semibold">
              <tr>
                <th className="p-4">Invoice No</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Items Sold</th>
                <th className="p-4">Payment Method</th>
                <th className="p-4">Date / Staff</th>
                <th className="p-4 text-right">Total</th>
                <th className="p-4 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {filteredSales.map(s => (
                <tr key={s.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-4 font-mono font-bold text-slate-100">
                    {s.invoice_no}
                  </td>

                  <td className="p-4 font-semibold text-slate-200">
                    {s.customer_name || 'Walk-in Customer'}
                  </td>

                  <td className="p-4">
                    <div className="text-xs text-slate-300">
                      {s.items?.map(i => `${i.quantity}x ${i.name}`).join(', ') || 'Various items'}
                    </div>
                  </td>

                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
                      {s.payment_method}
                    </span>
                  </td>

                  <td className="p-4 text-slate-400">
                    <div>{s.created_at}</div>
                    <div className="text-[10px] text-slate-500">Staff: {s.employee_name || 'Blen Haile'}</div>
                  </td>

                  <td className="p-4 text-right font-bold text-emerald-400 text-sm">
                    {s.total?.toLocaleString()} ETB
                  </td>

                  <td className="p-4 text-right">
                    <button
                      onClick={() => onOpenReceipt(s, 'sale')}
                      className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors cursor-pointer"
                      title="Print Customer Receipt"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
