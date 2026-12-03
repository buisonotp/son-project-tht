"use client";

import Image from "@/components/ui/Img";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "./CartProvider";
import { OrderSummary } from "./OrderSummary";

export function CartView() {
  const { lines, ready, setQty, remove } = useCart();

  if (!ready) return <div className="mt-10 h-40 animate-pulse rounded-lg bg-mist" aria-busy />;

  if (!lines.length) {
    return (
      <div className="mt-10 rounded-lg bg-mist p-10">
        <p className="text-xl font-semibold">Giỏ hàng đang trống.</p>
        <p className="mt-2 text-muted">Chọn rau, thịt, cá tươi cho bữa hôm nay. Đặt trước 9 giờ để nhận trong buổi sáng.</p>
        <Link href="/san-pham" className="mt-6 inline-flex h-13 items-center rounded-full bg-leaf px-7 font-semibold text-rice hover:bg-leaf-soft">
          Xem sản phẩm
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-12">
      <ul className="divide-y divide-line border-y border-line lg:col-span-8">
        {lines.map((l) => (
          <li key={l.productId} className="grid grid-cols-[5.5rem_1fr] gap-4 py-5 sm:grid-cols-[7rem_1fr_auto] sm:items-center sm:gap-6">
            <Link href={`/san-pham/${l.slug}`} className="relative aspect-square overflow-hidden rounded-md bg-mist">
              {l.image && <Image src={l.image} alt="" fill sizes="112px" className="object-cover" />}
            </Link>
            <div>
              <Link href={`/san-pham/${l.slug}`} className="text-lg font-semibold hover:text-leaf">
                {l.name}
              </Link>
              <p className="text-muted">
                {l.price.toLocaleString("vi-VN")}₫ / {l.unit}
              </p>
              <button type="button" onClick={() => remove(l.productId)} className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted hover:text-chili">
                <Trash2 size={15} aria-hidden /> Bỏ khỏi giỏ
              </button>
            </div>
            <div className="col-start-2 flex items-center justify-between gap-6 sm:col-start-3 sm:flex-col sm:items-end">
              <div className="flex h-11 items-center rounded-full border border-line bg-white">
                <button type="button" className="grid h-11 w-10 place-items-center" onClick={() => setQty(l.productId, l.qty - 1)} aria-label={`Giảm số lượng ${l.name}`}>
                  <Minus size={16} />
                </button>
                <span className="w-8 text-center font-semibold tabular-nums" aria-live="polite">
                  {l.qty}
                </span>
                <button type="button" className="grid h-11 w-10 place-items-center" onClick={() => setQty(l.productId, l.qty + 1)} aria-label={`Tăng số lượng ${l.name}`}>
                  <Plus size={16} />
                </button>
              </div>
              <span className="text-lg font-bold tabular-nums">{(l.price * l.qty).toLocaleString("vi-VN")}₫</span>
            </div>
          </li>
        ))}
      </ul>
      <div className="lg:col-span-4">
        <OrderSummary>
          <Link href="/thanh-toan" className="mt-6 flex h-14 items-center justify-center rounded-full bg-leaf font-semibold text-rice hover:bg-leaf-soft">
            Tiến hành đặt hàng
          </Link>
          <Link href="/san-pham" className="mt-3 flex h-12 items-center justify-center rounded-full font-semibold text-leaf hover:bg-mist">
            Chọn thêm sản phẩm
          </Link>
        </OrderSummary>
      </div>
    </div>
  );
}
