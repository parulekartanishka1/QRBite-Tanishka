'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Clock, User, AlertCircle, MessageSquare, Check, Play, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { STATUS_LABELS, STATUS_CLASS } from '@/lib/constants'

export default function OrderCard({ order, onStatusChange }) {
  const [elapsed, setElapsed] = useState(0)
  const [checkedItems, setCheckedItems] = useState({})

  // Update time elapsed every 30 seconds
  useEffect(() => {
    const calculateElapsed = () => {
      const diffMs = Date.now() - new Date(order.createdAt).getTime()
      return Math.max(0, Math.floor(diffMs / 60000)) // return minutes
    }

    setElapsed(calculateElapsed())

    const interval = setInterval(() => {
      setElapsed(calculateElapsed())
    }, 30000)

    return () => clearInterval(interval)
  }, [order.createdAt])

  // Reset checked items if items or ID changes
  useEffect(() => {
    setCheckedItems({})
  }, [order.id])

  const toggleItemCheck = (idx) => {
    setCheckedItems((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }))
  }

  const totalItemsCount = order.items.reduce((sum, item) => sum + item.qty, 0)
  const allItemsChecked = order.items.every((_, idx) => checkedItems[idx])

  // An order is high priority if it has been waiting more than 10 minutes,
  // or if there are custom chef instructions (notes).
  const isHighPriority = elapsed >= 10 && order.status !== 'ready'
  const hasNotes = order.notes && order.notes.trim() !== ''

  // Determine button label and next status based on current status
  let actionLabel = ''
  let nextStatus = ''
  let actionIcon = null

  if (order.status === 'pending' || order.status === 'confirmed') {
    actionLabel = 'Start Preparing'
    nextStatus = 'preparing'
    actionIcon = <Play className="h-4 w-4" />
  } else if (order.status === 'preparing') {
    actionLabel = 'Mark Ready'
    nextStatus = 'ready'
    actionIcon = <Check className="h-4 w-4" />
  } else if (order.status === 'ready') {
    actionLabel = 'Complete Order'
    nextStatus = 'delivered'
    actionIcon = <CheckCircle2 className="h-4 w-4" />
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className={cn(
        'glass flex flex-col justify-between overflow-hidden rounded-xl border p-5 transition-all duration-200 card-hover bg-card/60 backdrop-blur-md',
        isHighPriority
          ? 'border-destructive/40 shadow-[0_0_15px_rgba(239,68,68,0.15)] bg-destructive/5'
          : order.status === 'ready'
          ? 'border-green-500/20'
          : 'border-border'
      )}
    >
      {/* Top Section */}
      <div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-primary tracking-wide">
                {order.id}
              </span>
              <span className={cn('rounded px-1.5 py-0.5 text-[10px] font-medium tracking-wide uppercase', STATUS_CLASS[order.status])}>
                {STATUS_LABELS[order.status]}
              </span>
            </div>
            <h4 className="mt-1 text-lg font-bold text-foreground">
              Table {order.tableNumber}
            </h4>
          </div>

          <div className="flex flex-col items-end gap-1.5 text-right">
            <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground bg-white/5 rounded-full px-2 py-0.5">
              <Clock className={cn('h-3.5 w-3.5', isHighPriority && 'text-destructive animate-pulse')} />
              {elapsed}m ago
            </span>
            {isHighPriority && (
              <Badge variant="destructive" className="animate-pulse">
                Delayed
              </Badge>
            )}
          </div>
        </div>

        {/* Customer & Items count */}
        <div className="mt-2 flex items-center justify-between border-b border-border/40 pb-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1 font-medium">
            <User className="h-3 w-3" />
            {order.customerName || 'Walk-in'}
          </span>
          <span>{totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'}</span>
        </div>

        {/* Item Checklist */}
        <div className="mt-4 space-y-2.5">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Items Checklist
          </p>
          <div className="space-y-1.5">
            {order.items.map((item, idx) => {
              const isChecked = !!checkedItems[idx]
              return (
                <div
                  key={idx}
                  onClick={() => toggleItemCheck(idx)}
                  className={cn(
                    'flex cursor-pointer items-center justify-between rounded-lg border border-transparent p-2 text-sm transition-all hover:bg-surface-raised',
                    isChecked
                      ? 'bg-primary/5 text-muted-foreground line-through decoration-muted-foreground/50 border-primary/10'
                      : 'bg-white/5 text-foreground'
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span className={cn(
                      'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
                      isChecked
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-muted-foreground/30 bg-transparent'
                    )}>
                      {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                    </span>
                    <span>{item.name}</span>
                  </span>
                  <span className={cn(
                    'font-mono text-xs font-bold rounded px-1.5 py-0.5',
                    isChecked ? 'bg-white/5 text-muted-foreground' : 'bg-primary/10 text-primary'
                  )}>
                    ×{item.qty}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Custom Chef Instructions (Notes) */}
        {hasNotes && (
          <div className="mt-4 rounded-lg bg-brand/10 border border-brand/20 p-3 text-xs text-brand">
            <div className="flex items-center gap-1.5 font-bold mb-1">
              <MessageSquare className="h-3.5 w-3.5" />
              CHEF INSTRUCTION
            </div>
            <p className="leading-relaxed">{order.notes}</p>
          </div>
        )}
      </div>

      {/* Card Actions Bottom */}
      <div className="mt-5 pt-3 border-t border-border/40 flex items-center justify-between gap-3">
        <span className="text-xs text-muted-foreground">
          Total: <span className="font-semibold text-foreground">₹{order.totalAmount}</span>
        </span>

        {actionLabel && (
          <Button
            size="sm"
            onClick={() => onStatusChange(order.id, nextStatus)}
            variant={order.status === 'ready' ? 'default' : allItemsChecked ? 'default' : 'outline'}
            className={cn(
              'font-semibold text-xs',
              order.status === 'ready'
                ? 'bg-green-600 text-white hover:bg-green-500 hover:scale-[1.02]'
                : allItemsChecked
                ? 'bg-primary text-primary-foreground hover:scale-[1.02]'
                : 'hover:border-primary/40 hover:text-primary'
            )}
          >
            {actionIcon}
            {actionLabel}
          </Button>
        )}
      </div>
    </motion.div>
  )
}
