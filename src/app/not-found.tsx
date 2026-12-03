import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 py-20">
      <div className="max-w-lg">
        <Link href="/">
          <Logo />
        </Link>
        <h1 className="display mt-10 text-6xl font-extrabold text-leaf">Không tìm thấy trang</h1>
        <p className="mt-4 text-lg text-muted">Trang này có thể đã được đổi tên hoặc sản phẩm đã ngừng bán.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="inline-flex h-13 items-center rounded-full bg-leaf px-7 font-semibold text-rice">
            Về trang chủ
          </Link>
          <Link href="/san-pham" className="inline-flex h-13 items-center rounded-full px-6 font-semibold text-leaf ring-2 ring-leaf">
            Xem sản phẩm
          </Link>
        </div>
      </div>
    </main>
  );
}
