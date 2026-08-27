import axios from 'axios';

const API_BASE = '/api';

const apiClient = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

const DEFAULT_PRODUCTS = [
  {
    id: 101,
    name: 'Samsung 55" Crystal 4K UHD Smart TV',
    category: 'Televisions',
    sku: 'SAM-55CU7000-4K',
    price: 58000,
    cost_price: 49000,
    stock_quantity: 8,
    min_stock: 2,
    unit: 'Pcs',
    is_spare_part: false,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&auto=format&fit=crop&q=60',
    description: '55 Inch Crystal UHD 4K Resolution with HDR10+, Smart Hub, YouTube & Netflix apps with 1 Year Official Warranty.'
  },
  {
    id: 102,
    name: 'Apple iPhone 14 Pro Max OLED Screen Assembly',
    category: 'Spare Parts & Components',
    sku: 'SP-IPH14PM-OLED',
    price: 13500,
    cost_price: 10500,
    stock_quantity: 14,
    min_stock: 3,
    unit: 'Pcs',
    is_spare_part: true,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=60',
    description: 'Original Super Retina XDR OLED display with ProMotion 120Hz, includes digitizer touch panel and water-resistant adhesive.'
  },
  {
    id: 103,
    name: 'StarSat SR-4080HD Satellite Decoder & Receiver',
    category: 'Satellite Receivers',
    sku: 'REC-STARSAT-4080',
    price: 2600,
    cost_price: 1900,
    stock_quantity: 25,
    min_stock: 5,
    unit: 'Pcs',
    is_spare_part: false,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop&q=60',
    description: 'Full HD 1080p Digital Satellite Receiver with dual USB, WiFi antenna support, YouTube and PVR recording functionality.'
  },
  {
    id: 104,
    name: 'JBL Flip 6 Waterproof Bluetooth Speaker',
    category: 'Speakers & Audio',
    sku: 'AUD-JBL-FLIP6',
    price: 8900,
    cost_price: 6800,
    stock_quantity: 12,
    min_stock: 3,
    unit: 'Pcs',
    is_spare_part: false,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&auto=format&fit=crop&q=60',
    description: 'Original JBL Pro Sound with 2-way speaker system, IP67 waterproof & dustproof rating, 12 hours of playtime on single charge.'
  },
  {
    id: 105,
    name: 'Anker PowerCore 20,000mAh 20W PD Fast Power Bank',
    category: 'Chargers & Adapters',
    sku: 'CHG-ANKER-20K',
    price: 3400,
    cost_price: 2400,
    stock_quantity: 30,
    min_stock: 6,
    unit: 'Pcs',
    is_spare_part: false,
    image: 'https://images.unsplash.com/photo-1609592426505-19e487cf863a?w=800&auto=format&fit=crop&q=60',
    description: 'Ultra-high capacity portable charger with USB-C Power Delivery (20W) for fast charging iPhones, Samsung, and iPads.'
  },
  {
    id: 106,
    name: 'Samsung Smart Voice Bluetooth Magic Remote',
    category: 'Remote Controls',
    sku: 'RMT-SAM-VOICE-BT',
    price: 1100,
    cost_price: 700,
    stock_quantity: 40,
    min_stock: 8,
    unit: 'Pcs',
    is_spare_part: false,
    image: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&auto=format&fit=crop&q=60',
    description: 'Universal solar and USB-C rechargeable smart remote for Samsung UHD, QLED, and Neo QLED TVs with voice search button.'
  },
  {
    id: 107,
    name: 'Sony & Samsung 4K TV Power Board & Main PCB Assembly',
    category: 'Spare Parts & Components',
    sku: 'SP-SONY-PSU-4K',
    price: 4800,
    cost_price: 3500,
    stock_quantity: 6,
    min_stock: 2,
    unit: 'Pcs',
    is_spare_part: true,
    image: '/images/tv-repair-bench.jpg',
    description: 'Tested OEM Replacement Power Supply & Main Board for 43" - 65" Sony and Samsung 4K LED TVs with schematic circuit verification.'
  },
  {
    id: 108,
    name: 'Braided HDMI 2.1 Ultra High-Speed 8K Cable (3M)',
    category: 'Cables & Accessories',
    sku: 'CAB-HDMI21-8K3M',
    price: 750,
    cost_price: 450,
    stock_quantity: 50,
    min_stock: 10,
    unit: 'Pcs',
    is_spare_part: false,
    image: 'https://images.unsplash.com/photo-1541689592655-f5f52825a3b8?w=800&auto=format&fit=crop&q=60',
    description: '48Gbps bandwidth supporting 8K@60Hz and 4K@120Hz with eARC, HDR10+, Dynamic HDR, and gold-plated connectors.'
  }
];

const DEFAULT_REPAIRS = [
  {
    id: 201,
    repair_no: 'REP-2026-0001',
    received_date: '2026-08-25',
    status: 'IN_REPAIR',
    priority: 'HIGH',
    customer: { id: 1, name: 'Abebe Kebede', phone: '0911223344', address: 'Bole, Addis Ababa' },
    device: { id: 1, category: 'tv', brand: 'Samsung', model: '55" Crystal 4K LED', serial_no: 'SAM-TV-98831', condition_notes: 'Clean screen, no power indication' },
    image: '/images/tv-repair-bench.jpg',
    diagnosis: {
      problem_found: 'Blown capacitor on secondary power supply and dimmed backlight array',
      root_cause: 'Power surge during storm',
      recommended_solution: 'Replaced power capacitors & installed new LED strip array with multimeter testing',
      labor_cost: 1200,
      parts_cost: 2400,
      total_cost: 3600
    },
    activities: [
      { timestamp: '2026-08-25 10:30 AM', user: 'Esmail (Lead Tech)', action: 'Device inspected & intake ticket registered on workbench.' },
      { timestamp: '2026-08-25 03:15 PM', user: 'Esmail (Lead Tech)', action: 'Circuit diagnosis completed: Power PCB component fault identified using schematics.' },
      { timestamp: '2026-08-26 11:00 AM', user: 'Esmail (Lead Tech)', action: 'New replacement parts installed. Diagnostic power tests running.' }
    ],
    paid_amount: 1500,
    payment_status: 'PARTIAL'
  },
  {
    id: 202,
    repair_no: 'REP-2026-0002',
    received_date: '2026-08-26',
    status: 'READY_FOR_PICKUP',
    priority: 'URGENT',
    customer: { id: 2, name: 'Sara Tadesse', phone: '0922334455', address: 'Megenagna, Addis Ababa' },
    device: { id: 2, category: 'computer', brand: 'Apple', model: 'MacBook Pro M1 14"', serial_no: 'MBP-M1-5521', condition_notes: 'Minor scratch on lid' },
    image: '/images/tech-soldering.jpg',
    diagnosis: {
      problem_found: 'Liquid spill on keyboard, trackpad unresponsive',
      root_cause: 'Corrosion on trackpad flex cable connector',
      recommended_solution: 'Micro-soldering repair, ultrasonic board clean & new OEM trackpad cable',
      labor_cost: 1500,
      parts_cost: 1800,
      total_cost: 3300
    },
    activities: [
      { timestamp: '2026-08-26 09:00 AM', user: 'Reception', action: 'Device intake recorded with urgent turnaround.' },
      { timestamp: '2026-08-26 02:00 PM', user: 'Esmail (Lead Tech)', action: 'Precision micro-soldering and ultrasonic cleaning done.' },
      { timestamp: '2026-08-27 09:30 AM', user: 'Quality Assurance', action: 'All stress tests passed. Device cleaned and ready for pickup.' }
    ],
    paid_amount: 3300,
    payment_status: 'PAID'
  }
];

const getStored = (key) => {
  try {
    const data = localStorage.getItem(`esmail_${key}`);
    if (data) return JSON.parse(data);
  } catch (e) {}

  if (key === 'products') return DEFAULT_PRODUCTS;
  if (key === 'repairs') return DEFAULT_REPAIRS;
  return [];
};

const setStored = (key, val) => {
  try {
    localStorage.setItem(`esmail_${key}`, JSON.stringify(val));
  } catch (e) {}
};

export const api = {
  // Authentication
  async login(email, password) {
    try {
      const res = await apiClient.post('/login', { email, password });
      if (res.data?.success) {
        localStorage.setItem('esmail_auth_user', JSON.stringify(res.data.data.user));
        localStorage.setItem('esmail_auth_token', res.data.data.token);
        return res.data.data.user;
      }
    } catch (e) {
      if (e.response?.data?.message) {
        throw new Error(e.response.data.message);
      }
    }

    // Local fallback accounts
    const demoMap = {
      'admin@electrotech.com': { name: 'Esmail Admin', role: 'ADMIN', avatar: '🛡️', email: 'admin@electrotech.com' },
      'owner@electrotech.com': { name: 'Esmail Shop Owner', role: 'OWNER', avatar: '👨‍💼', email: 'owner@electrotech.com' },
      'tech@electrotech.com': { name: 'Lead Technician', role: 'TECHNICIAN', avatar: '👨‍🔧', email: 'tech@electrotech.com' },
      'sales@electrotech.com': { name: 'Sales & POS Cashier', role: 'SALES', avatar: '👩‍💻', email: 'sales@electrotech.com' },
      'reception@electrotech.com': { name: 'Front Desk Reception', role: 'RECEPTIONIST', avatar: '👩‍💼', email: 'reception@electrotech.com' },
    };

    if (demoMap[email] && password === 'password123') {
      const user = demoMap[email];
      localStorage.setItem('esmail_auth_user', JSON.stringify(user));
      localStorage.setItem('esmail_auth_token', 'local_demo_token');
      return user;
    }

    throw new Error('Invalid email or password credentials. Please use demo credentials.');
  },

  async logout() {
    try {
      await apiClient.post('/logout');
    } catch (e) {}
    localStorage.removeItem('esmail_auth_user');
    localStorage.removeItem('esmail_auth_token');
    return true;
  },

  getCurrentUser() {
    try {
      const user = localStorage.getItem('esmail_auth_user');
      return user ? JSON.parse(user) : null;
    } catch (e) {
      return null;
    }
  },

  // Stats & Dashboard
  async getDashboardStats() {
    try {
      const res = await apiClient.get('/dashboard');
      if (res.data?.success) return res.data.data;
    } catch (e) {}

    const repairs = getStored('repairs');
    const sales = getStored('sales');
    const customers = getStored('customers');
    const products = getStored('products');

    const totalSalesRev = sales.reduce((acc, s) => acc + (Number(s.total) || 0), 0);
    const totalRepairRev = repairs.reduce((acc, r) => acc + (Number(r.paid_amount) || 0), 0);
    const pendingRepairs = repairs.filter(r => ['RECEIVED', 'DIAGNOSING', 'WAITING_APPROVAL', 'IN_REPAIR', 'WAITING_PARTS'].includes(r.status)).length;
    const readyPickup = repairs.filter(r => r.status === 'READY_FOR_PICKUP').length;
    const activeRepairs = repairs.filter(r => r.status === 'IN_REPAIR').length;
    const outstandingPayments = repairs.reduce((acc, r) => {
      const tot = Number(r.diagnosis?.total_cost) || 0;
      const paid = Number(r.paid_amount) || 0;
      return acc + Math.max(0, tot - paid);
    }, 0);

    return {
      today_sales: totalSalesRev,
      today_repair_revenue: totalRepairRev,
      pending_repairs: pendingRepairs,
      ready_for_pickup: readyPickup,
      active_repairs: activeRepairs,
      total_customers: customers.length,
      outstanding_payments: outstandingPayments,
      low_stock_count: products.filter(p => p.stock_quantity <= p.min_stock).length
    };
  },

  // Customers
  async getCustomers() {
    try {
      const res = await apiClient.get('/customers');
      if (res.data?.success) {
        setStored('customers', res.data.data);
        return res.data.data;
      }
    } catch (e) {}
    return getStored('customers');
  },

  async createCustomer(customerData) {
    try {
      const res = await apiClient.post('/customers', customerData);
      if (res.data?.success) {
        const list = getStored('customers');
        list.unshift(res.data.data);
        setStored('customers', list);
        return res.data.data;
      }
    } catch (e) {}

    const list = getStored('customers');
    const newCust = {
      id: Date.now(),
      customer_no: `CUST-${String(list.length + 1).padStart(4, '0')}`,
      ...customerData,
      total_spent: 0,
      pending_balance: 0,
      created_at: new Date().toISOString().split('T')[0]
    };
    list.unshift(newCust);
    setStored('customers', list);
    return newCust;
  },

  // Electronic Devices
  async getDevices() {
    try {
      const res = await apiClient.get('/devices');
      if (res.data?.success) {
        setStored('devices', res.data.data);
        return res.data.data;
      }
    } catch (e) {}
    return getStored('devices');
  },

  async createDevice(deviceData) {
    try {
      const res = await apiClient.post('/devices', deviceData);
      if (res.data?.success) {
        const list = getStored('devices');
        list.unshift(res.data.data);
        setStored('devices', list);
        return res.data.data;
      }
    } catch (e) {}

    const list = getStored('devices');
    const newDev = {
      id: Date.now(),
      ...deviceData,
      created_at: new Date().toISOString().split('T')[0]
    };
    list.unshift(newDev);
    setStored('devices', list);
    return newDev;
  },

  // Repairs
  async getRepairs() {
    try {
      const res = await apiClient.get('/repairs');
      if (res.data?.success) {
        setStored('repairs', res.data.data);
        return res.data.data;
      }
    } catch (e) {}
    return getStored('repairs');
  },

  async createRepair(repairData) {
    try {
      const res = await apiClient.post('/repairs', repairData);
      if (res.data?.success) {
        const list = getStored('repairs');
        list.unshift(res.data.data);
        setStored('repairs', list);
        return res.data.data;
      }
    } catch (e) {}

    const list = getStored('repairs');
    const year = new Date().getFullYear();
    const newRep = {
      id: Date.now(),
      repair_no: `REP-${year}-${String(list.length + 1).padStart(6, '0')}`,
      received_date: new Date().toISOString().split('T')[0],
      status: 'RECEIVED',
      priority: repairData.priority || 'NORMAL',
      customer_id: repairData.customer_id,
      device_id: repairData.device_id,
      technician_id: repairData.technician_id || 1,
      technician_name: repairData.technician_name || 'Assigned Tech',
      diagnosis: {
        problem_found: '',
        root_cause: '',
        recommended_solution: '',
        labor_cost: Number(repairData.estimated_labor) || 0,
        parts_cost: 0,
        service_fee: 0,
        discount: 0,
        total_cost: Number(repairData.estimated_labor) || 0
      },
      parts_used: [],
      activities: [
        {
          timestamp: new Date().toLocaleString(),
          user: repairData.created_by || 'Staff',
          action: `Device registered into shop. Complaint: "${repairData.complaint || 'Diagnostic inspection requested'}"`
        }
      ],
      customer_approval: 'PENDING',
      warranty_days: 30,
      paid_amount: 0,
      payment_status: 'UNPAID'
    };
    list.unshift(newRep);
    setStored('repairs', list);
    return newRep;
  },

  async updateRepairStatus(repairId, newStatus, actionNote = '', userName = 'Technician') {
    try {
      const res = await apiClient.patch(`/repairs/${repairId}/status`, { status: newStatus, note: actionNote, user: userName });
      if (res.data?.success) return res.data.data;
    } catch (e) {}

    const list = getStored('repairs');
    const idx = list.findIndex(r => r.id === Number(repairId));
    if (idx === -1) return null;

    list[idx].status = newStatus;
    list[idx].activities = list[idx].activities || [];
    list[idx].activities.unshift({
      timestamp: new Date().toLocaleString(),
      user: userName,
      action: actionNote || `Status updated to: ${newStatus}`
    });

    setStored('repairs', list);
    return list[idx];
  },

  async updateDiagnosis(repairId, diagnosisData, userName = 'Technician') {
    try {
      const res = await apiClient.patch(`/repairs/${repairId}/diagnosis`, { ...diagnosisData, user: userName });
      if (res.data?.success) return res.data.data;
    } catch (e) {}

    const list = getStored('repairs');
    const idx = list.findIndex(r => r.id === Number(repairId));
    if (idx === -1) return null;

    const partsCost = (list[idx].parts_used || []).reduce((acc, p) => acc + (p.unit_price * p.quantity), 0);
    const labor = Number(diagnosisData.labor_cost) || 0;
    const discount = Number(diagnosisData.discount) || 0;
    const total = Math.max(0, partsCost + labor - discount);

    list[idx].diagnosis = {
      ...list[idx].diagnosis,
      ...diagnosisData,
      parts_cost: partsCost,
      total_cost: total
    };

    list[idx].activities = list[idx].activities || [];
    list[idx].activities.unshift({
      timestamp: new Date().toLocaleString(),
      user: userName,
      action: `Diagnosis updated. Labor: ${labor} ETB, Total: ${total} ETB.`
    });

    setStored('repairs', list);
    return list[idx];
  },

  async addPartToRepair(repairId, product, quantity = 1, userName = 'Technician') {
    try {
      const res = await apiClient.post(`/repairs/${repairId}/parts`, { product_id: product.id, quantity, user: userName });
      if (res.data?.success) return res.data.data;
    } catch (e) {}

    const list = getStored('repairs');
    const idx = list.findIndex(r => r.id === Number(repairId));
    if (idx === -1) return null;

    list[idx].parts_used = list[idx].parts_used || [];
    list[idx].parts_used.push({
      product_id: product.id,
      name: product.name,
      quantity,
      unit_price: product.price,
      subtotal: product.price * quantity
    });

    const partsCost = list[idx].parts_used.reduce((acc, p) => acc + p.subtotal, 0);
    const labor = Number(list[idx].diagnosis?.labor_cost) || 0;
    const discount = Number(list[idx].diagnosis?.discount) || 0;
    list[idx].diagnosis.parts_cost = partsCost;
    list[idx].diagnosis.total_cost = Math.max(0, partsCost + labor - discount);

    setStored('repairs', list);
    return list[idx];
  },

  async processRepairPayment(repairId, amount, paymentMethod = 'CASH', userName = 'Staff') {
    try {
      const res = await apiClient.post(`/repairs/${repairId}/payment`, { amount, payment_method: paymentMethod, user: userName });
      if (res.data?.success) return res.data.data;
    } catch (e) {}

    const list = getStored('repairs');
    const idx = list.findIndex(r => r.id === Number(repairId));
    if (idx === -1) return null;

    list[idx].paid_amount = (Number(list[idx].paid_amount) || 0) + Number(amount);
    const totalCost = Number(list[idx].diagnosis?.total_cost) || 0;
    list[idx].payment_status = list[idx].paid_amount >= totalCost ? 'PAID' : 'PARTIAL';

    list[idx].activities = list[idx].activities || [];
    list[idx].activities.unshift({
      timestamp: new Date().toLocaleString(),
      user: userName,
      action: `Payment of ${amount} ETB received via ${paymentMethod}.`
    });

    setStored('repairs', list);
    return list[idx];
  },

  async deliverDevice(repairId, deliveredBy = 'Staff', recipientNotes = 'Customer accepted device.') {
    try {
      const res = await apiClient.post(`/repairs/${repairId}/deliver`, { delivered_by: deliveredBy, notes: recipientNotes });
      if (res.data?.success) return res.data.data;
    } catch (e) {}

    const list = getStored('repairs');
    const idx = list.findIndex(r => r.id === Number(repairId));
    if (idx === -1) return null;

    list[idx].status = 'DELIVERED';
    list[idx].delivered_at = new Date().toLocaleString();
    list[idx].delivered_by = deliveredBy;

    setStored('repairs', list);
    return list[idx];
  },

  // Products & Spare Parts
  async getProducts() {
    try {
      const res = await apiClient.get('/products');
      if (res.data?.success) {
        setStored('products', res.data.data);
        return res.data.data;
      }
    } catch (e) {}
    return getStored('products');
  },

  async createProduct(productData) {
    try {
      const res = await apiClient.post('/products', productData);
      if (res.data?.success) {
        const list = getStored('products');
        list.unshift(res.data.data);
        setStored('products', list);
        return res.data.data;
      }
    } catch (e) {}

    const list = getStored('products');
    const newProd = {
      id: Date.now(),
      ...productData,
      price: Number(productData.price) || 0,
      cost_price: Number(productData.cost_price) || 0,
      stock_quantity: Number(productData.stock_quantity) || 0,
      min_stock: Number(productData.min_stock) || 3
    };
    list.unshift(newProd);
    setStored('products', list);
    return newProd;
  },

  async updateProduct(id, productData) {
    try {
      const res = await apiClient.put(`/products/${id}`, productData);
      if (res.data?.success) return res.data.data;
    } catch (e) {}

    const list = getStored('products');
    const idx = list.findIndex(p => p.id === Number(id));
    if (idx === -1) return null;
    list[idx] = { ...list[idx], ...productData };
    setStored('products', list);
    return list[idx];
  },

  // Retail Sales / POS
  async getSales() {
    try {
      const res = await apiClient.get('/sales');
      if (res.data?.success) {
        setStored('sales', res.data.data);
        return res.data.data;
      }
    } catch (e) {}
    return getStored('sales');
  },

  async createSale(saleData) {
    try {
      const res = await apiClient.post('/sales', saleData);
      if (res.data?.success) {
        const list = getStored('sales');
        list.unshift(res.data.data);
        setStored('sales', list);
        return res.data.data;
      }
    } catch (e) {}

    const list = getStored('sales');
    const year = new Date().getFullYear();
    const newSale = {
      id: Date.now(),
      invoice_no: `INV-${year}-${String(list.length + 1).padStart(6, '0')}`,
      ...saleData,
      status: 'PAID',
      created_at: new Date().toLocaleString()
    };
    list.unshift(newSale);
    setStored('sales', list);
    return newSale;
  }
};
