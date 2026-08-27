import React, { useState } from 'react';
import { PAYMENT_METHODS } from '../constants';
import { useAuth } from '../context/AuthContext';
import { 
  ShoppingCart, 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  CheckCircle2, 
  User, 
  CreditCard, 
  Tag, 
  Package, 
  DollarSign, 
  Printer,
  Sparkles
} from 'lucide-react';

export const POSPage = ({ products, customers, onSaleCompleted, onOpenReceipt }) => {
  const { currentUser, notify } = useAuth();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('CASH');

  // Shopping Cart State
  const [cart, setCart] = useState([]);

  const categories = ['ALL', ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(p => {
    const matchesSearch = 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'ALL' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const addToCart = (product) => {
    if (product.stock_quantity <= 0) {
      notify(`Item "${product.name}" is out of stock!`, 'error');
      return;
    }

    const existingIndex = cart.findIndex(item => item.product_id === product.id);
    if (existingIndex > -1) {
      if (cart[existingIndex].quantity >= product.stock_quantity) {
        notify(`Cannot exceed available stock of ${product.stock_quantity}`, 'error');
        return;
      }
      const newCart = [...cart];
      newCart[existingIndex].quantity += 1;
      newCart[existingIndex].total = newCart[existingIndex].quantity * product.price;
      setCart(newCart);
    } else {
      setCart([
        ...cart,
        {
          product_id: product.id,
          name: product.name,
          unit_price: product.price,
          quantity: 1,
          total: product.price
        }
      ]);
    }
  };

  const updateQuantity = (index, delta) => {
    const newCart = [...cart];
    const item = newCart[index];
    const product = products.find(p => p.id === item.product_id);

    const newQty = item.quantity + delta;
    if (newQty <= 0) {
      removeFromCart(index);
      return;
    }

    if (product && newQty > product.stock_quantity) {
      notify(`Cannot exceed available stock of ${product.stock_quantity}`, 'error');
      return;
    }

    item.quantity = newQty;
    item.total = newQty * item.unit_price;
    setCart(newCart);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, idx) => idx !== index));
  };

  const subtotal = cart.reduce((acc, item) => acc + item.total, 0);
  const grandTotal = Math.max(0, subtotal - Number(discount));

  const handleCheckout = async () => {
    if (cart.length === 0) {
      notify('Cart is empty. Please add items to checkout.', 'error');
      return;
    }

    const customerObj = customers.find(c => c.id === Number(selectedCustomerId));

    const salePayload = {
      customer_id: customerObj?.id || null,
      customer_name: customerObj?.name || 'Walk-in Retail Customer',
      customer_phone: customerObj?.phone || 'N/A',
      employee_name: currentUser.name,
      items: cart,
      subtotal,
      discount: Number(discount),
      total: grandTotal,
      payment_method: paymentMethod
    };

    const completedSale = await onSaleCompleted(salePayload);
    notify(`Sale completed successfully! Total: ${grandTotal.toLocaleString()} ETB`);
    setCart([]);
    setDiscount(0);
    onOpenReceipt(completedSale, 'sale');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      
      {/* LEFT 7 COLS: PRODUCT CATALOG */}
      <div className="lg:col-span-7 space-y-4">
        
        {/* Search & Category Filter */}
        <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-3 backdrop-blur-sm">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search products, remotes, chargers, spare parts, or SKU..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {filteredProducts.map((prod) => {
            const inCart = cart.find(i => i.product_id === prod.id);
            return (
              <div
                key={prod.id}
                onClick={() => addToCart(prod)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between group ${
                  prod.stock_quantity <= 0
                    ? 'bg-slate-900/40 border-slate-800/60 opacity-60 cursor-not-allowed'
                    : 'bg-slate-900/70 border-slate-800 hover:border-blue-500/50 hover:bg-slate-800/40 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start gap-1">
                    <span className="text-[10px] uppercase font-mono text-slate-500">{prod.sku}</span>
                    {prod.stock_quantity > 0 ? (
                      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                        prod.stock_quantity <= prod.min_stock 
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' 
                          : 'bg-emerald-500/10 text-emerald-400'
                      }`}>
                        {prod.stock_quantity} {prod.unit}
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-rose-400 bg-rose-950/40 px-1.5 py-0.5 rounded">
                        Out
                      </span>
                    )}
                  </div>
                  <h4 className="text-xs font-semibold text-slate-200 mt-1 line-clamp-2 group-hover:text-blue-300">
                    {prod.name}
                  </h4>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-100">
                    {prod.price.toLocaleString()} ETB
                  </span>
                  <button
                    type="button"
                    disabled={prod.stock_quantity <= 0}
                    className="p-1 rounded-lg bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* RIGHT 5 COLS: SHOPPING CART & CHECKOUT */}
      <div className="lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between backdrop-blur-md sticky top-20 shadow-xl">
        
        <div>
          {/* Cart Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-4 h-4 text-emerald-400" />
              <h3 className="font-bold text-slate-100 text-sm">POS Register & Cart</h3>
            </div>
            <span className="text-xs font-semibold text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">
              {cart.reduce((acc, i) => acc + i.quantity, 0)} items
            </span>
          </div>

          {/* Customer Selection */}
          <div className="my-3">
            <label className="text-[11px] font-medium text-slate-400 mb-1 block">
              Customer Assignment (Optional)
            </label>
            <select
              value={selectedCustomerId}
              onChange={(e) => setSelectedCustomerId(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
            >
              <option value="">Walk-in Retail Customer</option>
              {customers.map(c => (
                <option key={c.id} value={c.id}>{c.name} ({c.phone})</option>
              ))}
            </select>
          </div>

          {/* Cart Items List */}
          <div className="space-y-2 max-h-64 overflow-y-auto pr-1 my-3">
            {cart.length > 0 ? (
              cart.map((item, idx) => (
                <div key={idx} className="p-2.5 bg-slate-800/50 rounded-xl border border-slate-800 flex items-center justify-between gap-2 text-xs">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-200 truncate">{item.name}</p>
                    <p className="text-[11px] text-slate-400">{item.unit_price.toLocaleString()} ETB each</p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => updateQuantity(idx, -1)}
                      className="w-6 h-6 rounded bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-slate-200 cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center font-bold text-slate-200 text-xs">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(idx, 1)}
                      className="w-6 h-6 rounded bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-slate-200 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-bold text-slate-100">{item.total.toLocaleString()} ETB</div>
                    <button
                      onClick={() => removeFromCart(idx)}
                      className="text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3 inline" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-slate-500 text-xs">
                Click products on the left to add items to cart.
              </div>
            )}
          </div>
        </div>

        {/* Calculation & Payment Method */}
        <div className="pt-3 border-t border-slate-800 space-y-3">
          
          {/* Payment Method Selector */}
          <div>
            <label className="text-[11px] font-medium text-slate-400 mb-1.5 block">
              Payment Gateway / Method
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {PAYMENT_METHODS.slice(0, 4).map(m => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPaymentMethod(m.id)}
                  className={`p-2 rounded-xl border text-center text-[11px] font-semibold transition-all cursor-pointer ${
                    paymentMethod === m.id
                      ? 'bg-emerald-600/20 text-emerald-300 border-emerald-500 ring-1 ring-emerald-500'
                      : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
                  }`}
                >
                  {m.id === 'CHAPA' ? '⚡ Chapa Online' : m.name}
                </button>
              ))}
            </div>
            {paymentMethod === 'CHAPA' && (
              <p className="text-[10px] text-blue-400 mt-1 flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Prepared for Chapa direct online payment gateway.
              </p>
            )}
          </div>

          {/* Subtotal & Discount */}
          <div className="space-y-1.5 text-xs text-slate-400">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="font-semibold text-slate-200">{subtotal.toLocaleString()} ETB</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>Discount (ETB):</span>
              <input
                type="number"
                min={0}
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
                className="w-24 bg-slate-800 border border-slate-700 rounded-lg px-2 py-1 text-right text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div className="flex justify-between text-sm font-bold text-slate-100 pt-1 border-t border-slate-800">
              <span>Grand Total:</span>
              <span className="text-emerald-400 text-base">{grandTotal.toLocaleString()} ETB</span>
            </div>
          </div>

          {/* Checkout Button */}
          <button
            type="button"
            onClick={handleCheckout}
            disabled={cart.length === 0}
            className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-lg shadow-emerald-600/20 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Complete Sale & Print Receipt ({grandTotal.toLocaleString()} ETB)</span>
          </button>

        </div>

      </div>

    </div>
  );
};
