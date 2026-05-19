'use client'

import { Bell, Search, Moon } from 'lucide-react'
import { useOrderStore } from '@/stores/useOrderStore'

/**
 * @param {{ title: string, subtitle?: string }} props
 */
export default function TopNavbar({ title, subtitle }) {
  const pendingCount = useOrderStore((s) => s.pendingCount)

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-background/80 px-6 backdrop-blur-sm">
      {/* Page title */}
      <div>
        <h1 className="text-lg font-semibold text-foreground">{title}</h1>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <button
          id="topnav-search-btn"
          aria-label="Search"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-surface-raised hover:text-foreground"
        >
          <Search className="h-4 w-4" />
        </button>

        {/* Notifications */}
        <button
          id="topnav-notifications-btn"
          aria-label="Notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-surface-raised hover:text-foreground"
        >
          <Bell className="h-4 w-4" />
          {pendingCount > 0 && (
            <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
          )}
        </button>

        {/* Avatar */}
        <button
          id="topnav-avatar-btn"
          aria-label="User menu"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20 text-sm font-bold text-primary transition-opacity hover:opacity-80"
        >
          A
        </button>
      </div>
    </header>
  )
}
