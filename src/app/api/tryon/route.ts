import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase/server'
import { triggerTryOn } from '@/lib/n8n'

export async function POST(req: NextRequest) {
  try {
    const { user_image_url, product_id } = await req.json()

    if (!user_image_url || !product_id) {
      return NextResponse.json({ error: 'Thiếu thông tin' }, { status: 400 })
    }

    // Fetch product info
    const { data: product, error: productError } = await supabaseAdmin
      .from('products')
      .select('*, categories(*)')
      .eq('id', product_id)
      .single()

    if (productError || !product) {
      return NextResponse.json({ error: 'Sản phẩm không tồn tại' }, { status: 404 })
    }

    // Create session record
    const { data: session, error: sessionError } = await supabaseAdmin
      .from('try_on_sessions')
      .insert({
        user_image_url,
        product_id,
        status: 'processing',
      })
      .select()
      .single()

    if (sessionError || !session) {
      throw new Error('Không tạo được session')
    }

    // Trigger n8n async (don't await to avoid timeout)
    triggerTryOn({
      session_id: session.id,
      user_image_url,
      product_image_url: product.image_url,
      product_name: product.name,
      category_type: product.categories?.type || 'clothing',
    }).catch((err) => {
      console.error('n8n trigger error:', err)
      supabaseAdmin
        .from('try_on_sessions')
        .update({ status: 'failed' })
        .eq('id', session.id)
    })

    // Update product stats
    const today = new Date().toISOString().split('T')[0]
    void supabaseAdmin.rpc('increment_product_stat', {
      p_product_id: product_id,
      p_date: today,
    })

    return NextResponse.json({ session_id: session.id })
  } catch (e) {
    console.error('TryOn error:', e)
    return NextResponse.json({ error: 'Lỗi hệ thống' }, { status: 500 })
  }
}
