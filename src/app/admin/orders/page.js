'use client'

import TopNavbar from '@/components/admin/TopNavbar'
import OrdersTable from '@/components/admin/OrdersTable'
import PageTransition from '@/components/shared/PageTransition'
import { useOrderStore } from '@/stores/useOrderStore'

export default function OrdersPage() {
  const orders       = useOrderStore((s) => s.orders)
  const updateStatus = useOrderStore((s) => s.updateOrderStatus)

  return (
    <PageTransition>
      <TopNavbar
        title="Orders"
        subtitle={`${orders.length} total orders`}
      />
      <div className="p-6">
        <OrdersTable orders={orders} onStatusChange={updateStatus} />
      </div>
    </PageTransition>
  )
}
