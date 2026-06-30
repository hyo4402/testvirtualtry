import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-100 bg-white py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="font-bold text-xl text-zinc-900">Antsomi</div>
            <p className="mt-2 text-sm text-zinc-500 max-w-xs">
              Nền tảng thử đồ nam trực tuyến bằng AI. Không cần ra cửa hàng.
            </p>
          </div>

          <div className="flex gap-16">
            <div>
              <div className="text-sm font-semibold text-zinc-900 mb-3">Khám phá</div>
              <div className="flex flex-col gap-2 text-sm text-zinc-500">
                <Link href="/san-pham" className="hover:text-zinc-900">Sản phẩm</Link>
                <Link href="/thu-do" className="hover:text-zinc-900">Thử đồ</Link>
              </div>
            </div>
            <div>
              <div className="text-sm font-semibold text-zinc-900 mb-3">Liên hệ</div>
              <div className="flex flex-col gap-2 text-sm text-zinc-500">
                <span>shop@antsomi.vn</span>
                <span>Hợp tác shop</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-zinc-100 pt-6 text-center text-xs text-zinc-400">
          © {new Date().getFullYear()} Antsomi. Bảo lưu mọi quyền.
        </div>
      </div>
    </footer>
  )
}
