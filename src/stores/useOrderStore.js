'use client'

/**
 * useOrderStore — order list & status management (admin + kitchen)
 * Source of truth switches to Supabase realtime after integration.
 */
import { create } from 'zustand'
import { ORDER_STATUS } from '@/lib/constants'
import { MOCK_ORDERS } from '@/lib/mockData'

export const useOrderStore = create((set, get) => ({
  /** @type {import('@/lib/mockData').MOCK_ORDERS} */
  orders: MOCK_ORDERS,
  isLoading: false,
  error: null,

  /** Active filter tab in orders view */
  statusFilter: 'all',

  // ── Setters ───────────────────────────────────────────────────
  setOrders: (orders) => set({ orders }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  setStatusFilter: (statusFilter) => set({ statusFilter }),

  // ── Mutations ─────────────────────────────────────────────────
  addOrder: (order) => set({ orders: [order, ...get().orders] }),

  updateOrderStatus: (orderId, status) =>
    set({
      orders: get().orders.map((o) =>
        o.id === orderId ? { ...o, status } : o
      ),
    }),

  removeOrder: (orderId) =>
    set({ orders: get().orders.filter((o) => o.id !== orderId) }),

  // ── Computed ──────────────────────────────────────────────────
  get filteredOrders() {
    const { orders, statusFilter } = get()
    if (statusFilter === 'all') return orders
    return orders.filter((o) => o.status === statusFilter)
  },

  get pendingCount() {
    return get().orders.filter((o) => o.status === ORDER_STATUS.PENDING).length
  },

  get activeCount() {
    const active = [ORDER_STATUS.CONFIRMED, ORDER_STATUS.PREPARING, ORDER_STATUS.READY]
    return get().orders.filter((o) => active.includes(o.status)).length
  },
}))
