'use client'

/**
 * useSessionStore — role and routing session state.
 * Persisted to sessionStorage so it resets on tab close.
 */
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export const useSessionStore = create(
  persist(
    (set) => ({
      /** @type {'customer' | 'kitchen' | 'admin' | null} */
      role: null,
      tableId: null,
      orderId: null,

      setRole:    (role)    => set({ role }),
      setTableId: (tableId) => set({ tableId }),
      setOrderId: (orderId) => set({ orderId }),
      reset:      ()        => set({ role: null, tableId: null, orderId: null }),
    }),
    {
      name: 'qrbite-session',
      storage: typeof window !== 'undefined'
        ? createJSONStorage(() => sessionStorage)
        : undefined,
    }
  )
)
