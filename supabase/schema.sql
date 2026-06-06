-- ============================================================
-- QRBite — Supabase SQL Schema
-- Version: 2.0
-- Run in Supabase SQL Editor (Dashboard → SQL Editor → New Query)
-- Run sections in order: Tables → Triggers → Indexes → RLS → Seed
-- ============================================================


-- ─────────────────────────────────────────────────────────────
-- SECTION 1: TABLE CREATION
-- Order matters — parent tables before child tables.
-- ─────────────────────────────────────────────────────────────

-- 1. menu_categories (no dependencies)
CREATE TABLE IF NOT EXISTS public.menu_categories (
  id            uuid          PRIMARY KEY DEFAULT gen_random_uuid(),
  name          text          NOT NULL UNIQUE,
  display_order integer       NOT NULL DEFAULT 0,
  created_at    timestamptz   NOT NULL DEFAULT now()
);

-- 2. menu_items (depends on: menu_categories)
CREATE TABLE IF NOT EXISTS public.menu_items (
  id            uuid          PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id   uuid          REFERENCES public.menu_categories(id) ON DELETE SET NULL,
  name          text          NOT NULL,
  description   text,
  price         numeric(10,2) NOT NULL CHECK (price > 0),
  is_veg        boolean       NOT NULL DEFAULT true,
  is_available  boolean       NOT NULL DEFAULT true,
  tags          text[]        NOT NULL DEFAULT '{}',
  image_url     text,
  created_at    timestamptz   NOT NULL DEFAULT now(),
  updated_at    timestamptz   NOT NULL DEFAULT now()
);

-- 3. tables (no dependencies)
CREATE TABLE IF NOT EXISTS public.tables (
  id            uuid          PRIMARY KEY DEFAULT gen_random_uuid(),
  table_number  integer       NOT NULL UNIQUE,
  capacity      integer       NOT NULL,
  status        text          NOT NULL DEFAULT 'available'
                              CHECK (status IN ('available', 'occupied', 'reserved')),
  qr_code_url   text,
  created_at    timestamptz   NOT NULL DEFAULT now()
);

-- 4. orders (depends on: tables)
CREATE TABLE IF NOT EXISTS public.orders (
  id              uuid          PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number    text          NOT NULL UNIQUE,
  table_id        uuid          NOT NULL REFERENCES public.tables(id) ON DELETE RESTRICT,
  customer_name   text          NOT NULL,
  customer_phone  text          NOT NULL,
  status          text          NOT NULL DEFAULT 'pending'
                                CHECK (status IN (
                                  'pending', 'confirmed', 'preparing',
                                  'ready', 'delivered', 'cancelled'
                                )),
  notes           text,
  total_amount    numeric(10,2) NOT NULL CHECK (total_amount >= 0),
  payment_method  text          CHECK (payment_method IN ('cash', 'upi', 'card')),
  payment_status  text          NOT NULL DEFAULT 'unpaid'
                                CHECK (payment_status IN ('unpaid', 'paid')),
  created_at      timestamptz   NOT NULL DEFAULT now(),
  updated_at      timestamptz   NOT NULL DEFAULT now()
);

-- 5. order_items (depends on: orders, menu_items)
CREATE TABLE IF NOT EXISTS public.order_items (
  id            uuid          PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id      uuid          NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  menu_item_id  uuid          REFERENCES public.menu_items(id) ON DELETE SET NULL,
  item_name     text          NOT NULL,
  item_price    numeric(10,2) NOT NULL CHECK (item_price > 0),
  quantity      integer       NOT NULL CHECK (quantity > 0),
  subtotal      numeric(10,2) GENERATED ALWAYS AS (item_price * quantity) STORED,
  created_at    timestamptz   NOT NULL DEFAULT now()
);

-- 6. profiles (depends on: auth.users — built-in Supabase)
CREATE TABLE IF NOT EXISTS public.profiles (
  id            uuid          PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role          text          NOT NULL CHECK (role IN ('admin', 'kitchen')),
  display_name  text          NOT NULL,
  email         text          NOT NULL,
  created_at    timestamptz   NOT NULL DEFAULT now()
);


-- ─────────────────────────────────────────────────────────────
-- SECTION 2: TRIGGERS
-- Auto-update updated_at on row changes.
-- ─────────────────────────────────────────────────────────────

-- Reusable trigger function
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Apply to menu_items
CREATE OR REPLACE TRIGGER trg_menu_items_updated_at
  BEFORE UPDATE ON public.menu_items
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Apply to orders
CREATE OR REPLACE TRIGGER trg_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();


-- ─────────────────────────────────────────────────────────────
-- SECTION 3: INDEXES
-- ─────────────────────────────────────────────────────────────

-- menu_items: fast category filtering and availability toggle
CREATE INDEX IF NOT EXISTS idx_menu_items_category_id    ON public.menu_items(category_id);
CREATE INDEX IF NOT EXISTS idx_menu_items_is_available   ON public.menu_items(is_available);

-- orders: kitchen and admin filter by status constantly
CREATE INDEX IF NOT EXISTS idx_orders_status             ON public.orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_table_id           ON public.orders(table_id);
CREATE INDEX IF NOT EXISTS idx_orders_created_at         ON public.orders(created_at DESC);

-- order_items: fast lookup of all items within an order
CREATE INDEX IF NOT EXISTS idx_order_items_order_id      ON public.order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_menu_item_id  ON public.order_items(menu_item_id);

-- menu_categories: UI always sorts by display_order
CREATE INDEX IF NOT EXISTS idx_menu_categories_order     ON public.menu_categories(display_order);


-- ─────────────────────────────────────────────────────────────
-- SECTION 4: REALTIME
-- Enable Postgres replication for live order updates.
-- ─────────────────────────────────────────────────────────────

ALTER PUBLICATION supabase_realtime ADD TABLE public.orders;


-- ─────────────────────────────────────────────────────────────
-- SECTION 5: ROW LEVEL SECURITY (RLS)
-- ─────────────────────────────────────────────────────────────

ALTER TABLE public.menu_categories  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.menu_items       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tables           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles         ENABLE ROW LEVEL SECURITY;

-- Helper: resolve current user role from profiles
CREATE OR REPLACE FUNCTION public.get_my_role()
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid();
$$;

-- ── menu_categories ──
CREATE POLICY "Public read menu_categories"
  ON public.menu_categories FOR SELECT USING (true);

CREATE POLICY "Admin manage menu_categories"
  ON public.menu_categories FOR ALL
  USING (public.get_my_role() = 'admin')
  WITH CHECK (public.get_my_role() = 'admin');

-- ── menu_items ──
CREATE POLICY "Public read menu_items"
  ON public.menu_items FOR SELECT USING (true);

CREATE POLICY "Admin manage menu_items"
  ON public.menu_items FOR ALL
  USING (public.get_my_role() = 'admin')
  WITH CHECK (public.get_my_role() = 'admin');

-- ── tables ──
CREATE POLICY "Public read tables"
  ON public.tables FOR SELECT USING (true);

CREATE POLICY "Admin manage tables"
  ON public.tables FOR ALL
  USING (public.get_my_role() = 'admin')
  WITH CHECK (public.get_my_role() = 'admin');

-- ── orders ──
CREATE POLICY "Anon insert orders"
  ON public.orders FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone read orders"
  ON public.orders FOR SELECT USING (true);

CREATE POLICY "Kitchen and admin update orders"
  ON public.orders FOR UPDATE
  USING (public.get_my_role() IN ('kitchen', 'admin'))
  WITH CHECK (public.get_my_role() IN ('kitchen', 'admin'));

CREATE POLICY "Admin delete orders"
  ON public.orders FOR DELETE
  USING (public.get_my_role() = 'admin');

-- ── order_items ──
CREATE POLICY "Anon insert order_items"
  ON public.order_items FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone read order_items"
  ON public.order_items FOR SELECT USING (true);

CREATE POLICY "Admin manage order_items"
  ON public.order_items FOR ALL
  USING (public.get_my_role() = 'admin')
  WITH CHECK (public.get_my_role() = 'admin');

-- ── profiles ──
CREATE POLICY "User read own profile"
  ON public.profiles FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Admin read all profiles"
  ON public.profiles FOR SELECT
  USING (public.get_my_role() = 'admin');

-- Allow a newly signed-up user to insert their own profile row.
-- This is required because on first signup the user has no role yet,
-- so get_my_role() returns NULL and the Admin policy blocks them.
CREATE POLICY "User insert own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Admin manage profiles"
  ON public.profiles FOR ALL
  USING (public.get_my_role() = 'admin')
  WITH CHECK (public.get_my_role() = 'admin');


-- ─────────────────────────────────────────────────────────────
-- SECTION 6: SEED DATA
-- Run once after schema is applied.
-- ─────────────────────────────────────────────────────────────

-- menu_categories
INSERT INTO public.menu_categories (name, display_order) VALUES
  ('Starters',       1),
  ('Mains',          2),
  ('Breads',         3),
  ('Rice & Biryani', 4),
  ('Beverages',      5),
  ('Desserts',       6)
ON CONFLICT (name) DO NOTHING;

-- menu_items
INSERT INTO public.menu_items (category_id, name, description, price, is_veg, is_available, tags) VALUES
  ((SELECT id FROM public.menu_categories WHERE name = 'Starters'),       'Paneer Tikka',   'Marinated paneer cubes grilled in a tandoor',    280, true,  true,  '{popular,spicy}'),
  ((SELECT id FROM public.menu_categories WHERE name = 'Starters'),       'Chicken 65',     'Crispy deep-fried chicken with curry leaves',    320, false, true,  '{spicy}'),
  ((SELECT id FROM public.menu_categories WHERE name = 'Mains'),          'Dal Makhani',    'Slow-cooked black lentils in butter and cream',  260, true,  true,  '{bestseller}'),
  ((SELECT id FROM public.menu_categories WHERE name = 'Mains'),          'Butter Chicken', 'Tender chicken in a rich tomato-cream gravy',    380, false, true,  '{bestseller}'),
  ((SELECT id FROM public.menu_categories WHERE name = 'Rice & Biryani'), 'Chicken Biryani','Fragrant basmati rice with spiced chicken',      350, false, true,  '{popular}'),
  ((SELECT id FROM public.menu_categories WHERE name = 'Rice & Biryani'), 'Veg Biryani',    'Fragrant basmati rice with seasonal vegetables', 280, true,  true,  '{}'),
  ((SELECT id FROM public.menu_categories WHERE name = 'Breads'),         'Butter Naan',    'Leavened bread brushed with butter',              60, true,  true,  '{}'),
  ((SELECT id FROM public.menu_categories WHERE name = 'Breads'),         'Garlic Naan',    'Leavened bread topped with garlic and butter',    70, true,  true,  '{popular}'),
  ((SELECT id FROM public.menu_categories WHERE name = 'Beverages'),      'Mango Lassi',    'Chilled yogurt drink blended with sweet mango',  120, true,  true,  '{cold}'),
  ((SELECT id FROM public.menu_categories WHERE name = 'Desserts'),       'Gulab Jamun',    'Soft milk-solid dumplings in rose sugar syrup',   80, true,  false, '{}');

-- tables (T1–T12)
INSERT INTO public.tables (table_number, capacity, status) VALUES
  (1,  2, 'available'),
  (2,  4, 'available'),
  (3,  4, 'available'),
  (4,  6, 'available'),
  (5,  4, 'available'),
  (6,  8, 'available'),
  (7,  2, 'available'),
  (8,  2, 'available'),
  (9,  4, 'available'),
  (10, 4, 'available'),
  (11, 6, 'available'),
  (12, 6, 'available')
ON CONFLICT (table_number) DO NOTHING;
