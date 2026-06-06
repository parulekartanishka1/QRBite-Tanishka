'use client'

/**
 * useAuthStore — Supabase Auth session state.
 * Persisted to sessionStorage so it resets on tab close.
 */
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { supabase } from '@/lib/supabase'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      /** @type {import('@supabase/supabase-js').User | null} */
      user: null,
      /** @type {import('@supabase/supabase-js').Session | null} */
      session: null,
      isLoading: false,
      error: null,

      setUser:    (user)    => set({ user }),
      setSession: (session) => set({ session, user: session?.user ?? null }),
      setLoading: (isLoading) => set({ isLoading }),
      setError:   (error)   => set({ error }),

      signOut: async () => {
        set({ isLoading: true })
        await supabase.auth.signOut()
        set({ user: null, session: null, isLoading: false, error: null })
      },
    }),
    {
      name: 'qrbite-auth',
      storage: typeof window !== 'undefined'
        ? createJSONStorage(() => sessionStorage)
        : undefined,
      // Only persist user identity, not loading/error transient state
      partialize: (state) => ({ user: state.user, session: state.session }),
    }
  )
)
