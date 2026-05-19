'use client'

import { motion } from 'framer-motion'
import { TrendingUp, ShoppingBag, IndianRupee, Calendar } from 'lucide-react'
import TopNavbar from '@/components/admin/TopNavbar'
import StatsCard from '@/components/admin/StatsCard'
import PageTransition from '@/components/shared/PageTransition'
import { MOCK_REVENUE_WEEKLY, MOCK_REVENUE_MONTHLY } from '@/lib/mockData'

/** Simple inline bar chart — no external chart lib needed for MVP */
function BarChart({ data, valueKey, labelKey, unit = '' }) {
  const max = Math.max(...data.map((d) => d[valueKey]))
  return (
    <div className="flex h-40 items-end gap-2">
      {data.map((d, i) => (
        <motion.div
          key={d[labelKey]}
          className="flex flex-1 flex-col items-center gap-1"
          initial={{ scaleY: 0, originY: 1 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: i * 0.06, duration: 0.5, ease: 'easeOut' }}
          style={{ transformOrigin: 'bottom' }}
        >
          <div
            className="w-full rounded-t-md bg-primary/80 hover:bg-primary transition-colors cursor-default"
            style={{ height: `${(d[valueKey] / max) * 100}%` }}
            title={`${unit}${d[valueKey].toLocaleString('en-IN')}`}
          />
          <span className="text-[10px] text-muted-foreground">{d[labelKey]}</span>
        </motion.div>
      ))}
    </div>
  )
}

export default function AnalyticsPage() {
  const weeklyTotal   = MOCK_REVENUE_WEEKLY.reduce((s, d) => s + d.revenue, 0)
  const weeklyOrders  = MOCK_REVENUE_WEEKLY.reduce((s, d) => s + d.orders, 0)
  const monthlyTotal  = MOCK_REVENUE_MONTHLY.reduce((s, d) => s + d.revenue, 0)

  return (
    <PageTransition>
      <TopNavbar title="Analytics" subtitle="Revenue & order trends" />

      <div className="space-y-6 p-6">
        {/* Top KPIs */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          <StatsCard
            index={0}
            title="This Week Revenue"
            value={weeklyTotal.toLocaleString('en-IN')}
            unit="₹"
            change={+14.2}
            icon={<IndianRupee className="h-5 w-5" />}
            accent
          />
          <StatsCard
            index={1}
            title="This Week Orders"
            value={weeklyOrders}
            change={+8.7}
            icon={<ShoppingBag className="h-5 w-5" />}
          />
          <StatsCard
            index={2}
            title="This Month Revenue"
            value={monthlyTotal.toLocaleString('en-IN')}
            unit="₹"
            change={+22.1}
            icon={<TrendingUp className="h-5 w-5" />}
          />
        </div>

        {/* Weekly bar chart */}
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">Daily Revenue (This Week)</h2>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" /> Last 7 days
            </span>
          </div>
          <BarChart data={MOCK_REVENUE_WEEKLY} valueKey="revenue" labelKey="day" unit="₹" />
        </div>

        {/* Monthly bar chart */}
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">Monthly Revenue</h2>
            <span className="text-xs text-muted-foreground">2026</span>
          </div>
          <BarChart data={MOCK_REVENUE_MONTHLY} valueKey="revenue" labelKey="month" unit="₹" />
        </div>

        {/* Top items table (static mock) */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="border-b border-border px-5 py-4">
            <h2 className="text-sm font-semibold text-foreground">Top Selling Items</h2>
          </div>
          <div className="divide-y divide-border/50">
            {[
              { name: 'Butter Chicken',  orders: 142, revenue: 53960  },
              { name: 'Chicken Biryani', orders: 118, revenue: 41300  },
              { name: 'Dal Makhani',     orders: 96,  revenue: 24960  },
              { name: 'Paneer Tikka',    orders: 84,  revenue: 23520  },
              { name: 'Garlic Naan',     orders: 210, revenue: 14700  },
            ].map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                className="flex items-center justify-between px-5 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="w-5 text-center text-xs font-bold text-muted-foreground">
                    {i + 1}
                  </span>
                  <p className="text-sm font-medium text-foreground">{item.name}</p>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <span className="text-muted-foreground">{item.orders} orders</span>
                  <span className="font-semibold text-primary">
                    ₹{item.revenue.toLocaleString('en-IN')}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
