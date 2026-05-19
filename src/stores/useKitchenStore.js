'use client'

/**
 * useKitchenStore — live order queue for kitchen staff.
 * Will be hydrated by Supabase Realtime after integration.
 */
import { create } from 'zustand'
import { ORDER_STATUS } from '@/lib/constants'
import { MOCK_ORDERS } from '@/lib/mockData'

const KITCHEN_STATUSES = [
  ORDER_STATUS.PENDING,
  ORDER_STATUS.CONFIRMED,
  ORDER_STATUS.PREPARING,
  ORDER_STATUS.READY,
]

export const useKitchenStore = create((set, get) => ({
  /** Orders relevant to kitchen (excludes delivered/cancelled) */
  orders: MOCK_ORDERS.filter((o) => KITCHEN_STATUSES.includes(o.status)),
  filter: 'all',
  isConnected: false, // true when Supabase realtime channel is active

  // ── Setters ───────────────────────────────────────────────────
  setOrders: (orders) => set({ orders }),
  setFilter: (filter) => set({ filter }),
  setConnected: (isConnected) => set({ isConnected }),

  // ── Mutations (called from realtime handler) ──────────────────
  upsertOrder: (order) => {
    const exists = get().orders.find((o) => o.id === order.id)
    if (exists) {
      set({
        orders: get().orders.map((o) => (o.id === order.id ? order : o)),
      })
    } else {
      set({ orders: [order, ...get().orders] })
    }
  },

  updateOrderStatus: (orderId, status) =>
    set({
      orders: get().orders.map((o) =>
        o.id === orderId ? { ...o, status } : o
      ),
    }),

  // ── Computed ──────────────────────────────────────────────────
  get filteredOrders() {
    const { orders, filter } = get()
    if (filter === 'all') return orders
    return orders.filter((o) => o.status === filter)
  },
}))
