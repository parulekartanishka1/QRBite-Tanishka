/**
 * Mock data for frontend development before Supabase integration.
 *
 * IMPORTANT: All shapes here mirror the Supabase schema exactly.
 * When replacing with real DB calls, the field names must not change.
 *
 * Schema version: 2.0
 */

// ─── Mock Menu Categories ────────────────────────────────────────
// Mirrors: public.menu_categories
export const MOCK_CATEGORIES = [
  { id: 'cat-01', name: 'Starters',       display_order: 1, created_at: '2026-01-01T00:00:00Z' },
  { id: 'cat-02', name: 'Mains',          display_order: 2, created_at: '2026-01-01T00:00:00Z' },
  { id: 'cat-03', name: 'Breads',         display_order: 3, created_at: '2026-01-01T00:00:00Z' },
  { id: 'cat-04', name: 'Rice & Biryani', display_order: 4, created_at: '2026-01-01T00:00:00Z' },
  { id: 'cat-05', name: 'Beverages',      display_order: 5, created_at: '2026-01-01T00:00:00Z' },
  { id: 'cat-06', name: 'Desserts',       display_order: 6, created_at: '2026-01-01T00:00:00Z' },
]

// ─── Mock Menu Items ─────────────────────────────────────────────
// Mirrors: public.menu_items
// category_id references MOCK_CATEGORIES.id (replaces old `category` text field)
export const MOCK_MENU_ITEMS = [
  {
    id: 'mi-01', category_id: 'cat-01',
    name: 'Paneer Tikka',   description: 'Marinated paneer cubes grilled in a tandoor',
    price: 280, is_veg: true,  is_available: true,  tags: ['popular', 'spicy'],
    image_url: null, created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'mi-02', category_id: 'cat-01',
    name: 'Chicken 65',     description: 'Crispy deep-fried chicken with curry leaves',
    price: 320, is_veg: false, is_available: true,  tags: ['spicy'],
    image_url: null, created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'mi-03', category_id: 'cat-02',
    name: 'Dal Makhani',    description: 'Slow-cooked black lentils in butter and cream',
    price: 260, is_veg: true,  is_available: true,  tags: ['bestseller'],
    image_url: null, created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'mi-04', category_id: 'cat-02',
    name: 'Butter Chicken', description: 'Tender chicken in a rich tomato-cream gravy',
    price: 380, is_veg: false, is_available: true,  tags: ['bestseller'],
    image_url: null, created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'mi-05', category_id: 'cat-04',
    name: 'Chicken Biryani',description: 'Fragrant basmati rice with spiced chicken',
    price: 350, is_veg: false, is_available: true,  tags: ['popular'],
    image_url: null, created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'mi-06', category_id: 'cat-04',
    name: 'Veg Biryani',    description: 'Fragrant basmati rice with seasonal vegetables',
    price: 280, is_veg: true,  is_available: true,  tags: [],
    image_url: null, created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'mi-07', category_id: 'cat-03',
    name: 'Butter Naan',    description: 'Leavened bread brushed with butter',
    price: 60,  is_veg: true,  is_available: true,  tags: [],
    image_url: null, created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'mi-08', category_id: 'cat-03',
    name: 'Garlic Naan',    description: 'Leavened bread topped with garlic and butter',
    price: 70,  is_veg: true,  is_available: true,  tags: ['popular'],
    image_url: null, created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'mi-09', category_id: 'cat-05',
    name: 'Mango Lassi',    description: 'Chilled yogurt drink blended with sweet mango',
    price: 120, is_veg: true,  is_available: true,  tags: ['cold'],
    image_url: null, created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'mi-10', category_id: 'cat-06',
    name: 'Gulab Jamun',    description: 'Soft milk-solid dumplings in rose sugar syrup',
    price: 80,  is_veg: true,  is_available: false, tags: [],
    image_url: null, created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z',
  },
]

// ─── Mock Tables ─────────────────────────────────────────────────
// Mirrors: public.tables
export const MOCK_TABLES = [
  { id: 't-01', table_number: 1,  capacity: 2, status: 'available', qr_code_url: null, created_at: '2026-01-01T00:00:00Z' },
  { id: 't-02', table_number: 2,  capacity: 4, status: 'occupied',  qr_code_url: null, created_at: '2026-01-01T00:00:00Z' },
  { id: 't-03', table_number: 3,  capacity: 4, status: 'available', qr_code_url: null, created_at: '2026-01-01T00:00:00Z' },
  { id: 't-04', table_number: 4,  capacity: 6, status: 'occupied',  qr_code_url: null, created_at: '2026-01-01T00:00:00Z' },
  { id: 't-05', table_number: 5,  capacity: 4, status: 'occupied',  qr_code_url: null, created_at: '2026-01-01T00:00:00Z' },
  { id: 't-06', table_number: 6,  capacity: 8, status: 'reserved',  qr_code_url: null, created_at: '2026-01-01T00:00:00Z' },
  { id: 't-07', table_number: 7,  capacity: 2, status: 'occupied',  qr_code_url: null, created_at: '2026-01-01T00:00:00Z' },
  { id: 't-08', table_number: 8,  capacity: 2, status: 'available', qr_code_url: null, created_at: '2026-01-01T00:00:00Z' },
  { id: 't-09', table_number: 9,  capacity: 4, status: 'available', qr_code_url: null, created_at: '2026-01-01T00:00:00Z' },
  { id: 't-10', table_number: 10, capacity: 4, status: 'reserved',  qr_code_url: null, created_at: '2026-01-01T00:00:00Z' },
  { id: 't-11', table_number: 11, capacity: 6, status: 'available', qr_code_url: null, created_at: '2026-01-01T00:00:00Z' },
  { id: 't-12', table_number: 12, capacity: 6, status: 'available', qr_code_url: null, created_at: '2026-01-01T00:00:00Z' },
]

// ─── Mock Orders ─────────────────────────────────────────────────
// Mirrors: public.orders (joined with public.order_items as `items`)
// order_number: human-readable, shown to kitchen and admin
// customer_phone: required at order placement
// items: denormalised join for frontend convenience (from order_items + menu_items snapshot)
export const MOCK_ORDERS = [
  {
    id: 'ord-uuid-001',
    order_number: 'ORD-001',
    table_id: 't-04',
    table_number: 4,            // denormalised join — available after DB join
    customer_name: 'Arjun Sharma',
    customer_phone: '9876543210',
    status: 'preparing',
    notes: 'Less spicy please',
    total_amount: 900,
    payment_method: null,
    payment_status: 'unpaid',
    created_at: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
    items: [
      { id: 'oi-001-1', order_id: 'ord-uuid-001', menu_item_id: 'mi-01', item_name: 'Paneer Tikka', item_price: 280, quantity: 2, subtotal: 560 },
      { id: 'oi-001-2', order_id: 'ord-uuid-001', menu_item_id: 'mi-07', item_name: 'Butter Naan',  item_price: 60,  quantity: 4, subtotal: 240 },
      { id: 'oi-001-3', order_id: 'ord-uuid-001', menu_item_id: 'mi-09', item_name: 'Mango Lassi',  item_price: 120, quantity: 1, subtotal: 120 },
    ],
  },
  {
    id: 'ord-uuid-002',
    order_number: 'ORD-002',
    table_id: 't-07',
    table_number: 7,
    customer_name: 'Priya Nair',
    customer_phone: '9123456780',
    status: 'pending',
    notes: '',
    total_amount: 600,
    payment_method: null,
    payment_status: 'unpaid',
    created_at: new Date(Date.now() - 3 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 3 * 60 * 1000).toISOString(),
    items: [
      { id: 'oi-002-1', order_id: 'ord-uuid-002', menu_item_id: 'mi-03', item_name: 'Dal Makhani', item_price: 260, quantity: 1, subtotal: 260 },
      { id: 'oi-002-2', order_id: 'ord-uuid-002', menu_item_id: 'mi-06', item_name: 'Veg Biryani', item_price: 280, quantity: 1, subtotal: 280 },
      { id: 'oi-002-3', order_id: 'ord-uuid-002', menu_item_id: 'mi-10', item_name: 'Gulab Jamun', item_price: 80,  quantity: 1, subtotal: 80  },
    ],
  },
  {
    id: 'ord-uuid-003',
    order_number: 'ORD-003',
    table_id: 't-02',
    table_number: 2,
    customer_name: 'Rahul Verma',
    customer_phone: '9988776655',
    status: 'ready',
    notes: '',
    total_amount: 880,
    payment_method: null,
    payment_status: 'unpaid',
    created_at: new Date(Date.now() - 28 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    items: [
      { id: 'oi-003-1', order_id: 'ord-uuid-003', menu_item_id: 'mi-05', item_name: 'Chicken Biryani', item_price: 350, quantity: 2, subtotal: 700 },
      { id: 'oi-003-2', order_id: 'ord-uuid-003', menu_item_id: 'mi-09', item_name: 'Mango Lassi',     item_price: 120, quantity: 1, subtotal: 120 },
      { id: 'oi-003-3', order_id: 'ord-uuid-003', menu_item_id: null,    item_name: 'Coke',            item_price: 60,  quantity: 1, subtotal: 60  },
    ],
  },
  {
    id: 'ord-uuid-004',
    order_number: 'ORD-004',
    table_id: 't-11',
    table_number: 11,
    customer_name: 'Sneha Patil',
    customer_phone: '9001122334',
    status: 'delivered',
    notes: 'Extra chutney',
    total_amount: 660,
    payment_method: 'upi',
    payment_status: 'paid',
    created_at: new Date(Date.now() - 55 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    items: [
      { id: 'oi-004-1', order_id: 'ord-uuid-004', menu_item_id: null,    item_name: 'Masala Dosa',    item_price: 140, quantity: 3, subtotal: 420 },
      { id: 'oi-004-2', order_id: 'ord-uuid-004', menu_item_id: null,    item_name: 'Filter Coffee',  item_price: 80,  quantity: 3, subtotal: 240 },
    ],
  },
  {
    id: 'ord-uuid-005',
    order_number: 'ORD-005',
    table_id: 't-05',
    table_number: 5,
    customer_name: 'Vikram Singh',
    customer_phone: '9765432100',
    status: 'confirmed',
    notes: '',
    total_amount: 1030,
    payment_method: null,
    payment_status: 'unpaid',
    created_at: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
    items: [
      { id: 'oi-005-1', order_id: 'ord-uuid-005', menu_item_id: null,    item_name: 'Tandoori Chicken', item_price: 450, quantity: 1, subtotal: 450 },
      { id: 'oi-005-2', order_id: 'ord-uuid-005', menu_item_id: 'mi-08', item_name: 'Garlic Naan',      item_price: 70,  quantity: 3, subtotal: 210 },
      { id: 'oi-005-3', order_id: 'ord-uuid-005', menu_item_id: null,    item_name: 'Virgin Mojito',    item_price: 160, quantity: 2, subtotal: 320 },
    ],
  },
  {
    id: 'ord-uuid-006',
    order_number: 'ORD-006',
    table_id: 't-09',
    table_number: 9,
    customer_name: 'Kavya Reddy',
    customer_phone: '9543217890',
    status: 'cancelled',
    notes: '',
    total_amount: 400,
    payment_method: null,
    payment_status: 'unpaid',
    created_at: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 85 * 60 * 1000).toISOString(),
    items: [
      { id: 'oi-006-1', order_id: 'ord-uuid-006', menu_item_id: null, item_name: 'Veg Burger', item_price: 200, quantity: 2, subtotal: 400 },
    ],
  },
]

// ─── Mock Dashboard Stats ────────────────────────────────────────
// Computed in real app from Supabase aggregation queries.
export const MOCK_STATS = {
  todayRevenue:   { value: 24300, change: +18.4, unit: '₹' },
  todayOrders:    { value: 36,    change: +12.5, unit: ''  },
  avgOrderValue:  { value: 675,   change: +5.2,  unit: '₹' },
  tablesOccupied: { value: 4,     total: 12,     unit: ''  },
}

// ─── Mock Revenue Analytics ──────────────────────────────────────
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
  { month: 'May', revenue: 113900, orders: 166 }, // current partial month
]

// ─── Mock Billing ────────────────────────────────────────────────
export const MOCK_BILLING = {
  currentPlan:   'Pro',
  renewalDate:   '2026-06-12',
  monthlyAmount: 2999,
  invoices: [
    { id: 'INV-001', date: '2026-05-01', amount: 2999, status: 'paid' },
    { id: 'INV-002', date: '2026-04-01', amount: 2999, status: 'paid' },
    { id: 'INV-003', date: '2026-03-01', amount: 2999, status: 'paid' },
    { id: 'INV-004', date: '2026-02-01', amount: 1999, status: 'paid' },
  ],
}
