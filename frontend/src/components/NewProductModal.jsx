import React, { useState } from 'react';
import { X, PackagePlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const NewProductModal = ({ isOpen, onClose, onProductCreated }) => {
  const { notify } = useAuth();
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Spare Parts - TV');
  const [sku, setSku] = useState('');
  const [price, setPrice] = useState('');
  const [costPrice, setCostPrice] = useState('');
  const [stockQuantity, setStockQuantity] = useState(10);
  const [minStock, setMinStock] = useState(3);
  const [unit, setUnit] = useState('Pcs');
  const [isSparePart, setIsSparePart] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !price) {
      notify('Please specify product name and selling price', 'error');
      return;
    }

    await onProductCreated({
      name,
      category,
      sku: sku || `SKU-${Date.now().toString().slice(-5)}`,
      price: Number(price),
      cost_price: Number(costPrice) || 0,
      stock_quantity: Number(stockQuantity),
      min_stock: Number(minStock),
      unit,
      is_spare_part: isSparePart
    });
    notify(`Product "${name}" saved to catalog.`);
    onClose();
    setName('');
    setPrice('');
    setCostPrice('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        <div className="p-4 bg-slate-800 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PackagePlus className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-slate-100 text-sm">Add Electronic Product / Spare Part</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-200 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div>
            <label className="font-medium text-slate-300">Product / Component Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. LG 43 inch Backlight Strip Set"
              className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-medium text-slate-300">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
              >
                <option value="Spare Parts - TV">Spare Parts - TV</option>
                <option value="Spare Parts - Receiver">Spare Parts - Receiver</option>
                <option value="Spare Parts - Dish">Spare Parts - Dish</option>
                <option value="Spare Parts - Audio">Spare Parts - Audio</option>
                <option value="Electronic Components">Electronic Components (IC/Capacitors)</option>
                <option value="Accessories - Remotes">Accessories - Remotes</option>
                <option value="Accessories - Chargers">Accessories - Chargers</option>
                <option value="Accessories - Power">Accessories - Power</option>
                <option value="Cables & Accessories">Cables & Accessories</option>
                <option value="Electronics - Receivers">Electronics - Receivers</option>
                <option value="Electronics - TVs">Electronics - TVs</option>
              </select>
            </div>

            <div>
              <label className="font-medium text-slate-300">SKU / Part Code</label>
              <input
                type="text"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                placeholder="e.g. PART-LED-LG43"
                className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-medium text-slate-300">Retail Selling Price (ETB) *</label>
              <input
                type="number"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g. 1800"
                className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="font-medium text-slate-300">Cost Price (ETB)</label>
              <input
                type="number"
                value={costPrice}
                onChange={(e) => setCostPrice(e.target.value)}
                placeholder="e.g. 1100"
                className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="font-medium text-slate-300">Stock Qty</label>
              <input
                type="number"
                value={stockQuantity}
                onChange={(e) => setStockQuantity(e.target.value)}
                className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="font-medium text-slate-300">Alert Min Stock</label>
              <input
                type="number"
                value={minStock}
                onChange={(e) => setMinStock(e.target.value)}
                className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="font-medium text-slate-300">Unit</label>
              <input
                type="text"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="Pcs / Set / Pair"
                className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="spareCheck"
              checked={isSparePart}
              onChange={(e) => setIsSparePart(e.target.checked)}
              className="rounded bg-slate-800 border-slate-700 text-emerald-600 focus:ring-0 cursor-pointer"
            />
            <label htmlFor="spareCheck" className="text-slate-300 cursor-pointer">
              Tag as electronic spare part for repairs
            </label>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-medium cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-semibold shadow-md active:scale-95 transition-all cursor-pointer"
            >
              Save Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
