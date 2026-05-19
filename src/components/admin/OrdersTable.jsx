'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, ChevronDown, ChevronUp, MoreHorizontal } from 'lucide-react'
import { cn } from '@/lib/utils'
import { STATUS_LABELS, STATUS_CLASS, ORDER_STATUS } from '@/lib/constants'

const FILTERS = [
  { key: 'all',       label: 'All Orders' },
  { key: 'pending',   label: 'Pending'    },
  { key: 'preparing', label: 'Preparing'  },
  { key: 'ready',     label: 'Ready'      },
  { key: 'delivered', label: 'Delivered'  },
  { key: 'cancelled', label: 'Cancelled'  },
]

function timeAgo(isoString) {
  const diff = Math.floor((Date.now() - new Date(isoString)) / 1000)
  if (diff < 60)  return `${diff}s ago`
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  return `${Math.floor(diff / 3600)}h ago`
}

/**
 * @param {{ orders: any[], onStatusChange?: (id: string, status: string) => void }} props
 */
export default function OrdersTable({ orders = [], onStatusChange }) {
  const [filter, setFilter]     = useState('all')
  const [expanded, setExpanded] = useState(null)

  const visible = filter === 'all' ? orders : orders.filter((o) => o.status === filter)

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      {/* Filter tabs */}
      <div className="flex items-center gap-1 overflow-x-auto border-b border-border px-4 py-3">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            id={`orders-filter-${f.key}`}
            onClick={() => setFilter(f.key)}
            className={cn(
              'shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
              filter === f.key
                ? 'bg-primary/20 text-primary'
                : 'text-muted-foreground hover:bg-surface-raised hover:text-foreground'
            )}
          >
            {f.label}
            {f.key !== 'all' && (
              <span className="ml-1.5 rounded-full bg-white/5 px-1.5 py-0.5 text-[10px]">
                {orders.filter((o) => o.status === f.key).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Table head */}
      <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] gap-4 border-b border-border px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        <span>Order</span>
        <span>Table</span>
        <span>Items</span>
        <span>Amount</span>
        <span>Status</span>
        <span />
      </div>

      {/* Rows */}
      <AnimatePresence>
        {visible.length === 0 ? (
          <div className="py-14 text-center text-sm text-muted-foreground">
            No orders match this filter.
          </div>
        ) : (
          visible.map((order, i) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              {/* Main row */}
              <div
                className="grid cursor-pointer grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] items-center gap-4 border-b border-border/50 px-5 py-3.5 transition-colors hover:bg-surface-raised"
                onClick={() => setExpanded(expanded === order.id ? null : order.id)}
              >
                {/* Order info */}
                <div>
                  <p className="text-sm font-semibold text-foreground">{order.id}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {timeAgo(order.createdAt)}
                    {order.customerName && ` · ${order.customerName}`}
                  </p>
                </div>

                {/* Table */}
                <span className="text-sm font-medium text-foreground">T{order.tableNumber}</span>

                {/* Items count */}
                <span className="text-sm text-muted-foreground">
                  {order.items.reduce((s, it) => s + it.qty, 0)} items
                </span>

                {/* Amount */}
                <span className="text-sm font-semibold text-foreground">
                  ₹{order.totalAmount.toLocaleString('en-IN')}
                </span>

                {/* Status badge */}
                <span className={cn('inline-flex w-fit items-center rounded-md px-2 py-0.5 text-xs font-medium', STATUS_CLASS[order.status])}>
                  {STATUS_LABELS[order.status]}
                </span>

                {/* Expand */}
                <button
                  id={`orders-expand-${order.id}`}
                  className="rounded p-1 text-muted-foreground hover:text-foreground"
                  aria-label="Toggle details"
                  onClick={(e) => { e.stopPropagation(); setExpanded(expanded === order.id ? null : order.id) }}
                >
                  {expanded === order.id ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Expanded items */}
              <AnimatePresence>
                {expanded === order.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="border-b border-border/50 bg-surface-raised/50 px-5 py-4">
                      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Order Items
                      </p>
                      <div className="space-y-2">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between text-sm">
                            <span className="text-foreground">
                              <span className="mr-2 text-primary">×{item.qty}</span>
                              {item.name}
                            </span>
                            <span className="text-muted-foreground">
                              ₹{(item.price * item.qty).toLocaleString('en-IN')}
                            </span>
                          </div>
                        ))}
                      </div>
                      {order.notes && (
                        <p className="mt-3 text-xs text-muted-foreground">
                          <span className="font-semibold">Note:</span> {order.notes}
                        </p>
                      )}

                      {/* Quick status actions */}
                      {onStatusChange && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {Object.values(ORDER_STATUS)
                            .filter((s) => s !== order.status && s !== 'cancelled')
                            .map((s) => (
                              <button
                                key={s}
                                id={`order-status-${order.id}-${s}`}
                                onClick={() => onStatusChange(order.id, s)}
                                className="rounded-md border border-border px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                              >
                                Mark as {STATUS_LABELS[s]}
                              </button>
                            ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))
        )}
      </AnimatePresence>
    </div>
  )
}
