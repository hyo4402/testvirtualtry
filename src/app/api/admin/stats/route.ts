import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase/server'

export async function GET() {
  const today = new Date().toISOString().split('T')[0]

  const [productsRes, totalRes, todayRes] = await Promise.all([
    supabaseAdmin.from('products').select('id', { count: 'exact', head: true }).eq('is_active', true),
    supabaseAdmin.from('try_on_sessions').select('id', { count: 'exact', head: true }),
    supabaseAdmin.from('try_on_sessions').select('id', { count: 'exact', head: true })
      .gte('created_at', today),
  ])

  return NextResponse.json({
    totalProducts: productsRes.count ?? 0,
    totalSessions: totalRes.count ?? 0,
    todaySessions: todayRes.count ?? 0,
  })
}
