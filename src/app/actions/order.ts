"use server";

import { inArray } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "@/db";
import type { OrderItem } from "@/db/schema";
import { site } from "@/config/site";
import { deliveryDateVi, effectivePrice, MAX_DELIVERY_DAYS, vnd, ymdVN } from "@/lib/format";
import { esc, sendMail } from "@/lib/mail";
import { rateLimit, TOO_MANY } from "@/lib/rate-limit";
import { paymentLabel, paymentMethods } from "@/lib/payments";
import { createPaymentUrl } from "@/lib/gateways";

const Checkout = z.object({
  customerName: z.string().trim().min(2, "Vui lòng nhập họ tên người nhận.").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?84|0)[0-9\s.]{8,12}$/, "Số điện thoại chưa đúng, ví dụ 0901 234 567."),
  email: z.union([z.literal(""), z.string().trim().email("Email chưa đúng định dạng.")]),
  address: z.string().trim().min(8, "Vui lòng nhập địa chỉ giao hàng đầy đủ.").max(300),
  deliveryDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Vui lòng chọn ngày giao hàng.")
    .refine((v) => v >= ymdVN(), "Ngày giao hàng không được trước hôm nay.")
    .refine((v) => v <= ymdVN(MAX_DELIVERY_DAYS), `Chỉ nhận đặt giao trong vòng ${MAX_DELIVERY_DAYS} ngày tới.`),
  deliveryTime: z.string().trim().max(60),
  note: z.string().trim().max(1000),
  paymentMethod: z.enum(["cod", "bank", "vnpay", "momo"]),
  items: z
    .array(z.object({ productId: z.number().int().positive(), qty: z.number().int().min(1).max(99) }))
    .min(1, "Giỏ hàng đang trống.")
    .max(50),
});

export type CheckoutInput = z.input<typeof Checkout>;
export type CheckoutResult = { ok: true; code: string; redirectUrl?: string } | { ok: false; error: string };

function newCode() {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const rand = Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => alphabet[b % alphabet.length]).join("");
  return `THT${ymd}${rand}`;
}

export async function placeOrder(input: CheckoutInput): Promise<CheckoutResult> {
  const parsed = Checkout.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Thông tin chưa hợp lệ." };
  const d = parsed.data;
  if (!(await rateLimit("order", 10, 10 * 60_000))) return { ok: false, error: TOO_MANY };

  const method = paymentMethods.find((m) => m.id === d.paymentMethod);
  if (!method?.enabled) return { ok: false, error: "Phương thức thanh toán này chưa được hỗ trợ." };

  // Luôn tính lại giá từ CSDL, không tin giá gửi lên từ trình duyệt.
  const db = await getDb();
  const ids = [...new Set(d.items.map((i) => i.productId))];
  const rows = await db.select().from(schema.products).where(inArray(schema.products.id, ids));
  const items: OrderItem[] = [];
  for (const it of d.items) {
    const p = rows.find((r) => r.id === it.productId);
    if (!p) return { ok: false, error: "Một sản phẩm trong giỏ không còn bán. Vui lòng tải lại giỏ hàng." };
    if (!p.inStock) return { ok: false, error: `${p.name} vừa hết hàng. Vui lòng bỏ khỏi giỏ để tiếp tục.` };
    items.push({ productId: p.id, name: p.name, unit: p.unit, price: effectivePrice(p), qty: it.qty, image: p.image });
  }
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shippingFee = subtotal >= site.shipping.freeFrom ? 0 : site.shipping.fee;
  const total = subtotal + shippingFee;
  const code = newCode();

  const [order] = await db
    .insert(schema.orders)
    .values({
      code,
      customerName: d.customerName,
      phone: d.phone,
      email: d.email,
      address: d.address,
      deliveryDate: d.deliveryDate,
      deliveryTime: d.deliveryTime,
      note: d.note,
      paymentMethod: d.paymentMethod,
      items: JSON.stringify(items),
      subtotal,
      shippingFee,
      total,
      createdAt: Date.now(),
    })
    .returning();

  const rowsHtml = items
    .map((i) => `<tr><td>${esc(i.name)} (${esc(i.unit)})</td><td align="center">${i.qty}</td><td align="right">${vnd(i.price * i.qty)}</td></tr>`)
    .join("");
  await sendMail({
    subject: `[Đơn hàng] ${code} – ${d.customerName} – ${vnd(total)}`,
    replyTo: d.email || undefined,
    html: `
      <h2>Đơn hàng mới ${code}</h2>
      <p><b>Khách:</b> ${esc(d.customerName)} – ${esc(d.phone)}<br/>
      <b>Địa chỉ:</b> ${esc(d.address)}<br/>
      <b>Ngày giao:</b> ${esc(deliveryDateVi(d.deliveryDate))}<br/>
      <b>Giờ nhận:</b> ${esc(d.deliveryTime || "Sớm nhất")}<br/>
      <b>Thanh toán:</b> ${esc(paymentLabel(d.paymentMethod))}<br/>
      <b>Ghi chú:</b> ${esc(d.note || "(không)")}</p>
      <table cellpadding="6" border="1" style="border-collapse:collapse">${rowsHtml}
      <tr><td colspan="2">Phí giao hàng</td><td align="right">${vnd(shippingFee)}</td></tr>
      <tr><td colspan="2"><b>Tổng cộng</b></td><td align="right"><b>${vnd(total)}</b></td></tr></table>`,
  });

  const redirectUrl = (await createPaymentUrl(order)) ?? undefined;
  return { ok: true, code, redirectUrl };
}
