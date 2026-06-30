import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase/server'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const limit = parseInt(searchParams.get('limit') || '100')
  const category = searchParams.get('category')
  const search = searchParams.get('search')

  let query = supabaseAdmin
    .from('products')
    .select('*, categories(*)')
    .eq('is_active', true)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (category) query = query.eq('category_id', category)
  if (search) query = query.ilike('name', `%${search}%`)

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ products: data })
}

export async function POST(req: NextRequest) {
  // Admin only — checked via middleware
  const body = await req.json()
  const { name, category_id, shop_name, price, image_url, thumbnail_url, buy_link, tags } = body

  if (!name || !category_id || !image_url) {
    return NextResponse.json({ error: 'Thiếu thông tin bắt buộc' }, { status: 400 })
  }

  const { data, error } = await supabaseAdmin
    .from('products')
    .insert({ name, category_id, shop_name, price, image_url, thumbnail_url, buy_link, tags })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ product: data }, { status: 201 })
}
