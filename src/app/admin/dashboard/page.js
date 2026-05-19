'use client'

import { LayoutDashboard, ShoppingBag, IndianRupee, Users } from 'lucide-react'
import TopNavbar from '@/components/admin/TopNavbar'
import StatsCard from '@/components/admin/StatsCard'
import OrdersTable from '@/components/admin/OrdersTable'
import PageTransition from '@/components/shared/PageTransition'
import { useOrderStore } from '@/stores/useOrderStore'
import { MOCK_STATS } from '@/lib/mockData'

export default function DashboardPage() {
  const orders         = useOrderStore((s) => s.orders)
  const updateStatus   = useOrderStore((s) => s.updateOrderStatus)

  const recentOrders   = orders.slice(0, 5)

  return (
    <PageTransition>
      <TopNavbar
        title="Dashboard"
        subtitle={new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
      />

      <div className="space-y-6 p-6">
        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatsCard
            index={0}
            title="Today's Revenue"
            value={MOCK_STATS.todayRevenue.value.toLocaleString('en-IN')}
            unit="₹"
            change={MOCK_STATS.todayRevenue.change}
            icon={<IndianRupee className="h-5 w-5" />}
            accent
          />
          <StatsCard
            index={1}
            title="Today's Orders"
            value={MOCK_STATS.todayOrders.value}
            change={MOCK_STATS.todayOrders.change}
            icon={<ShoppingBag className="h-5 w-5" />}
          />
          <StatsCard
            index={2}
            title="Avg Order Value"
            value={MOCK_STATS.avgOrderValue.value.toLocaleString('en-IN')}
            unit="₹"
            change={MOCK_STATS.avgOrderValue.change}
            icon={<LayoutDashboard className="h-5 w-5" />}
          />
          <StatsCard
            index={3}
            title="Tables Occupied"
            value={`${MOCK_STATS.tablesOccupied.value}/${MOCK_STATS.tablesOccupied.total}`}
            description="Active right now"
            icon={<Users className="h-5 w-5" />}
          />
        </div>

        {/* Recent orders */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">Recent Orders</h2>
            <a
              href="/admin/orders"
              className="text-xs font-medium text-primary hover:underline"
            >
              View all →
            </a>
          </div>
          <OrdersTable orders={recentOrders} onStatusChange={updateStatus} />
        </div>
      </div>
    </PageTransition>
  )
}
