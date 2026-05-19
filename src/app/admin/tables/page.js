'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, QrCode, X } from 'lucide-react'
import TopNavbar from '@/components/admin/TopNavbar'
import TableCard from '@/components/admin/TableCard'
import PageTransition from '@/components/shared/PageTransition'
import { MOCK_TABLES } from '@/lib/mockData'
import { TABLE_STATUS } from '@/lib/constants'

const STATUS_FILTERS = [
  { key: 'all',       label: 'All Tables'  },
  { key: 'available', label: 'Available'   },
  { key: 'occupied',  label: 'Occupied'    },
  { key: 'reserved',  label: 'Reserved'    },
]

export default function TablesPage() {
  const [filter, setFilter]   = useState('all')
  const [qrModal, setQrModal] = useState(null) // tableId being previewed

  const visible = filter === 'all'
    ? MOCK_TABLES
    : MOCK_TABLES.filter((t) => t.status === filter)

  const counts = {
    available: MOCK_TABLES.filter((t) => t.status === TABLE_STATUS.AVAILABLE).length,
    occupied:  MOCK_TABLES.filter((t) => t.status === TABLE_STATUS.OCCUPIED).length,
    reserved:  MOCK_TABLES.filter((t) => t.status === TABLE_STATUS.RESERVED).length,
  }

  return (
    <PageTransition>
      <TopNavbar
        title="Tables"
        subtitle={`${counts.occupied} occupied · ${counts.available} available · ${counts.reserved} reserved`}
      />

      <div className="p-6 space-y-6">
        {/* Filter + Add */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {STATUS_FILTERS.map((f) => (
              <button
                key={f.key}
                id={`tables-filter-${f.key}`}
                onClick={() => setFilter(f.key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  filter === f.key
                    ? 'bg-primary/20 text-primary'
                    : 'text-muted-foreground hover:bg-surface-raised hover:text-foreground'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <button
            id="tables-add-btn"
            className="flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Table
          </button>
        </div>

        {/* Table grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {visible.map((table, i) => (
            <TableCard
              key={table.id}
              table={table}
              index={i}
              onGenerateQR={(id) => setQrModal(id)}
            />
          ))}
        </div>
      </div>

      {/* QR Preview Modal */}
      {qrModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
          onClick={() => setQrModal(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative flex w-72 flex-col items-center gap-4 rounded-2xl border border-border bg-card p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              id="qr-modal-close"
              onClick={() => setQrModal(null)}
              className="absolute right-3 top-3 rounded-md p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex h-24 w-24 items-center justify-center rounded-xl bg-surface-raised">
              <QrCode className="h-12 w-12 text-primary" />
            </div>
            <p className="text-center text-sm font-semibold text-foreground">
              Table {MOCK_TABLES.find((t) => t.id === qrModal)?.tableNumber} QR Code
            </p>
            <p className="text-center text-xs text-muted-foreground">
              /menu/{qrModal}
            </p>
            <button
              id="qr-modal-download"
              className="w-full rounded-lg bg-primary py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Download QR
            </button>
          </motion.div>
        </motion.div>
      )}
    </PageTransition>
  )
}
