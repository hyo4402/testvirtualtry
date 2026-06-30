const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL!

export interface TryOnRequest {
  session_id: string
  user_image_url: string
  product_image_url: string
  product_name: string
  category_type: string
}

export interface TryOnResponse {
  success: boolean
  result_url?: string
  error?: string
}

export async function triggerTryOn(payload: TryOnRequest): Promise<TryOnResponse> {
  const res = await fetch(N8N_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(60000),
  })

  if (!res.ok) {
    throw new Error(`n8n webhook error: ${res.status}`)
  }

  return res.json()
}
