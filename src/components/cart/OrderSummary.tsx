"use client";

import { site } from "@/config/site";
import { vnd } from "@/lib/format";
import { useCart } from "./CartProvider";

export function OrderSummary({ children, showItems = false }: { children?: React.ReactNode; showItems?: boolean }) {
  const { lines, subtotal } = useCart();
  const shipping = subtotal >= site.shipping.freeFrom || subtotal === 0 ? 0 : site.shipping.fee;
  const remain = site.shipping.freeFrom - subtotal;

  return (
    <div className="rounded-lg bg-white p-6 ring-1 ring-line lg:sticky lg:top-28">
      <h2 className="text-lg font-semibold">Tóm tắt đơn hàng</h2>
      {showItems && (
        <ul className="mt-4 space-y-2 border-b border-line pb-4 text-[0.95rem]">
          {lines.map((l) => (
            <li key={l.productId} className="flex justify-between gap-4">
              <span>
                {l.name} <span className="text-muted">× {l.qty}</span>
              </span>
              <span className="tabular-nums">{vnd(l.price * l.qty)}</span>
            </li>
          ))}
        </ul>
      )}
      <dl className="mt-4 space-y-2.5">
        <div className="flex justify-between">
          <dt className="text-muted">Tạm tính</dt>
          <dd className="tabular-nums">{vnd(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Phí giao hàng</dt>
          <dd className="tabular-nums">{shipping ? vnd(shipping) : "Miễn phí"}</dd>
        </div>
        <div className="flex justify-between border-t border-line pt-3 text-lg font-bold">
          <dt>Tổng cộng</dt>
          <dd className="text-leaf tabular-nums">{vnd(subtotal + shipping)}</dd>
        </div>
      </dl>
      {remain > 0 && subtotal > 0 && (
        <p className="mt-4 rounded-md bg-mist px-4 py-3 text-sm">
          Mua thêm <b>{vnd(remain)}</b> để được miễn phí giao hàng.
        </p>
      )}
      {children}
    </div>
  );
}
