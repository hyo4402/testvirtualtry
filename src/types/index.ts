export interface Category {
  id: string
  name: string
  slug: string
  icon: string
  type: 'clothing' | 'accessory'
}

export interface Product {
  id: string
  name: string
  category_id: string
  category?: Category
  shop_name: string
  price: number
  image_url: string
  thumbnail_url: string
  buy_link: string
  tags: string[]
  is_active: boolean
  created_at: string
}

export interface TryOnSession {
  id: string
  user_image_url: string
  product_id: string
  product?: Product
  result_url: string | null
  status: 'pending' | 'processing' | 'done' | 'failed'
  processing_ms: number | null
  created_at: string
}

export interface ProductStat {
  product_id: string
  try_count: number
  date: string
}
