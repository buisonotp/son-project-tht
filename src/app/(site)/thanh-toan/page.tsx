import type { Metadata } from "next";
import { CheckoutForm } from "@/components/cart/CheckoutForm";
import { paymentMethods } from "@/lib/payments";

export const metadata: Metadata = { title: "Đặt hàng", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
      <h1 className="display text-[clamp(2.4rem,5vw,3.8rem)] font-extrabold text-leaf">Đặt hàng</h1>
      <p className="mt-3 max-w-2xl text-muted">Đơn đặt trước 9 giờ được giao trong buổi sáng. Nhân viên sẽ gọi xác nhận trước khi giao.</p>
      <CheckoutForm methods={paymentMethods.filter((m) => m.enabled)} />
    </section>
  );
}
