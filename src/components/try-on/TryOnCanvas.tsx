'use client'

import { useState } from 'react'
import { Loader2, Download, RefreshCcw, ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react'
import { Product } from '@/types'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/utils'

type Status = 'idle' | 'processing' | 'done' | 'error'

interface Props {
  userImageUrl: string | null
  selectedProduct: Product | null
  onTryOn: () => void
  status: Status
  resultUrl: string | null
  errorMsg: string | null
}

export default function TryOnCanvas({
  userImageUrl,
  selectedProduct,
  onTryOn,
  status,
  resultUrl,
  errorMsg,
}: Props) {
  const [showOriginal, setShowOriginal] = useState(false)

  const canTryOn = userImageUrl && selectedProduct && status !== 'processing'

  return (
    <div className="flex flex-col gap-4">
      {/* Result / placeholder area */}
      <div className="relative aspect-[3/4] rounded-2xl bg-zinc-100 overflow-hidden">
        {status === 'idle' && !resultUrl && (
          <div className="flex h-full flex-col items-center justify-center gap-4 text-center px-8">
            {!userImageUrl && (
              <>
                <div className="text-5xl">📸</div>
                <p className="text-sm text-zinc-400">Upload ảnh của bạn bên trái để bắt đầu</p>
              </>
            )}
            {userImageUrl && !selectedProduct && (
              <>
                <img src={userImageUrl} alt="Bạn" className="h-full w-full object-cover" />
                <div className="absolute inset-0 flex items-end justify-center pb-6">
                  <div className="rounded-xl bg-black/60 px-4 py-2 text-sm text-white">
                    Chọn trang phục bên phải →
                  </div>
                </div>
              </>
            )}
            {userImageUrl && selectedProduct && (
              <>
                <img src={userImageUrl} alt="Bạn" className="h-full w-full object-cover" />
                <div className="absolute inset-0 flex items-end justify-center pb-6">
                  <Button onClick={onTryOn} size="lg">
                    ✨ Thử ngay
                  </Button>
                </div>
              </>
            )}
          </div>
        )}

        {status === 'processing' && (
          <div className="flex h-full flex-col items-center justify-center gap-4">
            {userImageUrl && (
              <img src={userImageUrl} alt="Bạn" className="absolute inset-0 h-full w-full object-cover opacity-30" />
            )}
            <div className="relative z-10 flex flex-col items-center gap-3">
              <Loader2 className="h-10 w-10 animate-spin text-zinc-900" />
              <p className="text-sm font-medium text-zinc-700">AI đang xử lý...</p>
              <p className="text-xs text-zinc-400">Khoảng 10-20 giây</p>
            </div>
          </div>
        )}

        {status === 'done' && resultUrl && (
          <>
            <img
              src={showOriginal ? userImageUrl! : resultUrl}
              alt={showOriginal ? 'Ảnh gốc' : 'Kết quả thử đồ'}
              className="h-full w-full object-cover"
            />
            {/* Compare toggle */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex rounded-full bg-black/60 p-1 gap-1">
              <button
                onClick={() => setShowOriginal(true)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  showOriginal ? 'bg-white text-black' : 'text-white'
                }`}
              >
                Gốc
              </button>
              <button
                onClick={() => setShowOriginal(false)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  !showOriginal ? 'bg-white text-black' : 'text-white'
                }`}
              >
                Thử đồ
              </button>
            </div>
          </>
        )}

        {status === 'error' && (
          <div className="flex h-full flex-col items-center justify-center gap-4 px-8 text-center">
            <div className="text-5xl">😞</div>
            <p className="text-sm text-zinc-600">{errorMsg || 'Có lỗi xảy ra. Vui lòng thử lại.'}</p>
            <Button variant="outline" onClick={onTryOn}>
              <RefreshCcw className="h-4 w-4" /> Thử lại
            </Button>
          </div>
        )}
      </div>

      {/* Actions */}
      {status === 'done' && resultUrl && (
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <a
              href={resultUrl}
              download="antsomi-tryon.jpg"
              className="flex-1"
            >
              <Button variant="outline" className="w-full">
                <Download className="h-4 w-4" />
                Tải ảnh về
              </Button>
            </a>
            <Button onClick={onTryOn} variant="outline" className="flex-1">
              <RefreshCcw className="h-4 w-4" />
              Thử lại
            </Button>
          </div>

          {selectedProduct?.buy_link && (
            <a href={selectedProduct.buy_link} target="_blank" rel="noopener noreferrer">
              <Button className="w-full" size="lg">
                <ShoppingBag className="h-4 w-4" />
                Mua {selectedProduct.name} — {formatPrice(selectedProduct.price)}
              </Button>
            </a>
          )}
        </div>
      )}

      {canTryOn && status === 'idle' && (
        <Button onClick={onTryOn} size="lg" className="w-full">
          ✨ Thử ngay với {selectedProduct?.name}
        </Button>
      )}
    </div>
  )
}
