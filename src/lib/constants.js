// ─── Order lifecycle ────────────────────────────────────────────
export const ORDER_STATUS = {
  PENDING:   'pending',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  READY:     'ready',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
}

export const STATUS_LABELS = {
  pending:   'Pending',
  confirmed: 'Confirmed',
  preparing: 'Preparing',
  ready:     'Ready',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
}

/** Maps status → Tailwind utility class (defined in globals.css) */
export const STATUS_CLASS = {
  pending:   'status-pending',
  confirmed: 'status-confirmed',
  preparing: 'status-preparing',
  ready:     'status-ready',
  delivered: 'status-delivered',
  cancelled: 'status-cancelled',
}

// ─── Menu categories ────────────────────────────────────────────
export const CATEGORIES = [
  { id: 'starters',   label: 'Starters',    emoji: '🥗' },
  { id: 'mains',      label: 'Mains',       emoji: '🍛' },
  { id: 'breads',     label: 'Breads',      emoji: '🫓' },
  { id: 'rice',       label: 'Rice & Biryani', emoji: '🍚' },
  { id: 'beverages',  label: 'Beverages',   emoji: '🥤' },
  { id: 'desserts',   label: 'Desserts',    emoji: '🍮' },
]

// ─── Admin sidebar nav ──────────────────────────────────────────
export const NAV_ITEMS = [
  { label: 'Dashboard', href: '/admin/dashboard',  icon: 'LayoutDashboard' },
  { label: 'Orders',    href: '/admin/orders',     icon: 'ClipboardList'   },
  { label: 'Analytics', href: '/admin/analytics',  icon: 'BarChart3'       },
  { label: 'Tables',    href: '/admin/tables',     icon: 'Grid3X3'         },
  { label: 'Billing',   href: '/admin/billing',    icon: 'Receipt'         },
  { label: 'Menu',      href: '/admin/menu',       icon: 'UtensilsCrossed' },
]

// ─── Table statuses ─────────────────────────────────────────────
export const TABLE_STATUS = {
  AVAILABLE: 'available',
  OCCUPIED:  'occupied',
  RESERVED:  'reserved',
}

// ─── Payment methods ────────────────────────────────────────────
export const PAYMENT_METHOD = {
  CASH:   'cash',
  UPI:    'upi',
  CARD:   'card',
}
