import Image from "@/components/ui/Img";
import Link from "next/link";
import type { Product } from "@/db/schema";
import { categoryLabel } from "@/config/site";
import { effectivePrice, vnd } from "@/lib/format";
import { AddToCartButton } from "./AddToCartButton";

export function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  const price = effectivePrice(p);
  const onSale = price < p.price;
  return (
    <article className="group flex flex-col">
      <Link href={`/san-pham/${p.slug}`} className="relative block aspect-[4/5] overflow-hidden rounded-lg bg-mist">
        {p.image && (
          <Image
            src={p.image}
            alt={p.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            priority={priority}
          />
        )}
        {onSale && (
          <span className="absolute top-3 left-3 rounded-full bg-chili px-2.5 py-1 text-xs font-bold text-white">
            −{Math.round((1 - price / p.price) * 100)}%
          </span>
        )}
        {!p.inStock && (
          <span className="absolute inset-0 grid place-items-center bg-night/55 text-sm font-semibold text-rice">Tạm hết hàng</span>
        )}
      </Link>
      <div className="flex flex-1 flex-col pt-4">
        <p className="text-[0.8rem] text-muted">
          {categoryLabel(p.category)}, {p.origin}
        </p>
        <h3 className="mt-1 text-[1.05rem] leading-snug font-semibold">
          <Link href={`/san-pham/${p.slug}`} className="hover:text-leaf">
            {p.name}
          </Link>
        </h3>
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <p className="leading-tight">
            <span className="text-lg font-bold text-leaf">{vnd(price)}</span>
            <span className="text-sm text-muted"> / {p.unit}</span>
            {onSale && <span className="block text-sm text-muted line-through">{vnd(p.price)}</span>}
          </p>
          <AddToCartButton
            compact
            disabled={!p.inStock}
            line={{ productId: p.id, slug: p.slug, name: p.name, unit: p.unit, price, image: p.image }}
          />
        </div>
      </div>
    </article>
  );
}
