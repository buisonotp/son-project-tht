import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = { title: "Giỏ hàng", robots: { index: false } };

export default function CartPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
      <h1 className="display text-[clamp(2.4rem,5vw,3.8rem)] font-extrabold text-leaf">Giỏ hàng</h1>
      <CartView />
    </section>
  );
}
