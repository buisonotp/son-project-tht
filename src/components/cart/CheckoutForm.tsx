"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { placeOrder } from "@/app/actions/order";
import { fieldClass } from "@/components/contact/ContactForm";
import type { PaymentMethod } from "@/lib/payments";
import { deliveryDateVi, MAX_DELIVERY_DAYS, ymdVN } from "@/lib/format";
import { useCart } from "./CartProvider";
import { OrderSummary } from "./OrderSummary";

type Method = { id: PaymentMethod; label: string; hint: string };

const slots = ["Sớm nhất có thể", "Sáng (7:00 – 11:00)", "Trưa (11:00 – 14:00)", "Chiều (14:00 – 18:00)", "Tối (18:00 – 20:30)"];

export function CheckoutForm({ methods }: { methods: Method[] }) {
  const { lines, ready, clear } = useCart();
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [method, setMethod] = useState<PaymentMethod>(methods[0]?.id ?? "cod");
  const [[today, maxDate]] = useState(() => [ymdVN(), ymdVN(MAX_DELIVERY_DAYS)]);
  const [date, setDate] = useState(today);

  if (!ready) return <div className="mt-10 h-40 animate-pulse rounded-lg bg-mist" aria-busy />;
  if (!lines.length) {
    return (
      <div className="mt-10 rounded-lg bg-mist p-10">
        <p className="text-xl font-semibold">Giỏ hàng đang trống.</p>
        <Link href="/san-pham" className="mt-6 inline-flex h-13 items-center rounded-full bg-leaf px-7 font-semibold text-rice">
          Xem sản phẩm
        </Link>
      </div>
    );
  }

  const onSubmit = (fd: FormData) => {
    setError(null);
    start(async () => {
      const res = await placeOrder({
        customerName: String(fd.get("customerName") ?? ""),
        phone: String(fd.get("phone") ?? ""),
        email: String(fd.get("email") ?? ""),
        address: String(fd.get("address") ?? ""),
        deliveryDate: String(fd.get("deliveryDate") ?? ""),
        deliveryTime: String(fd.get("deliveryTime") ?? ""),
        note: String(fd.get("note") ?? ""),
        paymentMethod: method,
        items: lines.map((l) => ({ productId: l.productId, qty: l.qty })),
      });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      clear();
      if (res.redirectUrl) window.location.href = res.redirectUrl;
      else router.push(`/dat-hang/${res.code}`);
    });
  };

  return (
    <form action={onSubmit} className="mt-10 grid gap-10 lg:grid-cols-12">
      <div className="space-y-10 lg:col-span-7">
        <fieldset>
          <legend className="text-xl font-semibold">Thông tin nhận hàng</legend>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="o-name" className="font-medium">
                Họ tên người nhận
              </label>
              <input id="o-name" name="customerName" required autoComplete="name" className={fieldClass} />
            </div>
            <div>
              <label htmlFor="o-phone" className="font-medium">
                Số điện thoại
              </label>
              <input id="o-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="0901 234 567" className={fieldClass} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="o-address" className="font-medium">
                Địa chỉ giao hàng
              </label>
              <input id="o-address" name="address" required autoComplete="street-address" placeholder="Số nhà, đường, phường, quận" className={fieldClass} />
            </div>
            <div>
              <label htmlFor="o-date" className="font-medium">
                Ngày giao hàng
              </label>
              <input
                id="o-date"
                name="deliveryDate"
                type="date"
                required
                min={today}
                max={maxDate}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={fieldClass}
              />
              {date && <p className="mt-1.5 text-sm text-muted">{date === today ? "Hôm nay, " : ""}{deliveryDateVi(date)}</p>}
            </div>
            <div>
              <label htmlFor="o-time" className="font-medium">
                Giờ nhận hàng
              </label>
              <select id="o-time" name="deliveryTime" className={fieldClass}>
                {slots.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="o-email" className="font-medium">
                Email <span className="font-normal text-muted">(không bắt buộc)</span>
              </label>
              <input id="o-email" name="email" type="email" autoComplete="email" className={fieldClass} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="o-note" className="font-medium">
                Ghi chú <span className="font-normal text-muted">(không bắt buộc)</span>
              </label>
              <textarea id="o-note" name="note" rows={3} placeholder="Ví dụ: thái lát thịt bò, gọi trước khi giao 15 phút" className={fieldClass} />
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-xl font-semibold">Phương thức thanh toán</legend>
          <div className="mt-5 grid gap-3">
            {methods.map((m) => (
              <label
                key={m.id}
                className={`flex cursor-pointer gap-4 rounded-lg border-2 bg-white p-5 transition-colors ${method === m.id ? "border-leaf" : "border-line hover:border-leaf/40"}`}
              >
                <input type="radio" name="paymentMethod" value={m.id} checked={method === m.id} onChange={() => setMethod(m.id)} className="mt-1 h-5 w-5 accent-[var(--brand-leaf)]" />
                <span>
                  <span className="block font-semibold">{m.label}</span>
                  <span className="mt-0.5 block text-[0.95rem] text-muted">{m.hint}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="lg:col-span-5">
        <OrderSummary showItems>
          {error && (
            <p role="alert" className="mt-5 rounded-md bg-chili/10 px-4 py-3 text-chili">
              {error}
            </p>
          )}
          <button disabled={pending} className="mt-6 flex h-14 w-full items-center justify-center rounded-full bg-leaf font-semibold text-rice hover:bg-leaf-soft disabled:opacity-60">
            {pending ? "Đang đặt hàng..." : "Đặt hàng"}
          </button>
          <p className="mt-4 text-center text-sm text-muted">Bấm Đặt hàng nghĩa là bạn đồng ý với chính sách đổi trả trong ngày của chúng tôi.</p>
        </OrderSummary>
      </div>
    </form>
  );
}
