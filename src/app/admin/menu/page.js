'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Plus, RefreshCw, Loader2 } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { CATEGORY_META } from '@/lib/constants'
import TopNavbar from '@/components/admin/TopNavbar'
import PageTransition from '@/components/shared/PageTransition'
import MenuItemsTable from '@/components/admin/MenuItemsTable'
import MenuItemForm from '@/components/admin/MenuItemForm'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'


export default function MenuPage() {
  const [categories,   setCategories]   = useState([])
  const [items,        setItems]        = useState([])
  const [loading,      setLoading]      = useState(true)
  const [error,        setError]        = useState(null)
  const [activeTab,    setActiveTab]    = useState('all')
  const [formOpen,     setFormOpen]     = useState(false)
  const [editingItem,  setEditingItem]  = useState(null) // null = add mode

  // ── Data fetching ─────────────────────────────────────────────────────────
  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)

    const [catRes, itemRes] = await Promise.all([
      supabase.from('menu_categories').select('*').order('display_order'),
      supabase.from('menu_items').select('*').order('name'),
    ])

    if (catRes.error || itemRes.error) {
      setError(catRes.error?.message ?? itemRes.error?.message)
    } else {
      setCategories(catRes.data)
      setItems(itemRes.data)
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchData()
    }, 0)
    return () => clearTimeout(timeoutId)
  }, [fetchData])

  // ── Derived list ──────────────────────────────────────────────────────────
  const visibleItems = activeTab === 'all'
    ? items
    : items.filter(i => i.category_id === activeTab)

  // ── Mutation callbacks (optimistic UI) ────────────────────────────────────
  function handleSaved(saved) {
    setItems(prev => {
      const exists = prev.find(i => i.id === saved.id)
      return exists
        ? prev.map(i => i.id === saved.id ? saved : i)
        : [saved, ...prev]
    })
  }

  function handleDeleted(id) {
    setItems(prev => prev.filter(i => i.id !== id))
  }

  function handleToggled(id, is_available) {
    setItems(prev => prev.map(i => i.id === id ? { ...i, is_available } : i))
  }

  function openAdd() {
    setEditingItem(null)
    setFormOpen(true)
  }

  function openEdit(item) {
    setEditingItem(item)
    setFormOpen(true)
  }

  // ── Stats strip ───────────────────────────────────────────────────────────
  const totalItems      = items.length
  const availableItems  = items.filter(i => i.is_available).length
  const vegItems        = items.filter(i => i.is_veg).length

  return (
    <PageTransition>
      <TopNavbar title="Menu" subtitle="Manage your restaurant's menu items" />

      <div className="space-y-6 p-6">
        {/* Stats strip */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Total Items',     value: totalItems },
            { label: 'Available',        value: availableItems },
            { label: 'Vegetarian',       value: vegItems },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="rounded-xl border border-border bg-surface px-4 py-3"
            >
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4">
          {/* Category filter tabs */}
          <div className="flex flex-wrap gap-1.5">
            <TabButton
              id="tab-all"
              active={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
            >
              All ({totalItems})
            </TabButton>
            {categories.map(cat => {
              const meta  = CATEGORY_META.find(m => m.name === cat.name)
              const count = items.filter(i => i.category_id === cat.id).length
              return (
                <TabButton
                  key={cat.id}
                  id={`tab-${cat.id}`}
                  active={activeTab === cat.id}
                  onClick={() => setActiveTab(cat.id)}
                >
                  {meta?.emoji} {cat.name} ({count})
                </TabButton>
              )
            })}
          </div>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              id="menu-refresh-btn"
              aria-label="Refresh"
              onClick={fetchData}
              disabled={loading}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-white/8 hover:text-foreground disabled:opacity-50"
            >
              <RefreshCw className={cn('h-4 w-4', loading && 'animate-spin')} />
            </button>
            <Button id="add-menu-item-btn" onClick={openAdd} size="sm">
              <Plus className="h-4 w-4" />
              Add Item
            </Button>
          </div>
        </div>

        {/* Content */}
        {loading && !items.length ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : error ? (
          <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error} — check your Supabase credentials in .env.local
          </div>
        ) : (
          <MenuItemsTable
            items={visibleItems}
            categories={categories}
            onEdit={openEdit}
            onDeleted={handleDeleted}
            onToggled={handleToggled}
          />
        )}
      </div>

      {/* Add / Edit dialog */}
      <MenuItemForm
        open={formOpen}
        item={editingItem}
        categories={categories}
        onClose={() => { setFormOpen(false); setEditingItem(null) }}
        onSaved={handleSaved}
      />
    </PageTransition>
  )
}

function TabButton({ id, active, onClick, children }) {
  return (
    <button
      id={id}
      onClick={onClick}
      className={cn(
        'rounded-lg px-3 py-1.5 text-xs font-medium transition-all',
        active
          ? 'bg-primary/15 text-primary ring-1 ring-primary/30'
          : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
      )}
    >
      {children}
    </button>
  )
}
