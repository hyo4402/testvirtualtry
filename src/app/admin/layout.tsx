'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Package, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'antsomi2024'

const nav = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/san-pham', label: 'Sản phẩm', icon: Package },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [authed, setAuthed] = useState(false)
  const [pw, setPw] = useState('')
  const [error, setError] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    if (sessionStorage.getItem('admin_authed') === '1') setAuthed(true)
  }, [])

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50">
        <div className="w-full max-w-sm rounded-2xl bg-white shadow-sm border border-zinc-200 p-8">
          <div className="mb-6 text-center">
            <div className="font-bold text-2xl text-zinc-900">Antsomi Admin</div>
            <div className="mt-1 text-sm text-zinc-500">Nhập mật khẩu để tiếp tục</div>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (pw === ADMIN_PASSWORD) {
                sessionStorage.setItem('admin_authed', '1')
                setAuthed(true)
              } else {
                setError(true)
              }
            }}
            className="space-y-4"
          >
            <Input
              type="password"
              placeholder="Mật khẩu"
              value={pw}
              onChange={(e) => { setPw(e.target.value); setError(false) }}
              className={error ? 'border-red-400' : ''}
              autoFocus
            />
            {error && <p className="text-xs text-red-500">Mật khẩu không đúng</p>}
            <Button type="submit" className="w-full">Đăng nhập</Button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-zinc-50">
      {/* Sidebar */}
      <aside className="w-56 bg-white border-r border-zinc-100 flex flex-col">
        <div className="p-5 border-b border-zinc-100">
          <div className="font-bold text-zinc-900">Antsomi</div>
          <div className="text-xs text-zinc-400 mt-0.5">Admin Panel</div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {nav.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                pathname === href
                  ? 'bg-black text-white'
                  : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="p-3 border-t border-zinc-100">
          <button
            onClick={() => { sessionStorage.removeItem('admin_authed'); setAuthed(false) }}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 p-8 overflow-auto">{children}</main>
    </div>
  )
}
