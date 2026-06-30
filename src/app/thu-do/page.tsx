'use client'

import { useState, useEffect, useCallback, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Navbar from '@/components/landing/Navbar'
import PhotoUploader from '@/components/try-on/PhotoUploader'
import ProductSelector from '@/components/try-on/ProductSelector'
import TryOnCanvas from '@/components/try-on/TryOnCanvas'
import { Product } from '@/types'

type Status = 'idle' | 'processing' | 'done' | 'error'

function TryOnContent() {
  const searchParams = useSearchParams()
  const [userImageUrl, setUserImageUrl] = useState<string | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [resultUrl, setResultUrl] = useState<string | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [sessionId, setSessionId] = useState<string | null>(null)

  // Pre-select product from URL param
  useEffect(() => {
    const productId = searchParams.get('product')
    if (productId) {
      fetch(`/api/products/${productId}`)
        .then((r) => r.json())
        .then(({ product }) => { if (product) setSelectedProduct(product) })
        .catch(() => {})
    }
  }, [searchParams])

  // Poll for result
  useEffect(() => {
    if (!sessionId || status !== 'processing') return

    let attempts = 0
    const maxAttempts = 20 // 40s max

    const poll = setInterval(async () => {
      attempts++
      try {
        const res = await fetch(`/api/tryon/${sessionId}`)
        const data = await res.json()

        if (data.status === 'done' && data.result_url) {
          clearInterval(poll)
          setResultUrl(data.result_url)
          setStatus('done')
        } else if (data.status === 'failed') {
          clearInterval(poll)
          setStatus('error')
          setErrorMsg('AI xử lý thất bại. Vui lòng thử lại.')
        } else if (attempts >= maxAttempts) {
          clearInterval(poll)
          setStatus('error')
          setErrorMsg('Quá thời gian chờ. Vui lòng thử lại.')
        }
      } catch {
        if (attempts >= maxAttempts) {
          clearInterval(poll)
          setStatus('error')
        }
      }
    }, 2000)

    return () => clearInterval(poll)
  }, [sessionId, status])

  const handleTryOn = useCallback(async () => {
    if (!userImageUrl || !selectedProduct) return

    setStatus('processing')
    setResultUrl(null)
    setErrorMsg(null)

    try {
      const res = await fetch('/api/tryon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_image_url: userImageUrl,
          product_id: selectedProduct.id,
        }),
      })

      if (!res.ok) throw new Error('Request failed')

      const { session_id } = await res.json()
      setSessionId(session_id)
    } catch {
      setStatus('error')
      setErrorMsg('Không thể kết nối. Kiểm tra lại mạng.')
    }
  }, [userImageUrl, selectedProduct])

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-zinc-900">Thử đồ AI</h1>
          <p className="mt-1 text-zinc-500">Upload ảnh → Chọn trang phục → Xem kết quả ngay</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Step 1: Upload */}
          <div className="rounded-2xl border border-zinc-200 p-5">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-white text-xs font-bold">1</div>
              <h2 className="font-semibold text-zinc-900">Ảnh của bạn</h2>
            </div>
            <PhotoUploader onUpload={setUserImageUrl} />
          </div>

          {/* Step 2: Products */}
          <div className="rounded-2xl border border-zinc-200 p-5 flex flex-col" style={{ maxHeight: '700px' }}>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-white text-xs font-bold">2</div>
              <h2 className="font-semibold text-zinc-900">Chọn trang phục</h2>
            </div>
            <ProductSelector
              selectedProduct={selectedProduct}
              onSelect={(p) => {
                setSelectedProduct(p)
                setStatus('idle')
                setResultUrl(null)
              }}
            />
          </div>

          {/* Step 3: Result */}
          <div className="rounded-2xl border border-zinc-200 p-5">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-white text-xs font-bold">3</div>
              <h2 className="font-semibold text-zinc-900">Kết quả</h2>
            </div>
            <TryOnCanvas
              userImageUrl={userImageUrl}
              selectedProduct={selectedProduct}
              onTryOn={handleTryOn}
              status={status}
              resultUrl={resultUrl}
              errorMsg={errorMsg}
            />
          </div>
        </div>
      </main>
    </>
  )
}

export default function TryOnPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><div className="animate-spin h-8 w-8 border-2 border-black border-t-transparent rounded-full" /></div>}>
      <TryOnContent />
    </Suspense>
  )
}
