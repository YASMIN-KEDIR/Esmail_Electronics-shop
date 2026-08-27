import React, { useState } from 'react';
import { 
  Package, 
  Wrench, 
  Receipt, 
  Users, 
  Plus, 
  Search, 
  Trash2, 
  CheckCircle2, 
  ArrowLeft, 
  DollarSign, 
  Printer, 
  Tv, 
  Clock, 
  UploadCloud, 
  Image as ImageIcon, 
  X,
  Sun,
  Moon,
  LogOut,
  UserCheck
} from 'lucide-react';
import { DEVICE_CATEGORIES, PRODUCT_CATEGORIES, REPAIR_STATUSES, REPAIR_PRIORITIES } from '../constants';

export const AdminDashboard = ({ 
  products, 
  repairs, 
  customers, 
  sales, 
  stats, 
  currentUser,
  onLogout,
  theme = 'dark',
  onToggleTheme,
  onSwitchToClient, 
  onCreateProduct, 
  onCreateRepair, 
  onUpdateRepairStatus, 
  onOpenReceipt,
  notify 
}) => {
  const isDark = theme === 'dark';
  const [adminTab, setAdminTab] = useState('products'); // 'products' | 'repairs' | 'sales' | 'customers'

  // New Product Form State
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [pName, setPName] = useState('');
  const [pCategory, setPCategory] = useState('Televisions');
  const [pPrice, setPPrice] = useState('');
  const [pCost, setPCost] = useState('');
  const [pStock, setPStock] = useState('10');
  const [pSku, setPSku] = useState('');
  const [pIsSpare, setPIsSpare] = useState(false);
  const [pImage, setPImage] = useState(''); // Base64 or URL
  const [pDescription, setPDescription] = useState(''); // Unlimited description / specs

  // New Repair Form State
  const [showAddRepair, setShowAddRepair] = useState(false);
  const [rCustomerName, setRCustomerName] = useState('');
  const [rCustomerPhone, setRCustomerPhone] = useState('');
  const [rCategory, setRCategory] = useState('tv');
  const [rBrand, setRBrand] = useState('Samsung');
  const [rModel, setRModel] = useState('');
  const [rComplaint, setRComplaint] = useState('');
  const [rLabor, setRLabor] = useState('300');
  const [rPriority, setRPriority] = useState('NORMAL');

  // Handle Photo File Upload
  const handleImageFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      notify('Photo size is too large (max 5MB)', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setPImage(event.target.result);
      notify('Photo loaded successfully!');
    };
    reader.readAsDataURL(file);
  };

  // Handle Save Product
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (!pName || !pPrice) {
      notify('Please specify product name and price', 'error');
      return;
    }

    await onCreateProduct({
      name: pName,
      category: pCategory,
      sku: pSku || `SKU-${Date.now().toString().slice(-5)}`,
      price: Number(pPrice),
      cost_price: Number(pCost) || 0,
      stock_quantity: Number(pStock) || 0,
      min_stock: 3,
      unit: 'Pcs',
      is_spare_part: pIsSpare,
      image: pImage || null,
      description: pDescription || null
    });

    notify(`Product "${pName}" saved with full description.`);
    setPName('');
    setPPrice('');
    setPCost('');
    setPSku('');
    setPImage('');
    setPDescription('');
    setShowAddProduct(false);
  };

  // Handle Save Repair
  const handleSaveRepair = async (e) => {
    e.preventDefault();
    if (!rCustomerName || !rCustomerPhone || !rComplaint) {
      notify('Please fill customer name, phone, and defect complaint', 'error');
      return;
    }

    await onCreateRepair({
      customer_name: rCustomerName,
      customer_phone: rCustomerPhone,
      device: {
        category: rCategory,
        brand: rBrand,
        model: rModel || 'Standard',
        complaint: rComplaint,
        condition_notes: 'Inspected',
        accessories_received: 'Standard'
      },
      priority: rPriority,
      estimated_labor: Number(rLabor) || 300,
      complaint: rComplaint
    });

    notify('Electronic repair ticket created successfully!');
    setRCustomerName('');
    setRCustomerPhone('');
    setRComplaint('');
    setShowAddRepair(false);
  };

  const totalSalesRev = sales.reduce((acc, s) => acc + Number(s.total || 0), 0);
  const totalRepairRev = repairs.reduce((acc, r) => acc + Number(r.paid_amount || 0), 0);

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${
      isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* Admin Header */}
      <header className={`sticky top-0 z-40 backdrop-blur-md border-b px-4 sm:px-8 py-3.5 transition-colors duration-300 ${
        isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-200 shadow-sm'
      }`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/30">
              <Tv className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-bold text-base tracking-tight flex items-center gap-2">
                <span>Esmail Electronics</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20">
                  Admin & Workshop ERP
                </span>
              </div>
              <p className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Products • Stock • Repair Lifecycle • Sales & Thermal Receipts
              </p>
            </div>
          </div>

          {/* Quick Actions: Staff Profile, Theme Toggle, View Client Store, Logout */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap justify-end">
            
            {/* Authenticated Staff Badge */}
            {currentUser && (
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border ${
                isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-100 border-slate-200'
              }`}>
                <span className="text-base">{currentUser.avatar || '👨‍💼'}</span>
                <div className="text-left">
                  <div className="text-xs font-bold leading-none">{currentUser.name}</div>
                  <span className="text-[9px] uppercase font-bold text-blue-500 tracking-wider">
                    {currentUser.role}
                  </span>
                </div>
              </div>
            )}

            {onToggleTheme && (
              <button
                onClick={onToggleTheme}
                className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                  isDark 
                    ? 'bg-slate-800/80 border-slate-700 text-amber-400 hover:bg-slate-700' 
                    : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
                }`}
                title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            )}

            <button
              onClick={onSwitchToClient}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Storefront</span>
            </button>

            {onLogout && (
              <button
                onClick={onLogout}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-600/10 hover:bg-rose-600 text-rose-400 hover:text-white border border-rose-500/20 text-xs font-bold transition-all cursor-pointer"
                title="Sign Out of Admin"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            )}

          </div>

        </div>
      </header>

      {/* Main Admin Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        
        {/* KPI Overview Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
            <span className="text-xs text-slate-400 uppercase font-semibold">Catalog Products</span>
            <div className="text-2xl font-bold text-slate-100 mt-1">{products.length}</div>
            <span className="text-[11px] text-slate-500">With photos & stock levels</span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
            <span className="text-xs text-slate-400 uppercase font-semibold">Active Repair Jobs</span>
            <div className="text-2xl font-bold text-blue-400 mt-1">
              {repairs.filter(r => !['DELIVERED', 'UNREPAIRABLE'].includes(r.status)).length}
            </div>
            <span className="text-[11px] text-slate-500">In diagnosis or repair</span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
            <span className="text-xs text-slate-400 uppercase font-semibold">Repair Revenue</span>
            <div className="text-2xl font-bold text-emerald-400 mt-1">
              {totalRepairRev.toLocaleString()} ETB
            </div>
            <span className="text-[11px] text-slate-500">Collected from maintenance</span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
            <span className="text-xs text-slate-400 uppercase font-semibold">Retail Sales</span>
            <div className="text-2xl font-bold text-indigo-400 mt-1">
              {totalSalesRev.toLocaleString()} ETB
            </div>
            <span className="text-[11px] text-slate-500">{sales.length} completed orders</span>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-3">
          <div className="flex gap-2">
            {[
              { id: 'products', label: `Products & Stock (${products.length})`, icon: Package },
              { id: 'repairs', label: `Repair Jobs (${repairs.length})`, icon: Wrench },
              { id: 'sales', label: `Orders & Sales (${sales.length})`, icon: Receipt },
              { id: 'customers', label: `Customers (${customers.length})`, icon: Users }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setAdminTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  adminTab === tab.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <tab.icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Action Button depending on active tab */}
          {adminTab === 'products' && (
            <button
              onClick={() => setShowAddProduct(true)}
              className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-md transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>+ Add Sale Product with Photo</span>
            </button>
          )}

          {adminTab === 'repairs' && (
            <button
              onClick={() => setShowAddRepair(true)}
              className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-md transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>+ Receive Device for Repair</span>
            </button>
          )}
        </div>

        {/* TAB 1: PRODUCTS & INVENTORY */}
        {adminTab === 'products' && (
          <div className="space-y-4">
            
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-slate-800/80 text-slate-400 text-[10px] uppercase font-semibold">
                    <tr>
                      <th className="p-4">Photo</th>
                      <th className="p-4">SKU / Item Name</th>
                      <th className="p-4">Category</th>
                      <th className="p-4 text-right">Selling Price</th>
                      <th className="p-4 text-right">Cost Price</th>
                      <th className="p-4 text-center">Stock Level</th>
                      <th className="p-4 text-right">Type</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    {products.length > 0 ? (
                      products.map(p => (
                        <tr key={p.id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="p-4 w-16">
                            {p.image ? (
                              <img
                                src={p.image}
                                alt={p.name}
                                className="w-12 h-12 rounded-xl object-cover border border-slate-700 bg-slate-800"
                              />
                            ) : (
                              <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-500">
                                <ImageIcon className="w-5 h-5" />
                              </div>
                            )}
                          </td>
                          <td className="p-4">
                            <span className="font-mono text-[10px] text-slate-500">{p.sku}</span>
                            <div className="font-bold text-slate-100 text-xs mt-0.5">{p.name}</div>
                          </td>
                          <td className="p-4 text-slate-300">{p.category}</td>
                          <td className="p-4 text-right font-bold text-slate-100">
                            {Number(p.price).toLocaleString()} ETB
                          </td>
                          <td className="p-4 text-right text-slate-500">
                            {(Number(p.cost_price) || 0).toLocaleString()} ETB
                          </td>
                          <td className="p-4 text-center">
                            <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                              p.stock_quantity <= 3 ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-slate-800 text-slate-200'
                            }`}>
                              {p.stock_quantity} {p.unit || 'Pcs'}
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            {p.is_spare_part ? (
                              <span className="text-[10px] font-semibold text-blue-400">Spare Part</span>
                            ) : (
                              <span className="text-[10px] font-semibold text-emerald-400">Retail Product</span>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-slate-500">
                          No products added yet. Click <strong>"+ Add Sale Product with Photo"</strong> above to add your first product.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: REPAIR JOBS */}
        {adminTab === 'repairs' && (
          <div className="space-y-4">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-slate-800/80 text-slate-400 text-[10px] uppercase font-semibold">
                    <tr>
                      <th className="p-4">Ticket No</th>
                      <th className="p-4">Customer</th>
                      <th className="p-4">Device & Problem</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Total Cost / Paid</th>
                      <th className="p-4 text-right">Quick Status Advance</th>
                      <th className="p-4 text-right">Receipt</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    {repairs.length > 0 ? (
                      repairs.map(r => (
                        <tr key={r.id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="p-4 font-mono font-bold text-slate-100">
                            {r.repair_no}
                            <div className="text-[10px] text-slate-500 font-sans font-normal">{r.received_date}</div>
                          </td>
                          <td className="p-4 font-semibold text-slate-200">
                            {r.customer?.name || 'Customer'}
                            <div className="text-[11px] text-slate-400">{r.customer?.phone || 'N/A'}</div>
                          </td>
                          <td className="p-4">
                            <div className="font-medium text-slate-100">{r.device?.brand} {r.device?.model} ({r.device?.category})</div>
                            <div className="text-[11px] text-slate-400 line-clamp-1">{r.device?.complaint}</div>
                          </td>
                          <td className="p-4">
                            <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold border ${
                              REPAIR_STATUSES[r.status]?.color || 'bg-slate-800 text-slate-300'
                            }`}>
                              {REPAIR_STATUSES[r.status]?.label || r.status}
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            <div className="font-bold text-slate-100">{Number(r.total_cost || 0).toLocaleString()} ETB</div>
                            <div className="text-[10px] text-emerald-400">Paid: {Number(r.paid_amount || 0).toLocaleString()} ETB</div>
                          </td>
                          <td className="p-4 text-right">
                            <select
                              value={r.status}
                              onChange={(e) => onUpdateRepairStatus(r.id, e.target.value)}
                              className="bg-slate-800 border border-slate-700 rounded-lg px-2 py-1 text-[11px] text-slate-200 focus:outline-none focus:border-blue-500"
                            >
                              {Object.keys(REPAIR_STATUSES).map(st => (
                                <option key={st} value={st}>{REPAIR_STATUSES[st].label}</option>
                              ))}
                            </select>
                          </td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => onOpenReceipt(r, 'repair')}
                              className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors cursor-pointer"
                              title="Print Invoice"
                            >
                              <Printer className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-slate-500">
                          No repair jobs registered yet. Click <strong>"+ Receive Device for Repair"</strong> to intake equipment.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SALES & ORDERS */}
        {adminTab === 'sales' && (
          <div className="space-y-4">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-slate-800/80 text-slate-400 text-[10px] uppercase font-semibold">
                    <tr>
                      <th className="p-4">Invoice No</th>
                      <th className="p-4">Customer</th>
                      <th className="p-4">Items</th>
                      <th className="p-4">Date</th>
                      <th className="p-4 text-right">Total</th>
                      <th className="p-4 text-right">Receipt</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    {sales.length > 0 ? (
                      sales.map(s => (
                        <tr key={s.id} className="hover:bg-slate-800/40">
                          <td className="p-4 font-mono font-bold text-slate-100">{s.invoice_no}</td>
                          <td className="p-4 font-semibold text-slate-200">
                            {s.customer_name || 'Walk-in'}
                            <div className="text-[10px] text-slate-400">{s.customer_phone || ''}</div>
                          </td>
                          <td className="p-4 text-slate-300">
                            {s.items?.map(i => `${i.quantity}x ${i.name}`).join(', ') || 'Items'}
                          </td>
                          <td className="p-4 text-slate-400">{s.created_at}</td>
                          <td className="p-4 text-right font-bold text-emerald-400 text-sm">
                            {Number(s.total || 0).toLocaleString()} ETB
                          </td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => onOpenReceipt(s, 'sale')}
                              className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg cursor-pointer"
                            >
                              <Printer className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-slate-500">
                          No sales transactions recorded yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: CUSTOMERS */}
        {adminTab === 'customers' && (
          <div className="space-y-4">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-slate-800/80 text-slate-400 text-[10px] uppercase font-semibold">
                    <tr>
                      <th className="p-4">Customer ID</th>
                      <th className="p-4">Name</th>
                      <th className="p-4">Phone Number</th>
                      <th className="p-4">Address / Subcity</th>
                      <th className="p-4 text-right">Total Spent</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    {customers.length > 0 ? (
                      customers.map(c => (
                        <tr key={c.id} className="hover:bg-slate-800/40">
                          <td className="p-4 font-mono font-bold text-blue-400">{c.customer_no}</td>
                          <td className="p-4 font-semibold text-slate-100">{c.name}</td>
                          <td className="p-4 text-slate-300">{c.phone}</td>
                          <td className="p-4 text-slate-400">{c.address || 'Addis Ababa'}</td>
                          <td className="p-4 text-right font-bold text-emerald-400">
                            {(Number(c.total_spent) || 0).toLocaleString()} ETB
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="p-8 text-center text-slate-500">
                          No customers registered yet. Customers are saved automatically when creating repairs or orders.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* MODAL: ADD PRODUCT WITH PHOTO UPLOAD */}
      {showAddProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 bg-slate-800 border-b border-slate-700 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-blue-400" />
                <h3 className="font-bold text-sm text-slate-100">Add Sale Product & Photo</h3>
              </div>
              <button onClick={() => setShowAddProduct(false)} className="text-slate-400 hover:text-slate-200 cursor-pointer">✕</button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-5 space-y-3.5 text-xs overflow-y-auto">
              
              {/* Photo Upload Zone */}
              <div>
                <label className="font-medium text-slate-300 block mb-1.5">Product Photo</label>
                {pImage ? (
                  <div className="relative rounded-2xl overflow-hidden border border-slate-700 bg-slate-800 p-2 flex items-center gap-3">
                    <img src={pImage} alt="Preview" className="w-20 h-20 rounded-xl object-cover border border-slate-600" />
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-slate-200">Photo selected</p>
                      <p className="text-[11px] text-emerald-400">Ready to upload with product</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPImage('')}
                      className="p-1.5 rounded-lg bg-rose-500/20 text-rose-300 hover:bg-rose-500/40 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center p-5 border-2 border-dashed border-slate-700 hover:border-blue-500 rounded-2xl bg-slate-800/40 hover:bg-slate-800/70 transition-all cursor-pointer group">
                    <UploadCloud className="w-8 h-8 text-slate-400 group-hover:text-blue-400 mb-2 transition-colors" />
                    <span className="font-bold text-slate-300 text-xs">Click to browse & upload photo</span>
                    <span className="text-[10px] text-slate-500 mt-0.5">Supports PNG, JPG, JPEG, WEBP (Up to 5MB)</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              <div>
                <label className="font-medium text-slate-300">Product Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Universal 12V 2A Power Adapter"
                  value={pName}
                  onChange={(e) => setPName(e.target.value)}
                  className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-medium text-slate-300">Category</label>
                  <select
                    value={pCategory}
                    onChange={(e) => setPCategory(e.target.value)}
                    className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    {PRODUCT_CATEGORIES.filter(c => c !== 'All Products').map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-medium text-slate-300">SKU Code (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. ADP-12V"
                    value={pSku}
                    onChange={(e) => setPSku(e.target.value)}
                    className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-medium text-slate-300">Selling Price (ETB) *</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 450"
                    value={pPrice}
                    onChange={(e) => setPPrice(e.target.value)}
                    className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="font-medium text-slate-300">Stock Quantity</label>
                  <input
                    type="number"
                    placeholder="e.g. 20"
                    value={pStock}
                    onChange={(e) => setPStock(e.target.value)}
                    className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="font-medium text-slate-300">Product Description & Technical Specifications (Unlimited)</label>
                <textarea
                  rows={3}
                  placeholder="Enter full specifications, compatible models, voltage, warranty, features, etc..."
                  value={pDescription}
                  onChange={(e) => setPDescription(e.target.value)}
                  className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="spareTag"
                  checked={pIsSpare}
                  onChange={(e) => setPIsSpare(e.target.checked)}
                  className="rounded bg-slate-800 border-slate-700 text-blue-600 cursor-pointer"
                />
                <label htmlFor="spareTag" className="text-slate-300 cursor-pointer">
                  Also available as electronic spare part for repairs
                </label>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddProduct(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold shadow-md active:scale-95 transition-all cursor-pointer"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD REPAIR JOB */}
      {showAddRepair && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col">
            <div className="p-4 bg-slate-800 border-b border-slate-700 flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-100">Intake Device for Repair</h3>
              <button onClick={() => setShowAddRepair(false)} className="text-slate-400 hover:text-slate-200 cursor-pointer">✕</button>
            </div>

            <form onSubmit={handleSaveRepair} className="p-5 space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-medium text-slate-300">Customer Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Abebe Kebede"
                    value={rCustomerName}
                    onChange={(e) => setRCustomerName(e.target.value)}
                    className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="font-medium text-slate-300">Customer Phone *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. +251 91 123 4567"
                    value={rCustomerPhone}
                    onChange={(e) => setRCustomerPhone(e.target.value)}
                    className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-medium text-slate-300">Device Category</label>
                  <select
                    value={rCategory}
                    onChange={(e) => setRCategory(e.target.value)}
                    className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    {DEVICE_CATEGORIES.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-medium text-slate-300">Brand & Model</label>
                  <input
                    type="text"
                    placeholder="e.g. Samsung 55 Smart TV"
                    value={rBrand}
                    onChange={(e) => setRBrand(e.target.value)}
                    className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="font-medium text-slate-300">Customer Reported Defect / Complaint *</label>
                <textarea
                  rows={2}
                  required
                  placeholder="e.g. Screen has sound but no picture display..."
                  value={rComplaint}
                  onChange={(e) => setRComplaint(e.target.value)}
                  className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-medium text-slate-300">Estimated Labor Fee (ETB)</label>
                  <input
                    type="number"
                    placeholder="e.g. 500"
                    value={rLabor}
                    onChange={(e) => setRLabor(e.target.value)}
                    className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="font-medium text-slate-300">Priority</label>
                  <select
                    value={rPriority}
                    onChange={(e) => setRPriority(e.target.value)}
                    className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    <option value="NORMAL">Normal</option>
                    <option value="HIGH">High Priority</option>
                    <option value="URGENT">Urgent</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddRepair(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold shadow-md active:scale-95 transition-all cursor-pointer"
                >
                  Create Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
