// ─── Order lifecycle ─────────────────────────────────────────────
export const ORDER_STATUS = {
  PENDING:   'pending',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  READY:     'ready',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
}

/** Forward-only status progression used for tracking timeline */
export const ORDER_STATUS_FLOW = [
  'pending',
  'confirmed',
  'preparing',
  'ready',
  'delivered',
]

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

// ─── Menu categories (UI metadata only) ──────────────────────────
/**
 * Category names and emojis for UI display.
 * The `name` field must exactly match the `name` column in the
 * `menu_categories` Supabase table (case-sensitive).
 *
 * Do NOT use these as category IDs — always use the uuid from the DB.
 * In mock/dev mode these drive the filter tabs before Supabase is live.
 */
export const CATEGORY_META = [
  { name: 'Starters',       emoji: '🥗', display_order: 1 },
  { name: 'Mains',          emoji: '🍛', display_order: 2 },
  { name: 'Breads',         emoji: '🫓', display_order: 3 },
  { name: 'Rice & Biryani', emoji: '🍚', display_order: 4 },
  { name: 'Beverages',      emoji: '🥤', display_order: 5 },
  { name: 'Desserts',       emoji: '🍮', display_order: 6 },
]

// ─── Admin sidebar nav ────────────────────────────────────────────
export const NAV_ITEMS = [
  { label: 'Dashboard', href: '/admin/dashboard',  icon: 'LayoutDashboard' },
  { label: 'Orders',    href: '/admin/orders',     icon: 'ClipboardList'   },
  { label: 'Analytics', href: '/admin/analytics',  icon: 'BarChart3'       },
  { label: 'Tables',    href: '/admin/tables',     icon: 'Grid3X3'         },
  { label: 'Billing',   href: '/admin/billing',    icon: 'Receipt'         },
  { label: 'Menu',      href: '/admin/menu',       icon: 'UtensilsCrossed' },
]

// ─── Table statuses ───────────────────────────────────────────────
export const TABLE_STATUS = {
  AVAILABLE: 'available',
  OCCUPIED:  'occupied',
  RESERVED:  'reserved',
}

// ─── Payment ──────────────────────────────────────────────────────
export const PAYMENT_METHOD = {
  CASH: 'cash',
  UPI:  'upi',
  CARD: 'card',
}

export const PAYMENT_STATUS = {
  UNPAID: 'unpaid',
  PAID:   'paid',
}

// ─── Staff roles ──────────────────────────────────────────────────
export const PROFILE_ROLE = {
  ADMIN:   'admin',
  KITCHEN: 'kitchen',
}
