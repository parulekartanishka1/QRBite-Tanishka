'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Edit2, Trash2, Loader2, Leaf, Drumstick } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { CATEGORY_META } from '@/lib/constants'
import { cn } from '@/lib/utils'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

function CategoryBadge({ categoryName }) {
  const meta = CATEGORY_META.find(c => c.name === categoryName)
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-white/5 px-2 py-0.5 text-xs text-muted-foreground">
      {meta?.emoji ?? '🍽️'} {categoryName ?? 'Uncategorised'}
    </span>
  )
}

function AvailabilityToggle({ itemId, initial, onToggled }) {
  const [available, setAvailable] = useState(initial)
  const [busy, setBusy]           = useState(false)

  async function toggle() {
    setBusy(true)
    const next = !available
    const { error } = await supabase
      .from('menu_items')
      .update({ is_available: next })
      .eq('id', itemId)
    if (!error) {
      setAvailable(next)
      onToggled?.(itemId, next)
    }
    setBusy(false)
  }

  return (
    <button
      id={`toggle-avail-${itemId}`}
      onClick={toggle}
      disabled={busy}
      aria-label={available ? 'Mark unavailable' : 'Mark available'}
      className={cn(
        'relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-60',
        available ? 'bg-primary' : 'bg-white/10'
      )}
    >
      {busy ? (
        <Loader2 className="mx-auto h-3 w-3 animate-spin text-primary-foreground" />
      ) : (
        <span
          className={cn(
            'inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform',
            available ? 'translate-x-4' : 'translate-x-1'
          )}
        />
      )}
    </button>
  )
}

export default function MenuItemsTable({ items, categories, onEdit, onDeleted, onToggled }) {
  const [deleteTarget, setDeleteTarget] = useState(null) // item to confirm delete
  const [deleting, setDeleting]         = useState(false)

  async function confirmDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    const { error } = await supabase
      .from('menu_items')
      .delete()
      .eq('id', deleteTarget.id)
    if (!error) {
      onDeleted?.(deleteTarget.id)
    }
    setDeleting(false)
    setDeleteTarget(null)
  }

  function getCategoryName(categoryId) {
    return categories.find(c => c.id === categoryId)?.name ?? null
  }

  if (!items.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-surface py-16 text-center">
        <p className="text-4xl">🍽️</p>
        <p className="mt-3 text-sm font-medium text-muted-foreground">No items in this category</p>
      </div>
    )
  }

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Item</th>
              <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground md:table-cell">Category</th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">Price</th>
              <th className="hidden px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:table-cell">Type</th>
              <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">Available</th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {items.map((item, i) => (
              <motion.tr
                key={item.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="group transition-colors hover:bg-white/3"
              >
                {/* Name + description */}
                <td className="px-4 py-3">
                  <p className="font-medium text-foreground">{item.name}</p>
                  {item.description && (
                    <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{item.description}</p>
                  )}
                </td>

                {/* Category */}
                <td className="hidden px-4 py-3 md:table-cell">
                  <CategoryBadge categoryName={getCategoryName(item.category_id)} />
                </td>

                {/* Price */}
                <td className="px-4 py-3 text-right font-medium text-foreground">
                  ₹{Number(item.price).toFixed(2)}
                </td>

                {/* Veg / Non-veg */}
                <td className="hidden px-4 py-3 text-center sm:table-cell">
                  {item.is_veg ? (
                    <span className="inline-flex items-center gap-1 rounded border border-green-500/30 bg-green-500/10 px-2 py-0.5 text-xs font-medium text-green-400">
                      <Leaf className="h-3 w-3" /> Veg
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded border border-red-500/30 bg-red-500/10 px-2 py-0.5 text-xs font-medium text-red-400">
                      <Drumstick className="h-3 w-3" /> Non-veg
                    </span>
                  )}
                </td>

                {/* Availability toggle */}
                <td className="px-4 py-3 text-center">
                  <div className="flex justify-center">
                    <AvailabilityToggle
                      itemId={item.id}
                      initial={item.is_available}
                      onToggled={onToggled}
                    />
                  </div>
                </td>

                {/* Actions */}
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                    <button
                      id={`edit-item-${item.id}`}
                      aria-label={`Edit ${item.name}`}
                      onClick={() => onEdit(item)}
                      className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-white/8 hover:text-foreground"
                    >
                      <Edit2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      id={`delete-item-${item.id}`}
                      aria-label={`Delete ${item.name}`}
                      onClick={() => setDeleteTarget(item)}
                      className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Delete confirmation dialog */}
      <Dialog open={!!deleteTarget} onOpenChange={(o) => !o && setDeleteTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete menu item?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">{deleteTarget?.name}</strong> will be permanently
            removed from the menu. This cannot be undone.
          </p>
          <DialogFooter>
            <Button
              id="delete-cancel-btn"
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              disabled={deleting}
            >
              Cancel
            </Button>
            <Button
              id="delete-confirm-btn"
              variant="destructive"
              onClick={confirmDelete}
              disabled={deleting}
            >
              {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
