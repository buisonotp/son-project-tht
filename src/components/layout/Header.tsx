"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, ShoppingBasket, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { useCart } from "@/components/cart/CartProvider";
import { nav, site, telHref } from "@/config/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Đóng menu khi đổi trang (kể cả bấm nút Quay lại trên điện thoại)
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }
  const { count, ready, lastAdded } = useCart();
  const [bump, setBump] = useState(false);

  useEffect(() => {
    if (!lastAdded) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- phản hồi ngắn khi vừa thêm vào giỏ
    setBump(true);
    const t = setTimeout(() => setBump(false), 600);
    return () => clearTimeout(t);
  }, [lastAdded]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Menu điện thoại nằm ngoài <header>: backdrop-blur của header làm phần tử fixed bên trong bị co về chiều cao 0. */}
      <header className="sticky top-0 z-40 border-b border-line/70 bg-rice/92 backdrop-blur-md">
        <div className="hidden bg-leaf text-[0.8rem] text-mist md:block">
          <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6">
            <span>
              {site.slogan}. Giao hàng trong ngày tại {site.area} và lân cận.
            </span>
            <a
              href={telHref}
              className="inline-flex items-center gap-1.5 font-semibold text-rice hover:text-turmeric"
            >
              <Phone size={14} aria-hidden /> Đặt nhanh: {site.phone}
            </a>
          </div>
        </div>

        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
          <Link
            href="/"
            aria-label={`${site.name} – Trang chủ`}
            onClick={() => setOpen(false)}
          >
            <Logo />
          </Link>

          <nav aria-label="Điều hướng chính" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={isActive(n.href) ? "page" : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-[0.94rem] font-medium transition-colors ${
                      isActive(n.href)
                        ? "bg-mist text-leaf"
                        : "text-ink/80 hover:text-leaf"
                    }`}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/gio-hang"
              className={`relative inline-flex h-11 items-center gap-2 rounded-full bg-leaf px-4 text-sm font-semibold text-rice transition-transform hover:bg-leaf-soft ${bump ? "scale-110" : ""}`}
              aria-label={`Giỏ hàng, ${count} sản phẩm`}
            >
              <ShoppingBasket size={19} aria-hidden />
              <span className="hidden sm:inline">Giỏ hàng</span>
              {ready && count > 0 && (
                <span className="grid h-6 min-w-6 place-items-center rounded-full bg-turmeric px-1.5 text-xs font-bold text-night">
                  {count}
                </span>
              )}
            </Link>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-line lg:hidden"
              aria-label={open ? "Đóng menu" : "Mở menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div className="fixed inset-x-0 top-[73px] bottom-0 z-40 overflow-y-auto bg-rice lg:hidden">
          <nav aria-label="Điều hướng di động" className="px-6 py-6">
            <ul className="divide-y divide-line">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className={`display block py-4 text-3xl font-bold ${isActive(n.href) ? "text-leaf" : "text-ink"}`}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={telHref}
              className="mt-8 flex items-center justify-center gap-2 rounded-full bg-turmeric py-4 font-bold text-night"
            >
              <Phone size={18} /> Gọi {site.phone}
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
