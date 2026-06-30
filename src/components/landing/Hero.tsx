'use client'

import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,0,0,0.03)_0%,_transparent_60%)]" />

      <div className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left — Text */}
          <div className="flex flex-col gap-8">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-1.5 text-sm text-zinc-600">
              <Sparkles className="h-3.5 w-3.5" />
              Powered by Gemini AI
            </div>

            <div>
              <h1 className="text-5xl font-bold tracking-tight text-zinc-900 lg:text-6xl">
                Thử đồ thông minh{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 to-zinc-500">
                  ngay tại nhà
                </span>
              </h1>
              <p className="mt-6 text-lg text-zinc-500 leading-relaxed">
                Upload ảnh của bạn, chọn trang phục yêu thích — AI sẽ ghép lên
                người bạn trong vài giây. Không cần ra cửa hàng, không lo size sai.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/thu-do">
                  Thử ngay miễn phí
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/san-pham">Xem sản phẩm</Link>
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-2">
              {[
                { value: '500+', label: 'Sản phẩm' },
                { value: '20+', label: 'Shop đối tác' },
                { value: '5 giây', label: 'Thời gian xử lý' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-zinc-900">{stat.value}</div>
                  <div className="text-sm text-zinc-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Visual */}
          <div className="relative">
            <div className="relative mx-auto max-w-md">
              <div className="aspect-[4/5] rounded-2xl bg-zinc-100 overflow-hidden">
                <div className="flex h-full items-center justify-center">
                  <div className="text-center space-y-4 p-8">
                    <div className="mx-auto h-24 w-24 rounded-full bg-zinc-200 flex items-center justify-center">
                      <span className="text-4xl">👔</span>
                    </div>
                    <p className="text-zinc-400 text-sm">
                      Upload ảnh & thử đồ ngay
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              <div className="absolute -left-6 top-1/4 rounded-xl bg-white shadow-lg border border-zinc-100 p-3 flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-zinc-100 flex items-center justify-center text-lg">👕</div>
                <div>
                  <div className="text-xs font-semibold text-zinc-900">Áo thun basic</div>
                  <div className="text-xs text-zinc-400">Đang thử...</div>
                </div>
              </div>

              <div className="absolute -right-6 bottom-1/4 rounded-xl bg-white shadow-lg border border-zinc-100 p-3">
                <div className="text-xs text-zinc-500">Kết quả</div>
                <div className="text-sm font-bold text-green-600 mt-0.5">✓ Phù hợp!</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
