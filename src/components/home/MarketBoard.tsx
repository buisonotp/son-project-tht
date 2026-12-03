import Link from "next/link";
import type { Product } from "@/db/schema";
import { effectivePrice, vnd } from "@/lib/format";

// Giờ hàng về kho (tạm): sau này có thể lấy từ CSDL theo lô hàng thực tế.
const arrival = ["04:10", "04:35", "05:05", "05:20", "05:40", "06:00"];

/** "Bảng chợ sáng nay": điểm nhấn của trang chủ. */
export function MarketBoard({ items }: { items: Product[] }) {
  const today = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long",
    day: "numeric",
    month: "numeric",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(new Date());

  return (
    <div className="relative rounded-lg bg-night p-5 text-rice shadow-[0_30px_60px_-30px_rgba(16,41,28,.8)] sm:p-7">
      <div className="flex items-baseline justify-between gap-4 border-b border-dashed border-white/20 pb-4">
        <h2 className="display text-2xl font-bold text-turmeric">Hàng về sáng nay</h2>
        <span className="text-sm text-mist/70 first-letter:uppercase">{today}</span>
      </div>
      <ul>
        {items.map((p, i) => {
          const price = effectivePrice(p);
          return (
            <li key={p.id} className="board-row border-b border-white/10 last:border-0" style={{ animationDelay: `${200 + i * 110}ms` }}>
              <Link href={`/san-pham/${p.slug}`} className="grid grid-cols-[2.9rem_1fr_auto] items-baseline gap-2.5 sm:gap-3 py-3 hover:text-turmeric">
                <span className="text-sm tabular-nums text-mist/60">{arrival[i % arrival.length]}</span>
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{p.name}</span>
                  <span className="block truncate text-[0.8rem] text-mist/60">{p.origin}</span>
                </span>
                <span className="text-right font-semibold tabular-nums">
                  {vnd(price)}
                  <span className="block text-[0.75rem] font-normal text-mist/60">/{p.unit}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-[0.8rem] text-mist/60">Giờ bên trái là lúc lô hàng về kho lạnh. Giá cập nhật mỗi sáng.</p>
    </div>
  );
}
