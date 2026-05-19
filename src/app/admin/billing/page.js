'use client'

import TopNavbar from '@/components/admin/TopNavbar'
import BillingCard from '@/components/admin/BillingCard'
import PageTransition from '@/components/shared/PageTransition'
import { MOCK_BILLING } from '@/lib/mockData'

export default function BillingPage() {
  return (
    <PageTransition>
      <TopNavbar title="Billing" subtitle="Manage your subscription and invoices" />
      <div className="p-6">
        <BillingCard
          plan={MOCK_BILLING.currentPlan}
          renewalDate={MOCK_BILLING.renewalDate}
          monthlyAmount={MOCK_BILLING.monthlyAmount}
          invoices={MOCK_BILLING.invoices}
        />
      </div>
    </PageTransition>
  )
}
