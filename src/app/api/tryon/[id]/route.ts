import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase/server'

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const { data, error } = await supabaseAdmin
    .from('try_on_sessions')
    .select('id, status, result_url, processing_ms')
    .eq('id', id)
    .single()

  if (error || !data) {
    return NextResponse.json({ error: 'Session không tồn tại' }, { status: 404 })
  }

  return NextResponse.json(data)
}

// Called by n8n when result is ready
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const { result_url, status, processing_ms } = await req.json()

  const { error } = await supabaseAdmin
    .from('try_on_sessions')
    .update({ result_url, status, processing_ms })
    .eq('id', id)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ ok: true })
}
