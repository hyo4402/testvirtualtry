'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Product } from '@/types'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/button'

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    fetch('/api/products?limit=8')
      .then((r) => r.json())
      .then((data) => setProducts(data.products || []))
      .catch(() => {})
  }, [])

  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-4xl font-bold text-zinc-900">Sản phẩm nổi bật</h2>
            <p className="mt-2 text-zinc-500">Được thử nhiều nhất tuần này</p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/san-pham">
              Xem tất cả <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {products.length === 0 ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] rounded-xl bg-zinc-100 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {products.map((p) => (
              <Link
                key={p.id}
                href={`/thu-do?product=${p.id}`}
                className="group cursor-pointer"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-xl bg-zinc-100 mb-3">
                  {p.thumbnail_url || p.image_url ? (
                    <img
                      src={p.thumbnail_url || p.image_url}
                      alt={p.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-5xl">👕</div>
                  )}
                </div>
                <div>
                  <div className="text-xs text-zinc-400 mb-0.5">{p.shop_name}</div>
                  <div className="font-medium text-zinc-900 text-sm line-clamp-1">{p.name}</div>
                  <div className="text-sm text-zinc-600 mt-0.5">{formatPrice(p.price)}</div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
