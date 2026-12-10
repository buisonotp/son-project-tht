import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Search } from "lucide-react";
import { PageIntro } from "@/components/ui/PageIntro";
import { ProductCard } from "@/components/product/ProductCard";
import { categories, categoryLabel, ogBase } from "@/config/site";
import { listProducts } from "@/lib/queries";

export async function generateMetadata({ searchParams }: PageProps<"/san-pham">): Promise<Metadata> {
  const sp = await searchParams;
  const cat = typeof sp["danh-muc"] === "string" && categories.some((c) => c.slug === sp["danh-muc"]) ? sp["danh-muc"] : undefined;
  const hasQuery = typeof sp.q === "string" && sp.q.trim() !== "";
  const title = cat ? `${categoryLabel(cat)} giao trong ngày tại Biên Hòa, Đồng Nai` : "Thực phẩm tươi sống: rau củ, trái cây, thịt, cá";
  const description = cat
    ? `Mua ${categoryLabel(cat).toLowerCase()} rõ nguồn gốc tại Thiên Hưng Thịnh. Giao trong ngày ở Biên Hòa, Đồng Nai, giá sỉ cho bếp ăn và nhà hàng.`
    : "Rau củ quả, trái cây, thịt tươi, cá và hải sản rõ nguồn gốc, giao trong ngày tại Biên Hòa, Đồng Nai. Giá sỉ cho bếp ăn công nghiệp, nhà hàng.";
  const url = cat ? `/san-pham?danh-muc=${cat}` : "/san-pham";
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { ...ogBase, url, title, description },
    // Trang kết quả tìm kiếm: không cho Google lập chỉ mục (tránh nội dung trùng lặp)
    robots: hasQuery ? { index: false, follow: true } : undefined,
  };
}

export default async function ProductsPage({ searchParams }: PageProps<"/san-pham">) {
  await connection();
  const sp = await searchParams;
  const cat = typeof sp["danh-muc"] === "string" ? sp["danh-muc"] : undefined;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 60) : undefined;
  const items = await listProducts({ category: cat, q: q || undefined });

  const chip = (active: boolean) =>
    `inline-flex h-11 items-center rounded-full px-5 text-[0.95rem] font-medium transition-colors ${
      active ? "bg-leaf text-rice" : "bg-white text-ink ring-1 ring-line hover:ring-leaf"
    }`;

  return (
    <>
      <PageIntro
        title={cat ? categoryLabel(cat) : "Sản phẩm tươi hôm nay"}
        lead="Giá cập nhật mỗi sáng theo mùa vụ và chuyến hàng. Đặt trước 9 giờ để nhận trong buổi sáng, sau 9 giờ giao buổi chiều."
        crumbs={cat ? [{ href: "/san-pham", label: "Sản phẩm" }, { label: categoryLabel(cat) }] : [{ label: "Sản phẩm" }]}
      />

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Danh mục" className="-mx-6 overflow-x-auto px-6">
            <ul className="flex gap-2">
              <li>
                <Link href="/san-pham" className={chip(!cat)} aria-current={!cat ? "page" : undefined}>
                  Tất cả
                </Link>
              </li>
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/san-pham?danh-muc=${c.slug}`} className={chip(cat === c.slug)} aria-current={cat === c.slug ? "page" : undefined}>
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <form role="search" className="relative w-full lg:w-80" action="/san-pham">
            {cat && <input type="hidden" name="danh-muc" value={cat} />}
            <label htmlFor="q" className="sr-only">
              Tìm sản phẩm
            </label>
            <Search size={18} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted" aria-hidden />
            <input
              id="q"
              name="q"
              defaultValue={q}
              placeholder="Tìm theo tên hoặc vùng trồng"
              className="h-12 w-full rounded-full border border-line bg-white pr-4 pl-11 outline-none focus:border-leaf"
            />
          </form>
        </div>

        {q && (
          <p className="mt-6 text-muted">
            {items.length} kết quả cho “{q}”.{" "}
            <Link href={cat ? `/san-pham?danh-muc=${cat}` : "/san-pham"} className="font-semibold text-leaf underline">
              Xóa tìm kiếm
            </Link>
          </p>
        )}

        {items.length ? (
          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {items.map((p, i) => (
              <ProductCard key={p.id} p={p} priority={i < 4} />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-lg bg-mist p-10 text-center">
            <p className="text-lg font-semibold">Chưa có sản phẩm phù hợp.</p>
            <p className="mt-2 text-muted">Thử từ khóa khác, hoặc gọi cho chúng tôi để đặt hàng theo yêu cầu.</p>
          </div>
        )}
      </section>
    </>
  );
}
