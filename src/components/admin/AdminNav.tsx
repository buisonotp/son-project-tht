"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Inbox, LayoutDashboard, Package, Receipt, TrendingUp, UserCog } from "lucide-react";

const items = [
  { href: "/admin", label: "Tổng quan", icon: LayoutDashboard },
  { href: "/admin/san-pham", label: "Sản phẩm", icon: Package },
  { href: "/admin/dat-hang-nhieu", label: "Đặt hàng nhiều", icon: TrendingUp },
  { href: "/admin/bai-viet", label: "Bài viết", icon: FileText },
  { href: "/admin/don-hang", label: "Đơn hàng", icon: Receipt },
  { href: "/admin/lien-he", label: "Liên hệ", icon: Inbox },
  { href: "/admin/tai-khoan", label: "Tài khoản", icon: UserCog },
];

export function AdminNav() {
  const path = usePathname();
  return (
    <nav aria-label="Quản trị" className="overflow-x-auto px-3 pb-3 lg:pb-0">
      <ul className="flex gap-1 lg:flex-col">
        {items.map(({ href, label, icon: Icon }) => {
          const active = href === "/admin" ? path === "/admin" : path.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-[0.95rem] font-medium whitespace-nowrap ${
                  active ? "bg-leaf text-rice" : "text-ink/80 hover:bg-mist"
                }`}
              >
                <Icon size={18} aria-hidden /> {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
