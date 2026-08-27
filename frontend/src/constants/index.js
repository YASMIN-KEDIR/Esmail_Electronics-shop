export const DEVICE_CATEGORIES = [
  { id: 'tv', name: 'Television (Smart/LED/LCD)', icon: 'Tv' },
  { id: 'receiver', name: 'Satellite Receiver & Decoder', icon: 'Radio' },
  { id: 'dish', name: 'Satellite Dish & LNB', icon: 'Disc' },
  { id: 'remote', name: 'Remote Controls', icon: 'Sliders' },
  { id: 'speaker', name: 'Speakers & Audio Systems', icon: 'Volume2' },
  { id: 'amplifier', name: 'Sound Amplifiers', icon: 'Activity' },
  { id: 'computer', name: 'Computers & Laptops', icon: 'Laptop' },
  { id: 'charger', name: 'Chargers & Power Adapters', icon: 'Zap' },
  { id: 'cables', name: 'Cables & Accessories', icon: 'Cable' },
  { id: 'components', name: 'Electronic Components & Boards', icon: 'Layers' }
];

export const PRODUCT_CATEGORIES = [
  'All Products',
  'Televisions',
  'Satellite Receivers',
  'Remote Controls',
  'Chargers & Adapters',
  'Speakers & Audio',
  'Cables & Accessories',
  'Spare Parts & Components'
];

export const REPAIR_STATUSES = {
  RECEIVED: { label: 'Received', color: 'bg-slate-700 text-slate-200 border-slate-600', step: 1 },
  DIAGNOSING: { label: 'Diagnosing', color: 'bg-amber-500/20 text-amber-300 border-amber-500/40', step: 2 },
  IN_REPAIR: { label: 'In Repair', color: 'bg-blue-500/20 text-blue-300 border-blue-500/40', step: 3 },
  READY_FOR_PICKUP: { label: 'Ready for Pickup', color: 'bg-teal-500/20 text-teal-300 border-teal-500/40', step: 4 },
  DELIVERED: { label: 'Delivered', color: 'bg-emerald-600/30 text-emerald-200 border-emerald-500/50', step: 5 },
  UNREPAIRABLE: { label: 'Unrepairable', color: 'bg-rose-900/40 text-rose-300 border-rose-700', step: 0 }
};

export const REPAIR_PRIORITIES = {
  LOW: { label: 'Low', color: 'text-slate-400 bg-slate-800 border-slate-700' },
  NORMAL: { label: 'Normal', color: 'text-blue-400 bg-blue-950/60 border-blue-800' },
  HIGH: { label: 'High', color: 'text-amber-400 bg-amber-950/60 border-amber-800' },
  URGENT: { label: 'Urgent', color: 'text-rose-400 bg-rose-950/60 border-rose-800' },
};

export const PAYMENT_METHODS = [
  { id: 'CASH', name: 'Cash Counter' },
  { id: 'BANK_TRANSFER', name: 'Bank (CBE / Awash)' },
  { id: 'MOBILE_PAYMENT', name: 'Telebirr' },
  { id: 'CHAPA', name: 'Chapa Online' }
];

export const DEMO_USERS = [
  { id: 1, name: 'System Admin', email: 'admin@electrotech.com', role: 'ADMIN', avatar: '🛡️' }
];

export const USER_ROLES = {
  ADMIN: { name: 'Admin', icon: 'Shield', permissions: ['all'] }
};
