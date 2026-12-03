import type { Metadata } from "next";
import { Logo } from "@/components/brand/Logo";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Đăng nhập quản trị", robots: { index: false } };

export default async function LoginPage({ searchParams }: PageProps<"/admin/dang-nhap">) {
  const sp = await searchParams;
  const next = typeof sp.next === "string" ? sp.next : "/admin";
  return (
    <main className="grid min-h-screen place-items-center bg-mist px-6 py-16">
      <div className="w-full max-w-md">
        <Logo />
        <div className="mt-8 rounded-lg bg-white p-8 ring-1 ring-line">
          <h1 className="display text-3xl font-extrabold text-leaf">Đăng nhập quản trị</h1>
          <p className="mt-2 text-muted">Quản lý sản phẩm, bài viết, đơn hàng và liên hệ.</p>
          <LoginForm next={next} />
        </div>
      </div>
    </main>
  );
}
