/**
 * Mock data for frontend development before Supabase integration.
 * Replace these with real Supabase queries once tables are created.
 */

// ─── Mock Orders ────────────────────────────────────────────────
export const MOCK_ORDERS = [
  {
    id: 'ORD-001',
    tableNumber: 4,
    customerName: 'Arjun Sharma',
    status: 'preparing',
    items: [
      { name: 'Paneer Tikka',      qty: 2, price: 280 },
      { name: 'Butter Naan',       qty: 4, price: 60  },
      { name: 'Mango Lassi',       qty: 2, price: 120 },
    ],
    totalAmount: 900,
    createdAt: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
    notes: 'Less spicy please',
  },
  {
    id: 'ORD-002',
    tableNumber: 7,
    customerName: 'Priya Nair',
    status: 'pending',
    items: [
      { name: 'Dal Makhani',       qty: 1, price: 260 },
      { name: 'Jeera Rice',        qty: 1, price: 180 },
      { name: 'Gulab Jamun',       qty: 2, price: 80  },
    ],
    totalAmount: 600,
    createdAt: new Date(Date.now() - 3 * 60 * 1000).toISOString(),
    notes: '',
  },
  {
    id: 'ORD-003',
    tableNumber: 2,
    customerName: 'Rahul Verma',
    status: 'ready',
    items: [
      { name: 'Chicken Biryani',   qty: 2, price: 350 },
      { name: 'Raita',             qty: 1, price: 60  },
      { name: 'Coke',              qty: 2, price: 60  },
    ],
    totalAmount: 880,
    createdAt: new Date(Date.now() - 28 * 60 * 1000).toISOString(),
    notes: '',
  },
  {
    id: 'ORD-004',
    tableNumber: 11,
    customerName: 'Sneha Patil',
    status: 'delivered',
    items: [
      { name: 'Masala Dosa',       qty: 3, price: 140 },
      { name: 'Filter Coffee',     qty: 3, price: 80  },
    ],
    totalAmount: 660,
    createdAt: new Date(Date.now() - 55 * 60 * 1000).toISOString(),
    notes: 'Extra chutney',
  },
  {
    id: 'ORD-005',
    tableNumber: 5,
    customerName: 'Vikram Singh',
    status: 'confirmed',
    items: [
      { name: 'Tandoori Chicken',  qty: 1, price: 450 },
      { name: 'Garlic Naan',       qty: 3, price: 70  },
      { name: 'Virgin Mojito',     qty: 2, price: 160 },
    ],
    totalAmount: 1030,
    createdAt: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
    notes: '',
  },
  {
    id: 'ORD-006',
    tableNumber: 9,
    customerName: 'Kavya Reddy',
    status: 'cancelled',
    items: [
      { name: 'Veg Burger',        qty: 2, price: 200 },
    ],
    totalAmount: 400,
    createdAt: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
    notes: '',
  },
]

// ─── Mock Tables ────────────────────────────────────────────────
export const MOCK_TABLES = [
  { id: 'T1',  tableNumber: 1,  status: 'available', capacity: 2, currentOrderId: null  },
  { id: 'T2',  tableNumber: 2,  status: 'occupied',  capacity: 4, currentOrderId: 'ORD-003' },
  { id: 'T3',  tableNumber: 3,  status: 'available', capacity: 4, currentOrderId: null  },
  { id: 'T4',  tableNumber: 4,  status: 'occupied',  capacity: 6, currentOrderId: 'ORD-001' },
  { id: 'T5',  tableNumber: 5,  status: 'occupied',  capacity: 4, currentOrderId: 'ORD-005' },
  { id: 'T6',  tableNumber: 6,  status: 'reserved',  capacity: 8, currentOrderId: null  },
  { id: 'T7',  tableNumber: 7,  status: 'occupied',  capacity: 2, currentOrderId: 'ORD-002' },
  { id: 'T8',  tableNumber: 8,  status: 'available', capacity: 2, currentOrderId: null  },
  { id: 'T9',  tableNumber: 9,  status: 'available', capacity: 4, currentOrderId: null  },
  { id: 'T10', tableNumber: 10, status: 'reserved',  capacity: 4, currentOrderId: null  },
  { id: 'T11', tableNumber: 11, status: 'available', capacity: 6, currentOrderId: null  },
  { id: 'T12', tableNumber: 12, status: 'available', capacity: 6, currentOrderId: null  },
]

// ─── Mock Menu Items ────────────────────────────────────────────
export const MOCK_MENU_ITEMS = [
  { id: 'MI-01', name: 'Paneer Tikka',     category: 'starters', price: 280, isVeg: true,  isAvailable: true,  tags: ['popular', 'spicy'] },
  { id: 'MI-02', name: 'Chicken 65',       category: 'starters', price: 320, isVeg: false, isAvailable: true,  tags: ['spicy'] },
  { id: 'MI-03', name: 'Dal Makhani',      category: 'mains',    price: 260, isVeg: true,  isAvailable: true,  tags: ['bestseller'] },
  { id: 'MI-04', name: 'Butter Chicken',   category: 'mains',    price: 380, isVeg: false, isAvailable: true,  tags: ['bestseller'] },
  { id: 'MI-05', name: 'Chicken Biryani',  category: 'rice',     price: 350, isVeg: false, isAvailable: true,  tags: ['popular'] },
  { id: 'MI-06', name: 'Veg Biryani',      category: 'rice',     price: 280, isVeg: true,  isAvailable: true,  tags: []         },
  { id: 'MI-07', name: 'Butter Naan',      category: 'breads',   price: 60,  isVeg: true,  isAvailable: true,  tags: []         },
  { id: 'MI-08', name: 'Garlic Naan',      category: 'breads',   price: 70,  isVeg: true,  isAvailable: true,  tags: ['popular'] },
  { id: 'MI-09', name: 'Mango Lassi',      category: 'beverages',price: 120, isVeg: true,  isAvailable: true,  tags: ['cold']   },
  { id: 'MI-10', name: 'Gulab Jamun',      category: 'desserts', price: 80,  isVeg: true,  isAvailable: false, tags: []         },
]

// ─── Mock Revenue Analytics ─────────────────────────────────────
export const MOCK_REVENUE_WEEKLY = [
  { day: 'Mon', revenue: 12400, orders: 18 },
  { day: 'Tue', revenue: 9800,  orders: 14 },
  { day: 'Wed', revenue: 15200, orders: 22 },
  { day: 'Thu', revenue: 11600, orders: 17 },
  { day: 'Fri', revenue: 18900, orders: 28 },
  { day: 'Sat', revenue: 24300, orders: 36 },
  { day: 'Sun', revenue: 21700, orders: 31 },
]

export const MOCK_REVENUE_MONTHLY = [
  { month: 'Jan', revenue: 182000, orders: 280 },
  { month: 'Feb', revenue: 165000, orders: 252 },
  { month: 'Mar', revenue: 198000, orders: 308 },
  { month: 'Apr', revenue: 210000, orders: 334 },
  { month: 'May', revenue: 113900, orders: 166 }, // current partial
]

// ─── Mock Dashboard Stats ───────────────────────────────────────
export const MOCK_STATS = {
  todayRevenue:    { value: 24300, change: +18.4, unit: '₹' },
  todayOrders:     { value: 36,    change: +12.5, unit: ''  },
  avgOrderValue:   { value: 675,   change: +5.2,  unit: '₹' },
  tablesOccupied:  { value: 4,     total: 12,     unit: ''  },
}

// ─── Mock Billing ───────────────────────────────────────────────
export const MOCK_BILLING = {
  currentPlan: 'Pro',
  renewalDate: '2026-06-12',
  monthlyAmount: 2999,
  invoices: [
    { id: 'INV-001', date: '2026-05-01', amount: 2999, status: 'paid'    },
    { id: 'INV-002', date: '2026-04-01', amount: 2999, status: 'paid'    },
    { id: 'INV-003', date: '2026-03-01', amount: 2999, status: 'paid'    },
    { id: 'INV-004', date: '2026-02-01', amount: 1999, status: 'paid'    },
  ],
}
