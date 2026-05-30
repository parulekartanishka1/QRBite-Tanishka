'use client'

import { motion, AnimatePresence } from 'framer-motion'
import OrderCard from './OrderCard'
import EmptyKitchenState from './EmptyKitchenState'
import { cn } from '@/lib/utils'

export default function KanbanColumn({
  title,
  orders = [],
  colorTheme = 'brand',
  onStatusChange,
}) {
  // Theme color maps for labels, borders, and column header highlights
  const themes = {
    brand: {
      text: 'text-brand',
      bg: 'bg-brand/10',
      border: 'border-brand/20',
      line: 'bg-brand',
    },
    preparing: {
      text: 'text-orange-400',
      bg: 'bg-orange-500/10',
      border: 'border-orange-500/20',
      line: 'bg-orange-500',
    },
    ready: {
      text: 'text-green-400',
      bg: 'bg-green-500/10',
      border: 'border-green-500/20',
      line: 'bg-green-500',
    },
  }

  const activeTheme = themes[colorTheme] || themes.brand

  return (
    <div className="flex flex-col h-full rounded-2xl border border-border bg-card/20 backdrop-blur-md overflow-hidden">
      {/* Column Header */}
      <div className="relative flex items-center justify-between border-b border-border/60 px-5 py-4 bg-card/40">
        {/* Top colored line indicator */}
        <div className={cn('absolute top-0 left-0 right-0 h-[3px]', activeTheme.line)} />

        <div className="flex items-center gap-2.5">
          <h3 className={cn('text-sm font-bold tracking-wide uppercase', activeTheme.text)}>
            {title}
          </h3>
          <span className={cn('rounded-full px-2 py-0.5 text-xs font-bold font-mono', activeTheme.bg, activeTheme.text)}>
            {orders.length}
          </span>
        </div>
      </div>

      {/* Orders Container */}
      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4 max-h-[calc(100vh-170px)] scrollbar-thin">
        <AnimatePresence mode="popLayout">
          {orders.length === 0 ? (
            <motion.div
              key="empty-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-10"
            >
              <EmptyKitchenState
                title={`No orders ${title.toLowerCase()}`}
                subtitle={`All orders in this stage have been processed successfully.`}
              />
            </motion.div>
          ) : (
            orders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onStatusChange={onStatusChange}
              />
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
