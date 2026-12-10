import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { AdminNav } from "@/components/admin/AdminNav";
import { logout } from "@/app/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { isTemporaryDb } from "@/db";

export const metadata: Metadata = { title: { default: "Quản trị", template: "%s | Quản trị" }, robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const s = await requireAdmin();
  return (
    <div className="min-h-screen bg-[#f2f4f0] lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="border-b border-line bg-white lg:sticky lg:top-0 lg:h-screen lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between px-5 py-5">
          <Link href="/admin">
            <Logo />
          </Link>
        </div>
        <AdminNav />
        <div className="hidden px-5 pt-6 text-sm text-muted lg:block">
          <p className="truncate font-medium text-ink">{s.name}</p>
          <p className="truncate">{s.email}</p>
        </div>
      </aside>
      <div className="min-w-0">
        <header className="flex items-center justify-end gap-2 border-b border-line bg-white/70 px-6 py-3 backdrop-blur">
          <Link href="/" target="_blank" className="inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-medium hover:bg-mist">
            <ExternalLink size={16} aria-hidden /> Xem website
          </Link>
          <form action={logout}>
            <button className="inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-medium hover:bg-mist">
              <LogOut size={16} aria-hidden /> Đăng xuất
            </button>
          </form>
        </header>
        {isTemporaryDb() && (
          <div role="alert" className="border-b border-chili/30 bg-chili/10 px-6 py-3 text-[0.95rem] text-chili">
            <b>Chưa kết nối cơ sở dữ liệu lâu dài.</b> Trên Vercel, các thay đổi (thêm, sửa, xóa sản phẩm, bài viết, đơn hàng) chỉ lưu tạm và sẽ
            mất khi tải lại trang. Hãy kết nối Turso trong Vercel: Storage → Create Database → Turso, rồi Redeploy.
          </div>
        )}
        <div className="px-5 py-8 sm:px-8 lg:px-10">{children}</div>
      </div>
    </div>
  );
}
