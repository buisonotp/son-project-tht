import Link from "next/link";
import type { Product } from "@/db/schema";
import { effectivePrice, qtyUnit, vnd } from "@/lib/format";

/** "Đặt hàng nhiều tuần này": điểm nhấn của trang chủ, xếp hạng theo đơn hàng 7 ngày qua. */
export function MarketBoard({ items }: { items: { product: Product; ordered: number }[] }) {
  return (
    <div className="relative rounded-lg bg-night p-5 text-rice shadow-[0_30px_60px_-30px_rgba(16,41,28,.8)] sm:p-7">
      <div className="flex items-baseline justify-between gap-4 border-b border-dashed border-white/20 pb-4">
        <h2 className="display text-2xl font-bold text-turmeric">Đặt hàng nhiều tuần này</h2>
        <span className="text-sm whitespace-nowrap text-mist/70">7 ngày qua</span>
      </div>
      <ol>
        {items.map(({ product: p, ordered }, i) => {
          const price = effectivePrice(p);
          return (
            <li key={p.id} className="board-row border-b border-white/10 last:border-0" style={{ animationDelay: `${200 + i * 110}ms` }}>
              <Link href={`/san-pham/${p.slug}`} className="grid grid-cols-[2rem_1fr_auto] items-baseline gap-2.5 py-3 hover:text-turmeric sm:gap-3">
                <span className="display text-xl font-bold text-turmeric tabular-nums">{i + 1}</span>
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{p.name}</span>
                  <span className="block truncate text-[0.8rem] text-mist/60">{ordered > 0 ? `Đã đặt ${qtyUnit(ordered, p.unit)}` : p.origin}</span>
                </span>
                <span className="text-right font-semibold tabular-nums">
                  {vnd(price)}
                  <span className="block text-[0.75rem] font-normal text-mist/60">/{p.unit}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
      <p className="mt-4 text-[0.8rem] text-mist/60">Xếp hạng theo số lượng khách đặt trên website trong 7 ngày gần nhất.</p>
    </div>
  );
}
