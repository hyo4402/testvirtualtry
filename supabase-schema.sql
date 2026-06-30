-- Run this in Supabase SQL Editor

-- Categories
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  icon TEXT DEFAULT '👕',
  type TEXT NOT NULL CHECK (type IN ('clothing', 'accessory'))
);

-- Products
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  shop_name TEXT,
  price INTEGER DEFAULT 0,
  image_url TEXT NOT NULL,
  thumbnail_url TEXT,
  buy_link TEXT,
  tags TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Try-on sessions
CREATE TABLE try_on_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_image_url TEXT NOT NULL,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  result_url TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'done', 'failed')),
  processing_ms INTEGER,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Product stats
CREATE TABLE product_stats (
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  try_count INTEGER DEFAULT 0,
  date DATE DEFAULT CURRENT_DATE,
  PRIMARY KEY (product_id, date)
);

-- Helper function for incrementing stats
CREATE OR REPLACE FUNCTION increment_product_stat(p_product_id UUID, p_date DATE)
RETURNS void LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO product_stats (product_id, date, try_count)
  VALUES (p_product_id, p_date, 1)
  ON CONFLICT (product_id, date)
  DO UPDATE SET try_count = product_stats.try_count + 1;
END;
$$;

-- Seed default categories
INSERT INTO categories (name, slug, icon, type) VALUES
  ('Áo', 'ao', '👕', 'clothing'),
  ('Quần', 'quan', '👖', 'clothing'),
  ('Áo khoác', 'ao-khoac', '🧥', 'clothing'),
  ('Phụ kiện', 'phu-kien', '🕶️', 'accessory');

-- RLS Policies (enable RLS then add policies)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE try_on_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_stats ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Public read products" ON products FOR SELECT USING (is_active = true);
CREATE POLICY "Public read categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Public read sessions" ON try_on_sessions FOR SELECT USING (true);
CREATE POLICY "Public insert sessions" ON try_on_sessions FOR INSERT WITH CHECK (true);

-- Storage bucket (create in Supabase dashboard: Storage > New bucket)
-- Bucket name: tryon-images
-- Public: true
-- File size limit: 10MB
-- Allowed MIME types: image/jpeg, image/png, image/webp
