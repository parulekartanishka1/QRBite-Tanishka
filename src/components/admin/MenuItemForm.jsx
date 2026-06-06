'use client'

import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Loader2, Leaf, Drumstick } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { CATEGORY_META } from '@/lib/constants'
import { cn } from '@/lib/utils'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

/**
 * Add / Edit form for a menu item.
 *
 * @param {{ open: boolean, item: object|null, categories: object[], onClose: ()=>void, onSaved: (item:object)=>void }} props
 *  - item: null → Add mode; object → Edit mode
 */
export default function MenuItemForm({ open, item, categories, onClose, onSaved }) {
  const isEdit = !!item

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name:         '',
      description:  '',
      price:        '',
      category_id:  '',
      is_veg:       true,
      is_available: true,
      tags:         '',
      image_url:    '',
    },
  })

  // Populate form when editing an existing item
  useEffect(() => {
    if (open) {
      reset(
        item
          ? {
              name:         item.name,
              description:  item.description ?? '',
              price:        item.price,
              category_id:  item.category_id ?? '',
              is_veg:       item.is_veg,
              is_available: item.is_available,
              tags:         (item.tags ?? []).join(', '),
              image_url:    item.image_url ?? '',
            }
          : {
              name:         '',
              description:  '',
              price:        '',
              category_id:  categories[0]?.id ?? '',
              is_veg:       true,
              is_available: true,
              tags:         '',
              image_url:    '',
            }
      )
    }
  }, [open, item, categories, reset])

  const isVeg       = watch('is_veg')
  const isAvailable = watch('is_available')

  async function onSubmit(data) {
    const payload = {
      name:         data.name.trim(),
      description:  data.description.trim() || null,
      price:        parseFloat(data.price),
      category_id:  data.category_id || null,
      is_veg:       data.is_veg,
      is_available: data.is_available,
      tags:         data.tags
        ? data.tags.split(',').map(t => t.trim()).filter(Boolean)
        : [],
      image_url: data.image_url.trim() || null,
    }

    let result, error

    if (isEdit) {
      ;({ data: result, error } = await supabase
        .from('menu_items')
        .update(payload)
        .eq('id', item.id)
        .select()
        .single())
    } else {
      ;({ data: result, error } = await supabase
        .from('menu_items')
        .insert(payload)
        .select()
        .single())
    }

    if (error) {
      console.error('[MenuItemForm] Supabase error:', error)
      return
    }

    onSaved?.(result)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Edit Menu Item' : 'Add Menu Item'}</DialogTitle>
        </DialogHeader>

        <form id="menu-item-form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name */}
          <Field label="Name" error={errors.name?.message}>
            <input
              id="field-name"
              {...register('name', { required: 'Name is required' })}
              placeholder="e.g. Paneer Tikka"
              className={inputCls(errors.name)}
            />
          </Field>

          {/* Description */}
          <Field label="Description (optional)">
            <textarea
              id="field-description"
              {...register('description')}
              rows={2}
              placeholder="Short description…"
              className={cn(inputCls(), 'resize-none')}
            />
          </Field>

          {/* Price + Category side by side */}
          <div className="grid grid-cols-2 gap-3">
            <Field label="Price (₹)" error={errors.price?.message}>
              <input
                id="field-price"
                type="number"
                step="0.01"
                min="0.01"
                {...register('price', {
                  required: 'Price is required',
                  min: { value: 0.01, message: 'Must be > 0' },
                })}
                placeholder="0.00"
                className={inputCls(errors.price)}
              />
            </Field>

            <Field label="Category">
              <select
                id="field-category"
                {...register('category_id')}
                className={inputCls()}
              >
                <option value="">— None —</option>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </Field>
          </div>

          {/* Toggles row */}
          <div className="flex gap-4">
            {/* Veg toggle */}
            <ToggleField
              id="field-is-veg"
              label="Vegetarian"
              value={isVeg}
              onToggle={() => setValue('is_veg', !isVeg)}
              activeClass="bg-green-500/20 text-green-400 border-green-500/30"
              icon={isVeg ? <Leaf className="h-3.5 w-3.5" /> : <Drumstick className="h-3.5 w-3.5" />}
              activeLabel="Veg"
              inactiveLabel="Non-veg"
            />

            {/* Available toggle */}
            <ToggleField
              id="field-is-available"
              label="Available"
              value={isAvailable}
              onToggle={() => setValue('is_available', !isAvailable)}
              activeClass="bg-primary/20 text-primary border-primary/30"
              activeLabel="Available"
              inactiveLabel="Unavailable"
            />
          </div>

          {/* Tags */}
          <Field label="Tags (comma-separated, optional)">
            <input
              id="field-tags"
              {...register('tags')}
              placeholder="popular, spicy, bestseller"
              className={inputCls()}
            />
          </Field>

          {/* Image URL */}
          <Field label="Image URL (optional)">
            <input
              id="field-image-url"
              {...register('image_url')}
              placeholder="https://…"
              className={inputCls()}
            />
          </Field>
        </form>

        <DialogFooter showCloseButton>
          <Button
            id="menu-form-submit-btn"
            type="submit"
            form="menu-item-form"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving…</>
              : isEdit ? 'Save Changes' : 'Add Item'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function Field({ label, error, children }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}

function ToggleField({ id, label, value, onToggle, activeClass, icon, activeLabel, inactiveLabel }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <button
        id={id}
        type="button"
        onClick={onToggle}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-all',
          value
            ? activeClass
            : 'border-border bg-surface text-muted-foreground hover:bg-white/5'
        )}
      >
        {icon}
        {value ? activeLabel : inactiveLabel}
      </button>
    </div>
  )
}

function inputCls(error) {
  return cn(
    'w-full rounded-lg border bg-surface px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60',
    'focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all',
    error
      ? 'border-destructive/60 focus:border-destructive/60'
      : 'border-input focus:border-primary/60'
  )
}
