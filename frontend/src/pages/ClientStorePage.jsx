import React, { useState } from 'react';
import { 
  ShoppingCart, 
  Search, 
  Wrench, 
  ShieldCheck, 
  Tv, 
  Plus, 
  Minus, 
  Trash2, 
  CheckCircle2, 
  Phone, 
  Package, 
  Sun, 
  Moon, 
  X, 
  AlertCircle,
  Clock,
  ChevronRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PRODUCT_CATEGORIES } from '../constants';

export const ClientStorePage = ({ 
  products = [], 
  repairs = [], 
  theme = 'dark',
  onToggleTheme,
  onSwitchToAdmin, 
  onPlaceOrder, 
  onBookRepair,
  onOpenReceipt,
  notify 
}) => {
  const isDark = theme === 'dark';
  const [activeTab, setActiveTab] = useState('shop'); // 'shop' | 'track' | 'book'
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Cart State
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');

  // Quick View Modal
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Repair Tracker State
  const [trackQuery, setTrackQuery] = useState('');
  const [trackedRepair, setTrackedRepair] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Book Repair State
  const [bName, setBName] = useState('');
  const [bPhone, setBPhone] = useState('');
  const [bCategory, setBCategory] = useState('tv');
  const [bBrand, setBBrand] = useState('Samsung');
  const [bComplaint, setBComplaint] = useState('');
  const [isBooking, setIsBooking] = useState(false);

  // Filter Products
  const filteredProducts = products.filter(p => {
    const matchCat = selectedCategory === 'All Products' || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        (p.category && p.category.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCat && matchSearch;
  });

  // Cart actions
  const addToCart = (product) => {
    if (product.stock_quantity <= 0) {
      notify('Sorry, this item is out of stock.', 'error');
      return;
    }
    const idx = cart.findIndex(i => i.product_id === product.id);
    if (idx > -1) {
      const updated = [...cart];
      updated[idx].quantity += 1;
      updated[idx].total = updated[idx].quantity * product.price;
      setCart(updated);
    } else {
      setCart([...cart, {
        product_id: product.id,
        name: product.name,
        image: product.image,
        unit_price: product.price,
        quantity: 1,
        total: product.price
      }]);
    }
    notify(`Added "${product.name}" to cart.`);
  };

  const updateQuantity = (idx, delta) => {
    const updated = [...cart];
    const newQty = updated[idx].quantity + delta;
    if (newQty <= 0) {
      setCart(cart.filter((_, i) => i !== idx));
      return;
    }
    updated[idx].quantity = newQty;
    updated[idx].total = newQty * updated[idx].unit_price;
    setCart(updated);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.total, 0);

  // Checkout
  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!customerName || !customerPhone) {
      notify('Please enter your name and phone number.', 'error');
      return;
    }

    const sale = await onPlaceOrder({
      customer_name: customerName,
      customer_phone: customerPhone,
      customer_address: customerAddress || 'Addis Ababa',
      items: cart,
      subtotal: cartTotal,
      discount: 0,
      total: cartTotal,
      payment_method: 'CASH'
    });

    try {
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    } catch (e) {}

    notify('Order placed successfully! We will call you for delivery.');
    setCart([]);
    setIsCartOpen(false);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');

    if (sale && onOpenReceipt) {
      onOpenReceipt(sale, 'sale');
    }
  };

  // Repair Track
  const handleTrackSearch = (e) => {
    if (e) e.preventDefault();
    setHasSearched(true);
    const q = trackQuery.trim().toLowerCase();
    if (!q) {
      setTrackedRepair(null);
      return;
    }
    const found = repairs.find(r => 
      r.repair_no?.toLowerCase() === q ||
      r.customer?.phone?.includes(q) ||
      r.customer_phone?.includes(q)
    );
    setTrackedRepair(found || null);
  };

  const handleQuickDemo = (demoTicket) => {
    setTrackQuery(demoTicket);
    setHasSearched(true);
    const found = repairs.find(r => r.repair_no?.toLowerCase() === demoTicket.toLowerCase());
    setTrackedRepair(found || null);
  };

  // Book Repair Submit
  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (!bName || !bPhone || !bComplaint) {
      notify('Please fill in your name, phone, and device issue.', 'error');
      return;
    }

    setIsBooking(true);
    try {
      const ticket = await onBookRepair({
        customer_name: bName,
        customer_phone: bPhone,
        customer_address: 'Addis Ababa',
        device: {
          category: bCategory,
          brand: bBrand,
          model: 'Standard',
          condition_notes: 'Client self-booking',
          accessories_received: 'Unit only',
          complaint: bComplaint
        },
        priority: 'NORMAL',
        estimated_labor: 400,
        complaint: bComplaint
      });

      try {
        confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      } catch (e) {}

      notify(`Repair ticket ${ticket?.repair_no || ''} created!`);
      if (ticket?.repair_no) {
        setTrackQuery(ticket.repair_no);
        setTrackedRepair(ticket);
        setHasSearched(true);
        setActiveTab('track');
      }
      setBName('');
      setBPhone('');
      setBComplaint('');
    } catch (err) {
      notify('Could not register repair. Please try again.', 'error');
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-200 ${
      isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* 1. SIMPLE CLEAN NAVBAR */}
      <header className={`sticky top-0 z-40 border-b backdrop-blur-md px-4 sm:px-8 py-3 transition-colors ${
        isDark ? 'bg-slate-900/95 border-slate-800' : 'bg-white/95 border-slate-200 shadow-sm'
      }`}>
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          
          {/* Logo & Name */}
          <div 
            onClick={() => setActiveTab('shop')} 
            className="flex items-center gap-2.5 cursor-pointer select-none"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/30">
              <Tv className="w-5 h-5" />
            </div>
            <div>
              <div className="font-extrabold text-base tracking-tight leading-none">
                Esmail Electronics
              </div>
              <span className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Shop & Repairs
              </span>
            </div>
          </div>

          {/* 3 Simple Main Tabs */}
          <nav className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setActiveTab('shop')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'shop'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : isDark ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>Shop</span>
            </button>

            <button
              onClick={() => setActiveTab('track')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'track'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : isDark ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>Track Repair</span>
            </button>

            <button
              onClick={() => setActiveTab('book')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'book'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : isDark ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>Book Repair</span>
            </button>
          </nav>

          {/* Right Controls: Theme, Cart, Staff Login */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              onClick={onToggleTheme}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isDark ? 'bg-slate-800 border-slate-700 text-amber-400' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className={`relative p-2 rounded-xl border transition-colors cursor-pointer ${
                isDark ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-slate-100 border-slate-200 text-slate-800'
              }`}
              title="Shopping Cart"
            >
              <ShoppingCart className="w-4 h-4" />
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-blue-600 text-[10px] font-bold text-white flex items-center justify-center">
                  {cart.reduce((a, b) => a + b.quantity, 0)}
                </span>
              )}
            </button>

            {/* Admin Access */}
            <button
              onClick={onSwitchToAdmin}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                isDark ? 'bg-slate-800/80 border-slate-700 text-slate-300 hover:text-white' : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
              <span className="hidden sm:inline">Admin</span>
            </button>
          </div>

        </div>
      </header>

      {/* 2. MAIN WORKSPACE */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        
        {/* ================= VIEW 1: SIMPLE SHOP ================= */}
        {activeTab === 'shop' && (
          <div className="space-y-6">
            
            {/* Search Bar & Simple Category Selector */}
            <div className="space-y-3">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search TVs, laptop chargers, iPhone screens, satellite receivers..."
                  className={`w-full pl-10 pr-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium border outline-none transition-all ${
                    isDark 
                      ? 'bg-slate-900 border-slate-800 text-slate-100 placeholder-slate-500 focus:border-blue-500' 
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-blue-500 shadow-sm'
                  }`}
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Category Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {PRODUCT_CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-blue-600 text-white shadow-sm'
                        : isDark
                          ? 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                          : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className={`text-center py-16 rounded-2xl border ${
                isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'
              }`}>
                <Package className="w-10 h-10 text-slate-500 mx-auto mb-2" />
                <p className="text-sm font-bold">No products match your search.</p>
                <button
                  onClick={() => { setSelectedCategory('All Products'); setSearchQuery(''); }}
                  className="mt-3 px-4 py-1.5 bg-blue-600 text-white rounded-xl text-xs font-bold"
                >
                  View All Products
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredProducts.map(product => {
                  const inStock = product.stock_quantity > 0;

                  return (
                    <div 
                      key={product.id}
                      className={`rounded-2xl border flex flex-col overflow-hidden transition-all hover:shadow-md ${
                        isDark ? 'bg-slate-900 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {/* Product Image */}
                      <div 
                        onClick={() => setSelectedProduct(product)}
                        className="h-40 sm:h-44 w-full bg-slate-800/30 relative overflow-hidden cursor-pointer flex items-center justify-center"
                      >
                        {product.image ? (
                          <img 
                            src={product.image} 
                            alt={product.name} 
                            className="w-full h-full object-cover" 
                          />
                        ) : (
                          <Tv className="w-10 h-10 text-slate-600" />
                        )}
                        {!inStock && (
                          <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-[11px] font-bold text-white">
                            Out of Stock
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2">
                        <div>
                          <span className={`text-[10px] uppercase font-bold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                            {product.category}
                          </span>
                          <h4 
                            onClick={() => setSelectedProduct(product)}
                            className="font-bold text-xs sm:text-sm line-clamp-2 cursor-pointer hover:text-blue-500 transition-colors"
                          >
                            {product.name}
                          </h4>
                        </div>

                        <div className="pt-2 border-t border-slate-800/30 flex items-center justify-between gap-1">
                          <div className="font-extrabold text-sm text-blue-500">
                            {Number(product.price).toLocaleString()} <span className="text-[10px] font-normal">ETB</span>
                          </div>

                          <button
                            onClick={() => addToCart(product)}
                            disabled={!inStock}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                              inStock
                                ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-sm'
                                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                            }`}
                          >
                            Add
                          </button>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            )}

          </div>
        )}

        {/* ================= VIEW 2: SIMPLE REPAIR TRACKER ================= */}
        {activeTab === 'track' && (
          <div className="max-w-xl mx-auto space-y-6">
            
            {/* Search Box */}
            <div className={`p-6 rounded-3xl border text-center space-y-4 ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-500 flex items-center justify-center mx-auto">
                <Search className="w-5 h-5" />
              </div>

              <div>
                <h2 className="text-xl font-black">Track Your Device Repair</h2>
                <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Enter your Repair Ticket # or Phone Number to check live progress.
                </p>
              </div>

              <form onSubmit={handleTrackSearch} className="flex gap-2">
                <input
                  type="text"
                  value={trackQuery}
                  onChange={(e) => setTrackQuery(e.target.value)}
                  placeholder="e.g. REP-2026-0001 or 0911223344"
                  className={`flex-1 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border outline-none ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-100 focus:border-blue-500' : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500'
                  }`}
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold cursor-pointer"
                >
                  Track
                </button>
              </form>

              {/* 1-Click Demo Buttons */}
              <div className="flex items-center justify-center gap-2 pt-1 text-xs">
                <span className="text-[11px] text-slate-400">Try sample:</span>
                <button 
                  type="button"
                  onClick={() => handleQuickDemo('REP-2026-0001')} 
                  className="text-blue-500 hover:underline font-bold text-xs cursor-pointer"
                >
                  REP-2026-0001 (TV)
                </button>
                <span>•</span>
                <button 
                  type="button"
                  onClick={() => handleQuickDemo('REP-2026-0002')} 
                  className="text-blue-500 hover:underline font-bold text-xs cursor-pointer"
                >
                  REP-2026-0002 (Laptop)
                </button>
              </div>
            </div>

            {/* Results */}
            {hasSearched && (
              trackedRepair ? (
                <div className={`p-6 rounded-3xl border space-y-5 ${
                  isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
                }`}>
                  
                  <div className="flex items-center justify-between pb-4 border-b border-slate-800/30">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400">Ticket</span>
                      <h3 className="font-mono font-black text-lg text-blue-500">{trackedRepair.repair_no}</h3>
                      <p className="font-bold text-sm mt-0.5">
                        {trackedRepair.device?.brand} {trackedRepair.device?.model}
                      </p>
                    </div>

                    <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-blue-600/20 text-blue-400 border border-blue-500/30">
                      {trackedRepair.status.replace(/_/g, ' ')}
                    </span>
                  </div>

                  {/* 4 Simple Progress Steps */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-slate-400 uppercase">Repair Stage</div>
                    <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-bold">
                      {[
                        { key: 'RECEIVED', label: '1. Received' },
                        { key: 'DIAGNOSING', label: '2. Diagnosing' },
                        { key: 'IN_REPAIR', label: '3. In Repair' },
                        { key: 'READY_FOR_PICKUP', label: '4. Ready' }
                      ].map((st, i) => {
                        const order = ['RECEIVED', 'DIAGNOSING', 'IN_REPAIR', 'READY_FOR_PICKUP', 'DELIVERED'];
                        const curIdx = order.indexOf(trackedRepair.status);
                        const isDone = curIdx >= i;
                        const isCurrent = curIdx === i;

                        return (
                          <div 
                            key={st.key}
                            className={`p-2 rounded-xl border ${
                              isCurrent
                                ? 'bg-blue-600 text-white border-blue-600 font-black'
                                : isDone
                                  ? isDark ? 'bg-blue-950/40 text-blue-300 border-blue-900/60' : 'bg-blue-50 text-blue-700 border-blue-200'
                                  : isDark ? 'bg-slate-950 text-slate-500 border-slate-800' : 'bg-slate-100 text-slate-400 border-slate-200'
                            }`}
                          >
                            {st.label}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Details */}
                  <div className={`p-4 rounded-2xl text-xs space-y-1.5 ${
                    isDark ? 'bg-slate-950' : 'bg-slate-50'
                  }`}>
                    <p><span className="text-slate-400 font-medium">Issue:</span> {trackedRepair.complaint || 'Diagnostic check'}</p>
                    {trackedRepair.diagnosis?.recommended_solution && (
                      <p><span className="text-slate-400 font-medium">Solution:</span> {trackedRepair.diagnosis.recommended_solution}</p>
                    )}
                    <p><span className="text-slate-400 font-medium">Total Cost:</span> <strong className="text-blue-500 font-black">{Number(trackedRepair.diagnosis?.total_cost || 0).toLocaleString()} ETB</strong></p>
                  </div>

                  {onOpenReceipt && (
                    <button
                      onClick={() => onOpenReceipt(trackedRepair, 'repair')}
                      className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      View Service Receipt
                    </button>
                  )}

                </div>
              ) : (
                <div className={`p-6 rounded-2xl border text-center text-xs space-y-1 ${
                  isDark ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-500'
                }`}>
                  <AlertCircle className="w-8 h-8 text-amber-500 mx-auto mb-1" />
                  <p className="font-bold text-slate-200">No ticket found for "{trackQuery}"</p>
                  <p>Please check your ticket number and try again.</p>
                </div>
              )
            )}

          </div>
        )}

        {/* ================= VIEW 3: SIMPLE BOOK REPAIR ================= */}
        {activeTab === 'book' && (
          <div className="max-w-lg mx-auto">
            <div className={`p-6 rounded-3xl border space-y-5 ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              
              <div className="text-center space-y-1">
                <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-500 flex items-center justify-center mx-auto">
                  <Wrench className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-black">Book a Repair Service</h2>
                <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Tell us what's wrong and reserve a diagnostic slot.
                </p>
              </div>

              <form onSubmit={handleBookingSubmit} className="space-y-3.5 text-xs">
                
                <div>
                  <label className="font-bold block mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={bName}
                    onChange={(e) => setBName(e.target.value)}
                    placeholder="Full name"
                    className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                      isDark ? 'bg-slate-950 border-slate-800 text-slate-100 focus:border-blue-500' : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500'
                    }`}
                  />
                </div>

                <div>
                  <label className="font-bold block mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={bPhone}
                    onChange={(e) => setBPhone(e.target.value)}
                    placeholder="09XXXXXXXX"
                    className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                      isDark ? 'bg-slate-950 border-slate-800 text-slate-100 focus:border-blue-500' : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500'
                    }`}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold block mb-1">Device Type</label>
                    <select
                      value={bCategory}
                      onChange={(e) => setBCategory(e.target.value)}
                      className={`w-full px-3 py-2.5 rounded-xl border outline-none ${
                        isDark ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    >
                      <option value="tv">Television</option>
                      <option value="computer">Laptop / PC</option>
                      <option value="phone">Smartphone</option>
                      <option value="receiver">Satellite Decoder</option>
                      <option value="speaker">Speaker / Audio</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-bold block mb-1">Brand</label>
                    <input
                      type="text"
                      value={bBrand}
                      onChange={(e) => setBBrand(e.target.value)}
                      placeholder="Samsung, Apple, Sony..."
                      className={`w-full px-3 py-2.5 rounded-xl border outline-none ${
                        isDark ? 'bg-slate-950 border-slate-800 text-slate-100 focus:border-blue-500' : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold block mb-1">Describe Problem *</label>
                  <textarea
                    rows={3}
                    required
                    value={bComplaint}
                    onChange={(e) => setBComplaint(e.target.value)}
                    placeholder="e.g. Screen black, no power, sound not working..."
                    className={`w-full p-3 rounded-xl border outline-none ${
                      isDark ? 'bg-slate-950 border-slate-800 text-slate-100 focus:border-blue-500' : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isBooking}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-colors cursor-pointer"
                >
                  {isBooking ? 'Saving...' : 'Book Repair Service'}
                </button>

              </form>

            </div>
          </div>
        )}

      </main>

      {/* 3. SLIDE-OUT CART */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div onClick={() => setIsCartOpen(false)} className="absolute inset-0 bg-black/60" />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className={`w-screen max-w-sm flex flex-col shadow-2xl ${
              isDark ? 'bg-slate-900 text-slate-100' : 'bg-white text-slate-900'
            }`}>
              
              <div className="p-4 border-b border-slate-800/40 flex items-center justify-between">
                <h3 className="font-extrabold text-sm flex items-center gap-2">
                  <ShoppingCart className="w-4 h-4 text-blue-500" />
                  <span>Your Cart ({cart.length})</span>
                </h3>
                <button onClick={() => setIsCartOpen(false)} className="p-1 text-slate-400 hover:text-slate-100">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {cart.length === 0 ? (
                  <div className="text-center py-12 text-xs text-slate-400">
                    Your cart is empty.
                  </div>
                ) : (
                  cart.map((item, idx) => (
                    <div key={item.product_id} className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${
                      isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-xs truncate">{item.name}</div>
                        <div className="text-xs text-blue-500 font-extrabold mt-0.5">
                          {Number(item.unit_price).toLocaleString()} ETB
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button 
                          onClick={() => updateQuantity(idx, -1)}
                          className="w-6 h-6 rounded bg-slate-800 text-white flex items-center justify-center"
                        >
                          -
                        </button>
                        <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(idx, 1)}
                          className="w-6 h-6 rounded bg-slate-800 text-white flex items-center justify-center"
                        >
                          +
                        </button>
                        <button 
                          onClick={() => updateQuantity(idx, -999)}
                          className="p-1 text-slate-400 hover:text-rose-400 ml-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className={`p-4 border-t space-y-3 ${
                  isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-slate-400">Total</span>
                    <span className="font-black text-blue-500 text-base">{cartTotal.toLocaleString()} ETB</span>
                  </div>

                  <form onSubmit={handleCheckout} className="space-y-2 text-xs">
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your Name *"
                      className={`w-full px-3 py-2 rounded-xl border outline-none ${
                        isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-300 text-black'
                      }`}
                    />
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="Phone Number *"
                      className={`w-full px-3 py-2 rounded-xl border outline-none ${
                        isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-300 text-black'
                      }`}
                    />
                    <input
                      type="text"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="Delivery Area (Addis Ababa)"
                      className={`w-full px-3 py-2 rounded-xl border outline-none ${
                        isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-300 text-black'
                      }`}
                    />

                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-colors cursor-pointer"
                    >
                      Complete Order ({cartTotal.toLocaleString()} ETB)
                    </button>
                  </form>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* 4. PRODUCT DETAIL MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
          <div className={`w-full max-w-md rounded-3xl border p-5 space-y-4 ${
            isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-black'
          }`}>
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold text-slate-400">{selectedProduct.category}</span>
              <button onClick={() => setSelectedProduct(null)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="h-48 rounded-2xl overflow-hidden bg-slate-800">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
            </div>

            <div>
              <h3 className="font-extrabold text-base">{selectedProduct.name}</h3>
              <p className={`text-xs mt-1 leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {selectedProduct.description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800/40">
              <div className="font-black text-lg text-blue-500">
                {Number(selectedProduct.price).toLocaleString()} ETB
              </div>

              <button
                onClick={() => {
                  addToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. MINIMAL FOOTER */}
      <footer className={`mt-auto border-t px-4 py-4 text-center text-xs ${
        isDark ? 'bg-slate-900 border-slate-800 text-slate-500' : 'bg-white border-slate-200 text-slate-400'
      }`}>
        <p>Esmail Electronics • Bole Road, Addis Ababa • Tel: +251 91 122 3344</p>
      </footer>

    </div>
  );
};
