'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Category } from '@/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function AddProductPage() {
  const router = useRouter()
  const [categories, setCategories] = useState<Category[]>([])
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [form, setForm] = useState({
    name: '',
    category_id: '',
    shop_name: '',
    price: '',
    image_url: '',
    thumbnail_url: '',
    buy_link: '',
    tags: '',
  })

  useEffect(() => {
    fetch('/api/categories').then((r) => r.json()).then((d) => setCategories(d.categories || []))
  }, [])

  const set = (field: string, value: string) => setForm((f) => ({ ...f, [field]: value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          price: parseInt(form.price) || 0,
          tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
        }),
      })
      if (!res.ok) {
        const d = await res.json()
        throw new Error(d.error || 'Lỗi')
      }
      router.push('/admin/san-pham')
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Có lỗi xảy ra')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-900">Thêm sản phẩm mới</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="name">Tên sản phẩm *</Label>
            <Input id="name" value={form.name} onChange={(e) => set('name', e.target.value)} required placeholder="Áo thun basic trắng" />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="category">Danh mục *</Label>
            <select
              id="category"
              value={form.category_id}
              onChange={(e) => set('category_id', e.target.value)}
              required
              className="flex h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              <option value="">Chọn danh mục</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="shop">Tên shop</Label>
            <Input id="shop" value={form.shop_name} onChange={(e) => set('shop_name', e.target.value)} placeholder="Urban Fashion" />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="price">Giá (VNĐ)</Label>
            <Input id="price" type="number" value={form.price} onChange={(e) => set('price', e.target.value)} placeholder="350000" />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="buy_link">Link mua hàng</Label>
            <Input id="buy_link" type="url" value={form.buy_link} onChange={(e) => set('buy_link', e.target.value)} placeholder="https://..." />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="image_url">URL ảnh sản phẩm (nền trắng) *</Label>
            <Input id="image_url" type="url" value={form.image_url} onChange={(e) => set('image_url', e.target.value)} required placeholder="https://..." />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="thumbnail_url">URL ảnh thumbnail</Label>
            <Input id="thumbnail_url" type="url" value={form.thumbnail_url} onChange={(e) => set('thumbnail_url', e.target.value)} placeholder="https://..." />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="tags">Tags (phân cách bằng dấu phẩy)</Label>
            <Input id="tags" value={form.tags} onChange={(e) => set('tags', e.target.value)} placeholder="streetwear, basic, công sở" />
          </div>
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <div className="flex gap-3 pt-2">
          <Button type="submit" disabled={saving}>
            {saving ? 'Đang lưu...' : 'Thêm sản phẩm'}
          </Button>
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Hủy
          </Button>
        </div>
      </form>
    </div>
  )
}
