import React, { useState } from 'react';
import { Package, Search, Plus, AlertCircle, CheckCircle, Tag, Layers } from 'lucide-react';

export const ProductsPage = ({ products, onOpenNewProduct, onUpdateStock }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('ALL'); // ALL | PARTS | RETAIL | LOW_STOCK

  const filteredProducts = products.filter(p => {
    const matchesSearch = 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase());

    if (filterType === 'PARTS') return matchesSearch && p.is_spare_part;
    if (filterType === 'RETAIL') return matchesSearch && !p.is_spare_part;
    if (filterType === 'LOW_STOCK') return matchesSearch && p.stock_quantity <= p.min_stock;
    return matchesSearch;
  });

  return (
    <div className="space-y-5">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Package className="w-5 h-5 text-emerald-400" />
            Electronic Products & Spare Parts Catalog
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            TV backlights, ICs, capacitors, power adapters, receivers, remotes, and cables
          </p>
        </div>

        <button
          onClick={onOpenNewProduct}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-emerald-600/20 active:scale-95 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Product / Part</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between backdrop-blur-sm">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by part name, SKU, or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800/80 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {[
            { id: 'ALL', label: `All Items (${products.length})` },
            { id: 'PARTS', label: 'Spare Parts' },
            { id: 'RETAIL', label: 'Retail Products' },
            { id: 'LOW_STOCK', label: 'Low Stock Alert', highlight: true }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilterType(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                filterType === f.id
                  ? f.highlight ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead className="bg-slate-800/70 text-slate-400 text-[10px] uppercase font-semibold">
              <tr>
                <th className="p-4">SKU / Item</th>
                <th className="p-4">Category</th>
                <th className="p-4">Type</th>
                <th className="p-4 text-right">Selling Price</th>
                <th className="p-4 text-right">Cost Price</th>
                <th className="p-4 text-center">Stock Level</th>
                <th className="p-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {filteredProducts.map(prod => {
                const isLow = prod.stock_quantity <= prod.min_stock;
                return (
                  <tr key={prod.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-4">
                      <div className="font-mono text-[10px] text-slate-500">{prod.sku}</div>
                      <div className="font-bold text-slate-100 text-xs mt-0.5">{prod.name}</div>
                    </td>

                    <td className="p-4 text-slate-300">
                      {prod.category}
                    </td>

                    <td className="p-4">
                      {prod.is_spare_part ? (
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                          Maintenance Part
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          Retail Sale
                        </span>
                      )}
                    </td>

                    <td className="p-4 text-right font-bold text-slate-100">
                      {prod.price.toLocaleString()} ETB
                    </td>

                    <td className="p-4 text-right text-slate-400">
                      {(prod.cost_price || 0).toLocaleString()} ETB
                    </td>

                    <td className="p-4 text-center">
                      <span className={`inline-flex items-center gap-1 font-bold text-xs px-2.5 py-1 rounded-lg ${
                        prod.stock_quantity <= 0 
                          ? 'bg-rose-950/40 text-rose-400 border border-rose-800' 
                          : isLow 
                          ? 'bg-amber-950/40 text-amber-400 border border-amber-800' 
                          : 'bg-slate-800 text-slate-200'
                      }`}>
                        {prod.stock_quantity} {prod.unit}
                      </span>
                    </td>

                    <td className="p-4 text-right">
                      {isLow ? (
                        <span className="text-[10px] font-bold text-amber-400 flex items-center justify-end gap-1">
                          <AlertCircle className="w-3 h-3" /> Reorder
                        </span>
                      ) : (
                        <span className="text-[10px] font-semibold text-emerald-400 flex items-center justify-end gap-1">
                          <CheckCircle className="w-3 h-3" /> In Stock
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
