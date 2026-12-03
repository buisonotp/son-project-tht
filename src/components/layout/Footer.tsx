import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { categories, nav, site, telHref, zaloHref } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-night text-mist">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 pt-16 pb-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-mist/80">{site.description}</p>
          <p className="mt-5 text-sm text-mist/60">
            {site.legalName}
            <br />
            MST: {site.taxCode}
            <br />
            {site.slogan}
          </p>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-sm font-semibold text-rice">Trang</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-mist/80 hover:text-turmeric">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-sm font-semibold text-rice">Sản phẩm</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/san-pham?danh-muc=${c.slug}`} className="text-mist/80 hover:text-turmeric">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h2 className="text-sm font-semibold text-rice">Liên hệ</h2>
          <ul className="mt-4 space-y-3 text-[0.95rem]">
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-turmeric" aria-hidden />
              <span className="text-mist/85">{site.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-turmeric" aria-hidden />
              <a href={telHref} className="text-mist/85 hover:text-turmeric">
                {site.phone}
              </a>
              <span className="text-mist/40">|</span>
              <a href={`tel:${site.phone2.replace(/\s/g, "")}`} className="text-mist/85 hover:text-turmeric">
                {site.phone2}
              </a>
              <span className="text-mist/40">|</span>
              <a href={zaloHref} target="_blank" rel="noopener noreferrer" className="text-mist/85 hover:text-turmeric">
                Zalo
              </a>
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-turmeric" aria-hidden />
              <a href={`mailto:${site.email}`} className="break-all text-mist/85 hover:text-turmeric">
                {site.email}
              </a>
            </li>
          </ul>
          <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm text-mist/80 underline-offset-4 hover:text-turmeric hover:underline">
            Facebook Thực Phẩm Thiên Hưng Thịnh
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-sm text-mist/55 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} {site.name}. Bảo lưu mọi quyền.</span>
          <span>Mã số doanh nghiệp {site.taxCode}, đăng ký lần đầu ngày {site.founded} tại Sở KH&ĐT tỉnh Đồng Nai.</span>
        </div>
      </div>
    </footer>
  );
}
