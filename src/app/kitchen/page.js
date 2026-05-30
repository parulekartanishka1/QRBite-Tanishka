'use client'

import PageTransition from '@/components/shared/PageTransition'
import KitchenHeader from '@/components/kitchen/KitchenHeader'
import KanbanColumn from '@/components/kitchen/KanbanColumn'
import { useOrderStore } from '@/stores/useOrderStore'
import { ORDER_STATUS } from '@/lib/constants'

export default function KitchenPage() {
  const orders = useOrderStore((s) => s.orders)
  const updateOrderStatus = useOrderStore((s) => s.updateOrderStatus)

  // Filter orders dynamically based on current lifecycle status
  // 1. Received column: Holds new orders (either pending approval or confirmed to cook)
  const receivedOrders = orders.filter(
    (o) => o.status === ORDER_STATUS.PENDING || o.status === ORDER_STATUS.CONFIRMED
  )

  // 2. Preparing column: Orders currently being cooked in the kitchen
  const preparingOrders = orders.filter((o) => o.status === ORDER_STATUS.PREPARING)

  // 3. Ready column: Finished dishes waiting for waiter pickup/delivery
  const readyOrders = orders.filter((o) => o.status === ORDER_STATUS.READY)

  return (
    <PageTransition>
      <div className="flex flex-col min-h-screen bg-background">
        {/* Sticky Header */}
        <KitchenHeader
          receivedCount={receivedOrders.length}
          preparingCount={preparingOrders.length}
          readyCount={readyOrders.length}
        />

        {/* Kanban Board Container */}
        <main className="flex-1 p-6 md:p-8">
          <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 h-[calc(100vh-140px)] items-stretch">
            {/* Column 1: Received */}
            <KanbanColumn
              title="Received"
              orders={receivedOrders}
              colorTheme="brand"
              onStatusChange={updateOrderStatus}
            />

            {/* Column 2: Preparing */}
            <KanbanColumn
              title="Preparing"
              orders={preparingOrders}
              colorTheme="preparing"
              onStatusChange={updateOrderStatus}
            />

            {/* Column 3: Ready */}
            <KanbanColumn
              title="Ready"
              orders={readyOrders}
              colorTheme="ready"
              onStatusChange={updateOrderStatus}
            />
          </div>
        </main>
      </div>
    </PageTransition>
  )
}
