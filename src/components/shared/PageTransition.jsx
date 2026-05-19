'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

/**
 * Wraps any page in a fade + slide-up entrance animation.
 * Usage: wrap page content with <PageTransition>…</PageTransition>
 */
export default function PageTransition({ children, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={cn('flex-1', className)}
    >
      {children}
    </motion.div>
  )
}
