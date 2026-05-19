'use client'

import { motion } from 'framer-motion'
import { Crown, Download, CheckCircle2, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * @param {{
 *   plan: string,
 *   renewalDate: string,
 *   monthlyAmount: number,
 *   invoices: { id: string, date: string, amount: number, status: string }[],
 * }} props
 */
export default function BillingCard({ plan, renewalDate, monthlyAmount, invoices = [] }) {
  return (
    <div className="space-y-6">
      {/* Current plan */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card p-6 glow-brand"
      >
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/10 blur-3xl" />
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Crown className="h-5 w-5 text-primary" />
              <span className="text-lg font-bold text-foreground">{plan} Plan</span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Renews on{' '}
              <span className="text-foreground">
                {new Date(renewalDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-foreground">
              ₹{monthlyAmount.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-muted-foreground">per month</p>
          </div>
        </div>

        <div className="mt-5 flex gap-3">
          <button
            id="billing-upgrade-btn"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Upgrade Plan
          </button>
          <button
            id="billing-cancel-btn"
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-red-500/40 hover:text-red-400"
          >
            Cancel Plan
          </button>
        </div>
      </motion.div>

      {/* Invoice history */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="overflow-hidden rounded-2xl border border-border bg-card"
      >
        <div className="border-b border-border px-5 py-4">
          <h3 className="text-sm font-semibold text-foreground">Invoice History</h3>
        </div>
        <div className="divide-y divide-border/50">
          {invoices.map((inv, i) => (
            <motion.div
              key={inv.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 + i * 0.05 }}
              className="flex items-center justify-between px-5 py-3.5"
            >
              <div className="flex items-center gap-3">
                {inv.status === 'paid' ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-green-400" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                )}
                <div>
                  <p className="text-sm font-medium text-foreground">{inv.id}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(inv.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-foreground">
                  ₹{inv.amount.toLocaleString('en-IN')}
                </span>
                <button
                  id={`invoice-download-${inv.id}`}
                  aria-label={`Download ${inv.id}`}
                  className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-surface-raised hover:text-foreground"
                >
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
