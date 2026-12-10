import type { Metadata } from "next";
import Image from "@/components/ui/Img";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { renderMarkdown } from "@/lib/markdown";
import { MapPin, Snowflake, Truck, RefreshCcw } from "lucide-react";
import { PageIntro } from "@/components/ui/PageIntro";
import { AddToCartButton } from "@/components/product/AddToCartButton";
import { ProductCard } from "@/components/product/ProductCard";
import { categoryLabel, site } from "@/config/site";
import { effectivePrice, vnd } from "@/lib/format";
import { getProduct, relatedProducts } from "@/lib/queries";

export async function generateMetadata({ params }: PageProps<"/san-pham/[slug]">): Promise<Metadata> {
  const p = await getProduct((await params).slug);
  if (!p) return { title: "Không tìm thấy sản phẩm" };
  return { title: p.name, description: p.shortDesc, openGraph: { images: p.image ? [p.image] : [] } };
}

export default async function ProductPage({ params }: PageProps<"/san-pham/[slug]">) {
  await connection();
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) notFound();
  const related = await relatedProducts(p.category, p.id);
  const price = effectivePrice(p);
  const html = await renderMarkdown(p.description || "");

  return (
    <>
      <PageIntro
        title={p.name}
        crumbs={[
          { href: "/san-pham", label: "Sản phẩm" },
          { href: `/san-pham?danh-muc=${p.category}`, label: categoryLabel(p.category) },
          { label: p.name },
        ]}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-12 lg:grid-cols-2 lg:py-16">
        <div className="relative aspect-square overflow-hidden rounded-lg bg-mist">
          {p.image && <Image src={p.image} alt={p.name} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />}
        </div>
        <div>
          <p className="inline-flex items-center gap-1.5 text-muted">
            <MapPin size={16} aria-hidden /> {p.origin}
          </p>
          <p className="mt-5 flex flex-wrap items-baseline gap-x-3">
            <span className="display text-5xl font-extrabold text-leaf">{vnd(price)}</span>
            <span className="text-lg text-muted">/ {p.unit}</span>
            {price < p.price && <span className="text-lg text-muted line-through">{vnd(p.price)}</span>}
          </p>
          <p className="mt-5 max-w-lg text-lg leading-relaxed">{p.shortDesc}</p>
          <div className="mt-8">
            <AddToCartButton disabled={!p.inStock} line={{ productId: p.id, slug: p.slug, name: p.name, unit: p.unit, price, image: p.image }} />
          </div>
          <ul className="mt-10 grid gap-4 border-y border-line py-6 text-[0.95rem] sm:grid-cols-3">
            <li className="flex gap-3">
              <Truck size={20} className="shrink-0 text-leaf" aria-hidden />
              <span>Giao trong ngày tại {site.area}. Miễn phí từ {vnd(site.shipping.freeFrom)}.</span>
            </li>
            <li className="flex gap-3">
              <Snowflake size={20} className="shrink-0 text-leaf" aria-hidden />
              <span>Nguồn gốc rõ ràng, sơ chế theo quy trình HACCP.</span>
            </li>
            <li className="flex gap-3">
              <RefreshCcw size={20} className="shrink-0 text-leaf" aria-hidden />
              <span>Không ưng ý, đổi hoặc hoàn tiền trong ngày.</span>
            </li>
          </ul>
          {html && <div className="prose-thth mt-8" dangerouslySetInnerHTML={{ __html: html }} />}
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-line">
          <div className="mx-auto max-w-7xl px-6 py-16">
            <h2 className="display text-4xl font-extrabold text-leaf">Thường mua cùng</h2>
            <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
              {related.map((r) => (
                <ProductCard key={r.id} p={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
