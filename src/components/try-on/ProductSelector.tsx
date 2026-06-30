'use client'

import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import { Product, Category } from '@/types'
import { formatPrice, cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'

interface Props {
  selectedProduct: Product | null
  onSelect: (product: Product) => void
}

export default function ProductSelector({ selectedProduct, onSelect }: Props) {
  const [categories, setCategories] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('/api/categories').then((r) => r.json()),
      fetch('/api/products').then((r) => r.json()),
    ]).then(([catData, prodData]) => {
      setCategories(catData.categories || [])
      setProducts(prodData.products || [])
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
    <div className="flex h-full flex-col gap-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        <Input
          placeholder="Tìm sản phẩm..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setActiveCategory('all')}
          className={cn(
            'flex-shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
            activeCategory === 'all'
              ? 'bg-black text-white'
              : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
          )}
        >
          Tất cả
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveCategory(c.id)}
            className={cn(
              'flex-shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
              activeCategory === c.id
                ? 'bg-black text-white'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
            )}
          >
            {c.icon} {c.name}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="grid grid-cols-2 gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] rounded-xl bg-zinc-100 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex h-40 items-center justify-center text-sm text-zinc-400">
            Không tìm thấy sản phẩm
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filtered.map((p) => (
              <button
                key={p.id}
                onClick={() => onSelect(p)}
                className={cn(
                  'group relative rounded-xl border-2 overflow-hidden text-left transition-all',
                  selectedProduct?.id === p.id
                    ? 'border-black shadow-md'
                    : 'border-transparent hover:border-zinc-300'
                )}
              >
                <div className="aspect-[3/4] bg-zinc-100">
                  {p.thumbnail_url || p.image_url ? (
                    <img
                      src={p.thumbnail_url || p.image_url}
                      alt={p.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-4xl">👕</div>
                  )}
                </div>
                <div className="p-2">
                  <div className="text-xs text-zinc-400 truncate">{p.shop_name}</div>
                  <div className="text-xs font-medium text-zinc-900 line-clamp-1">{p.name}</div>
                  <div className="text-xs text-zinc-600">{formatPrice(p.price)}</div>
                </div>
                {selectedProduct?.id === p.id && (
                  <div className="absolute top-2 right-2 rounded-full bg-black text-white text-xs px-1.5 py-0.5">
                    ✓
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
