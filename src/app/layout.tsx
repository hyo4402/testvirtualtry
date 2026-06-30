import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Antsomi — Thử đồ nam trực tuyến bằng AI",
  description: "Upload ảnh của bạn và thử hàng trăm trang phục nam chỉ trong vài giây nhờ AI.",
  keywords: ["thử đồ online", "virtual try-on", "thời trang nam", "AI fashion"],
  openGraph: {
    title: "Antsomi — Thử đồ nam trực tuyến bằng AI",
    description: "Upload ảnh của bạn và thử hàng trăm trang phục nam chỉ trong vài giây nhờ AI.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className={`${geist.className} bg-white text-zinc-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}
