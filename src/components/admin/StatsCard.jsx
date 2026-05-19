'use client'

import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * @param {{
 *   title: string,
 *   value: string | number,
 *   unit?: string,
 *   change?: number,
 *   icon: React.ReactNode,
 *   accent?: boolean,
 *   description?: string,
 *   index?: number,
 * }} props
 */
export default function StatsCard({
  title,
  value,
  unit = '',
  change,
  icon,
  accent = false,
  description,
  index = 0,
}) {
  const isPositive = change >= 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.4, ease: 'easeOut' }}
      className={cn(
        'card-hover relative overflow-hidden rounded-2xl border bg-card p-5',
        accent ? 'border-primary/30 glow-brand' : 'border-border'
      )}
    >
      {/* Ambient glow for accent card */}
      {accent && (
        <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
      )}

      <div className="flex items-start justify-between">
        {/* Icon */}
        <div
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-xl',
            accent ? 'bg-primary/20 text-primary' : 'bg-surface-raised text-muted-foreground'
          )}
        >
          {icon}
        </div>

        {/* Trend badge */}
        {change !== undefined && (
          <span
            className={cn(
              'flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
              isPositive
                ? 'bg-green-500/10 text-green-400'
                : 'bg-red-500/10 text-red-400'
            )}
          >
            {isPositive ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {Math.abs(change)}%
          </span>
        )}
      </div>

      <div className="mt-4">
        <p className="text-2xl font-bold tracking-tight text-foreground">
          {unit && <span className="text-lg text-muted-foreground">{unit}</span>}
          {value}
        </p>
        <p className="mt-0.5 text-sm font-medium text-muted-foreground">{title}</p>
        {description && (
          <p className="mt-1 text-xs text-muted-foreground/70">{description}</p>
        )}
      </div>
    </motion.div>
  )
}
