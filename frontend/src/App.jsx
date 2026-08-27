import React, { useState, useEffect } from 'react';
import { ClientStorePage } from './pages/ClientStorePage';
import { AdminDashboard } from './pages/AdminDashboard';
import { PrintReceiptModal } from './components/PrintReceiptModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { api } from './services/api';

export default function App() {
  const [viewMode, setViewMode] = useState('client'); // 'client' | 'admin'
  const [currentUser, setCurrentUser] = useState(() => api.getCurrentUser());
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('esmail_theme') || 'dark';
  });
  const [products, setProducts] = useState([]);
  const [repairs, setRepairs] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [sales, setSales] = useState([]);
  const [stats, setStats] = useState(null);
  const [notification, setNotification] = useState(null);
  const [receiptModal, setReceiptModal] = useState({ isOpen: false, data: null, type: 'repair' });

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('esmail_theme', next);
  };

  const notify = (message, type = 'success') => {
    setNotification({ id: Date.now(), message, type });
    setTimeout(() => setNotification(null), 3500);
  };

  const refreshData = async () => {
    try {
      const [prodData, repData, custData, saleData, statData] = await Promise.all([
        api.getProducts(),
        api.getRepairs(),
        api.getCustomers(),
        api.getSales(),
        api.getDashboardStats()
      ]);
      setProducts(prodData || []);
      setRepairs(repData || []);
      setCustomers(custData || []);
      setSales(saleData || []);
      setStats(statData || null);
    } catch (err) {
      console.error('Data fetch error', err);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  // Admin Access Request (Checks Authentication)
  const handleRequestAdmin = () => {
    if (currentUser) {
      setViewMode('admin');
    } else {
      setIsLoginModalOpen(true);
    }
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setViewMode('admin');
    setIsLoginModalOpen(false);
  };

  const handleLogout = async () => {
    await api.logout();
    setCurrentUser(null);
    setViewMode('client');
    notify('Successfully signed out from Admin Portal.');
  };

  // Admin Actions: Create Product
  const handleCreateProduct = async (productPayload) => {
    await api.createProduct(productPayload);
    await refreshData();
  };

  // Admin / Client Actions: Create Repair
  const handleCreateRepair = async (repairPayload) => {
    // 1. Create or find customer
    let customer = customers.find(c => c.phone === repairPayload.customer_phone);
    if (!customer) {
      customer = await api.createCustomer({
        name: repairPayload.customer_name,
        phone: repairPayload.customer_phone,
        address: repairPayload.customer_address || 'Addis Ababa'
      });
    }

    // 2. Create device
    const device = await api.createDevice({
      customer_id: customer.id,
      category: repairPayload.device?.category || 'tv',
      brand: repairPayload.device?.brand || 'Standard',
      model: repairPayload.device?.model || 'Device',
      condition_notes: repairPayload.device?.condition_notes || 'Intake inspected',
      accessories_received: repairPayload.device?.accessories_received || 'Standard',
      complaint: repairPayload.complaint
    });

    // 3. Create repair ticket
    const newTicket = await api.createRepair({
      customer_id: customer.id,
      device_id: device.id,
      priority: repairPayload.priority || 'NORMAL',
      estimated_labor: repairPayload.estimated_labor || 400,
      complaint: repairPayload.complaint
    });

    await refreshData();
    return newTicket;
  };

  // Admin Actions: Update Repair Status
  const handleUpdateRepairStatus = async (repairId, newStatus) => {
    const actorName = currentUser ? `${currentUser.name} (${currentUser.role})` : 'Esmail Electronics Staff';
    await api.updateRepairStatus(repairId, newStatus, `Status updated to ${newStatus}`, actorName);
    notify(`Ticket status updated to ${newStatus}`);
    await refreshData();
  };

  // Client Actions: Place Order from Store
  const handlePlaceOrder = async (orderPayload) => {
    let customer = customers.find(c => c.phone === orderPayload.customer_phone);
    if (!customer) {
      customer = await api.createCustomer({
        name: orderPayload.customer_name,
        phone: orderPayload.customer_phone,
        address: orderPayload.customer_address
      });
    }

    const sale = await api.createSale({
      customer_id: customer.id,
      customer_name: orderPayload.customer_name,
      customer_phone: orderPayload.customer_phone,
      employee_name: 'Online Storefront',
      items: orderPayload.items,
      subtotal: orderPayload.subtotal,
      discount: orderPayload.discount || 0,
      total: orderPayload.total,
      payment_method: orderPayload.payment_method || 'CASH'
    });

    await refreshData();
    return sale;
  };

  const openReceipt = (data, type = 'repair') => {
    setReceiptModal({ isOpen: true, data, type });
  };

  return (
    <div className={`min-h-screen font-sans selection:bg-blue-600 selection:text-white transition-colors duration-300 ${
      theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* Dynamic View Mode: Client Store vs Admin Management */}
      {viewMode === 'client' ? (
        <ClientStorePage
          products={products}
          repairs={repairs}
          theme={theme}
          onToggleTheme={toggleTheme}
          onSwitchToAdmin={handleRequestAdmin}
          onPlaceOrder={handlePlaceOrder}
          onBookRepair={handleCreateRepair}
          onOpenReceipt={openReceipt}
          notify={notify}
        />
      ) : (
        <AdminDashboard
          products={products}
          repairs={repairs}
          customers={customers}
          sales={sales}
          stats={stats}
          currentUser={currentUser}
          onLogout={handleLogout}
          theme={theme}
          onToggleTheme={toggleTheme}
          onSwitchToClient={() => setViewMode('client')}
          onCreateProduct={handleCreateProduct}
          onCreateRepair={handleCreateRepair}
          onUpdateRepairStatus={handleUpdateRepairStatus}
          onOpenReceipt={openReceipt}
          notify={notify}
        />
      )}

      {/* Admin Authentication Login Modal */}
      <AdminLoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        theme={theme}
        notify={notify}
      />

      {/* Floating Toast Notification */}
      {notification && (
        <div className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center gap-2.5 border transition-all animate-bounce ${
          notification.type === 'error'
            ? 'bg-rose-950/90 border-rose-500/60 text-rose-200'
            : theme === 'dark'
              ? 'bg-slate-900/95 border-blue-500/50 text-slate-100'
              : 'bg-white/95 border-blue-500/50 text-slate-900 shadow-blue-500/10'
        }`}>
          <span className={`w-2.5 h-2.5 rounded-full ${notification.type === 'error' ? 'bg-rose-400' : 'bg-blue-500'}`} />
          <span>{notification.message}</span>
        </div>
      )}

      {/* Printable Receipt Modal */}
      <PrintReceiptModal
        isOpen={receiptModal.isOpen}
        onClose={() => setReceiptModal({ isOpen: false, data: null, type: 'repair' })}
        data={receiptModal.data}
        type={receiptModal.type}
      />

    </div>
  );
}
