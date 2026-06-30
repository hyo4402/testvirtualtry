'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl tracking-tight text-zinc-900">
          Antsomi
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-600">
          <Link href="/san-pham" className="hover:text-zinc-900 transition-colors">Sản phẩm</Link>
          <Link href="/thu-do" className="hover:text-zinc-900 transition-colors">Thử đồ</Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button asChild>
            <Link href="/thu-do">Thử ngay</Link>
          </Button>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-zinc-100 bg-white px-6 py-4 flex flex-col gap-4">
          <Link href="/san-pham" className="text-sm text-zinc-700" onClick={() => setOpen(false)}>Sản phẩm</Link>
          <Link href="/thu-do" className="text-sm text-zinc-700" onClick={() => setOpen(false)}>Thử đồ</Link>
          <Button asChild size="sm">
            <Link href="/thu-do" onClick={() => setOpen(false)}>Thử ngay</Link>
          </Button>
        </div>
      )}
    </header>
  )
}
