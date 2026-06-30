'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import { Product, Category } from '@/types'
import { formatPrice, cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'

export default function CataloguePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('/api/products').then((r) => r.json()),
      fetch('/api/categories').then((r) => r.json()),
    ]).then(([prodData, catData]) => {
      setProducts(prodData.products || [])
      setCategories(catData.categories || [])
      setLoading(false)
    })
  }, [])

  const filtered = products.filter((p) => {
    const matchCat = activeCategory === 'all' || p.category_id === activeCategory
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.shop_name?.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-zinc-900">Sản phẩm</h1>
          <p className="mt-2 text-zinc-500">
            {products.length} sản phẩm từ các shop thời trang nam uy tín
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <Input
              placeholder="Tìm sản phẩm..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setActiveCategory('all')}
              className={cn(
                'flex-shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors',
                activeCategory === 'all'
                  ? 'bg-black text-white'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
              )}
            >
              Tất cả ({products.length})
            </button>
            {categories.map((c) => {
              const count = products.filter((p) => p.category_id === c.id).length
              return (
                <button
                  key={c.id}
                  onClick={() => setActiveCategory(c.id)}
                  className={cn(
                    'flex-shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors',
                    activeCategory === c.id
                      ? 'bg-black text-white'
                      : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                  )}
                >
                  {c.icon} {c.name} ({count})
                </button>
              )
            })}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] rounded-xl bg-zinc-100 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex h-60 items-center justify-center text-zinc-400">
            Không tìm thấy sản phẩm phù hợp
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((p) => (
              <Link
                key={p.id}
                href={`/thu-do?product=${p.id}`}
                className="group"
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
                <div className="text-xs text-zinc-400 mb-0.5">{p.shop_name}</div>
                <div className="font-medium text-zinc-900 text-sm line-clamp-2">{p.name}</div>
                <div className="text-sm text-zinc-600 mt-1">{formatPrice(p.price)}</div>
                <div className="mt-2 text-xs text-zinc-400 group-hover:text-black transition-colors">
                  → Thử ngay
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}
