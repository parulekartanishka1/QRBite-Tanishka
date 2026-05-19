'use client'

/**
 * useCartStore — customer cart state
 * Persisted to localStorage so the cart survives page refreshes.
 */
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCartStore = create(
  persist(
    (set, get) => ({
      /** @type {{ menuItemId: string, name: string, price: number, quantity: number, imageUrl?: string }[]} */
      items: [],
      tableId: null,
      customerName: '',

      // ── Setters ──────────────────────────────────────────────
      setTableId: (id) => set({ tableId: id }),
      setCustomerName: (name) => set({ customerName: name }),

      // ── Item actions ─────────────────────────────────────────
      addItem: (item) => {
        const existing = get().items.find((i) => i.menuItemId === item.menuItemId)
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.menuItemId === item.menuItemId
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          })
        } else {
          set({ items: [...get().items, { ...item, quantity: 1 }] })
        }
      },

      removeItem: (menuItemId) =>
        set({ items: get().items.filter((i) => i.menuItemId !== menuItemId) }),

      updateQuantity: (menuItemId, qty) => {
        if (qty <= 0) {
          get().removeItem(menuItemId)
          return
        }
        set({
          items: get().items.map((i) =>
            i.menuItemId === menuItemId ? { ...i, quantity: qty } : i
          ),
        })
      },

      clearCart: () => set({ items: [], tableId: null, customerName: '' }),

      // ── Computed selectors ───────────────────────────────────
      get totalItems() {
        return get().items.reduce((sum, i) => sum + i.quantity, 0)
      },
      get totalPrice() {
        return get().items.reduce((sum, i) => sum + i.price * i.quantity, 0)
      },
    }),
    {
      name: 'qrbite-cart',
      storage: typeof window !== 'undefined'
        ? {
            getItem: (key) => {
              const val = localStorage.getItem(key)
              return val ? JSON.parse(val) : null
            },
            setItem: (key, val) => localStorage.setItem(key, JSON.stringify(val)),
            removeItem: (key) => localStorage.removeItem(key),
          }
        : undefined,
    }
  )
)
