'use client'

import { motion } from 'framer-motion'
import { ChefHat } from 'lucide-react'

export default function EmptyKitchenState({
  title = 'All caught up!',
  subtitle = 'No orders in this queue right now.',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card/30 p-8 text-center backdrop-blur-md"
    >
      <div className="mb-4 rounded-full bg-brand/10 p-4 text-brand ring-1 ring-brand/20">
        <ChefHat className="h-8 w-8 animate-pulse" />
      </div>
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <p className="mt-1 text-xs text-muted-foreground max-w-[200px] leading-relaxed">
        {subtitle}
      </p>
    </motion.div>
  )
}
