'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Pencil, Trash2, Plus } from 'lucide-react'
import { Product } from '@/types'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/button'

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  const load = () => {
    fetch('/api/products?limit=200')
      .then((r) => r.json())
      .then((d) => { setProducts(d.products || []); setLoading(false) })
  }

  useEffect(() => { load() }, [])

  const handleDelete = async (id: string) => {
    if (!confirm('Ẩn sản phẩm này?')) return
    await fetch(`/api/products/${id}`, { method: 'DELETE' })
    load()
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Sản phẩm</h1>
          <p className="text-sm text-zinc-500 mt-1">{products.length} sản phẩm</p>
        </div>
        <Button asChild>
          <Link href="/admin/san-pham/them">
            <Plus className="h-4 w-4" /> Thêm mới
          </Link>
        </Button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-16 rounded-xl bg-zinc-100 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-zinc-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-zinc-50 border-b border-zinc-200">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-zinc-600">Sản phẩm</th>
                <th className="text-left px-4 py-3 font-medium text-zinc-600 hidden md:table-cell">Shop</th>
                <th className="text-left px-4 py-3 font-medium text-zinc-600 hidden md:table-cell">Giá</th>
                <th className="text-right px-4 py-3 font-medium text-zinc-600">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {products.map((p) => (
                <tr key={p.id} className="bg-white hover:bg-zinc-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-zinc-100 overflow-hidden flex-shrink-0">
                        {p.thumbnail_url || p.image_url ? (
                          <img src={p.thumbnail_url || p.image_url} alt={p.name} className="h-full w-full object-cover" />
                        ) : (
                          <div className="flex h-full items-center justify-center text-lg">👕</div>
                        )}
                      </div>
                      <div className="font-medium text-zinc-900 line-clamp-1">{p.name}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-zinc-500 hidden md:table-cell">{p.shop_name}</td>
                  <td className="px-4 py-3 text-zinc-600 hidden md:table-cell">{formatPrice(p.price)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={`/admin/san-pham/${p.id}/sua`}>
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(p.id)}
                        className="text-red-500 hover:text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
