'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import Sidebar from '@/components/admin/Sidebar'
import LoadingSpinner from '@/components/shared/LoadingSpinner'

export default function AdminLayout({ children }) {
  const router   = useRouter()
  const pathname = usePathname()
  const [checking, setChecking] = useState(true)

  // Skip auth check on the login page itself
  const isLoginPage = pathname === '/admin/login'

  useEffect(() => {
    if (isLoginPage) {
      const timeoutId = setTimeout(() => {
        setChecking(false)
      }, 0)
      return () => clearTimeout(timeoutId)
    }

    let mounted = true

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!mounted) return
      if (!session) {
        router.replace('/admin/login')
      } else {
        setChecking(false)
      }
    })

    // Listen for auth changes (logout from another tab, token expiry, etc.)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!mounted) return
        if (!session && !isLoginPage) {
          router.replace('/admin/login')
        }
      }
    )

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [router, isLoginPage])

  // Login page renders without sidebar/shell
  if (isLoginPage) {
    return <>{children}</>
  }

  // Show full-screen loader while verifying session
  if (checking) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <LoadingSpinner size="lg" />
          <p className="text-sm text-muted-foreground">Verifying session…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
