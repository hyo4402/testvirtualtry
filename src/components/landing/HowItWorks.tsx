const steps = [
  {
    step: '01',
    icon: '📸',
    title: 'Upload ảnh của bạn',
    desc: 'Chụp ảnh toàn thân hoặc upload từ thư viện. Chất lượng tốt nhất khi đứng thẳng, đủ sáng.',
  },
  {
    step: '02',
    icon: '👗',
    title: 'Chọn trang phục',
    desc: 'Browse hàng trăm sản phẩm nam: áo, quần, áo khoác, phụ kiện từ các shop uy tín.',
  },
  {
    step: '03',
    icon: '✨',
    title: 'AI xử lý & hiển thị',
    desc: 'Gemini AI ghép trang phục lên ảnh của bạn chỉ trong vài giây. Download và mua ngay!',
  },
]

export default function HowItWorks() {
  return (
    <section className="bg-zinc-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-zinc-900">Chỉ 3 bước đơn giản</h2>
          <p className="mt-4 text-zinc-500">Không cần tài khoản. Không cần cài app.</p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={i} className="relative flex flex-col items-center text-center">
              {i < steps.length - 1 && (
                <div className="absolute top-10 left-1/2 hidden h-px w-full bg-zinc-200 md:block" />
              )}
              <div className="relative z-10 mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-sm border border-zinc-200 text-4xl">
                {s.icon}
              </div>
              <div className="text-xs font-bold tracking-widest text-zinc-400 mb-2">{s.step}</div>
              <h3 className="text-lg font-semibold text-zinc-900 mb-2">{s.title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
