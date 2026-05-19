'use client'

import { motion } from 'framer-motion'
import { QrCode, Users, Circle } from 'lucide-react'
import { cn } from '@/lib/utils'

const STATUS_MAP = {
  available: { label: 'Available', className: 'text-green-400',  dot: 'bg-green-400' },
  occupied:  { label: 'Occupied',  className: 'text-amber-400',  dot: 'bg-amber-400' },
  reserved:  { label: 'Reserved',  className: 'text-blue-400',   dot: 'bg-blue-400'  },
}

/**
 * @param {{
 *   table: { id: string, tableNumber: number, status: string, capacity: number, currentOrderId?: string },
 *   index?: number,
 *   onGenerateQR?: (tableId: string) => void,
 * }} props
 */
export default function TableCard({ table, index = 0, onGenerateQR }) {
  const { label, className, dot } = STATUS_MAP[table.status] ?? STATUS_MAP.available

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05, duration: 0.35, ease: 'easeOut' }}
      className={cn(
        'card-hover group relative overflow-hidden rounded-2xl border bg-card p-5',
        table.status === 'occupied' ? 'border-amber-500/25' : 'border-border'
      )}
    >
      {/* Table number badge */}
      <div className="flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-raised text-xl font-bold text-foreground">
          {table.tableNumber}
        </div>

        {/* Status */}
        <span className={cn('flex items-center gap-1.5 text-xs font-medium', className)}>
          <span className={cn('h-2 w-2 rounded-full', dot,
            table.status === 'occupied' ? 'animate-pulse' : ''
          )} />
          {label}
        </span>
      </div>

      {/* Info */}
      <div className="mt-4 space-y-1.5">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Users className="h-3.5 w-3.5" />
          Capacity: {table.capacity} guests
        </div>
        {table.currentOrderId && (
          <p className="text-xs text-amber-400">
            Active: {table.currentOrderId}
          </p>
        )}
      </div>

      {/* QR button */}
      <button
        id={`table-qr-${table.id}`}
        onClick={() => onGenerateQR?.(table.id)}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-border py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"
      >
        <QrCode className="h-3.5 w-3.5" />
        View QR Code
      </button>
    </motion.div>
  )
}
