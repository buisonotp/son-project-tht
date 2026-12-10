import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { eq } from "drizzle-orm";
import { CheckCircle2 } from "lucide-react";
import { getDb, schema } from "@/db";
import type { OrderItem } from "@/db/schema";
import { site, telHref } from "@/config/site";
import { deliveryDateVi, vnd } from "@/lib/format";
import { paymentLabel, vietQrUrl } from "@/lib/payments";

export const metadata: Metadata = { title: "Đặt hàng thành công", robots: { index: false } };

/** Ai có link đơn cũng xem được trang này: che bớt số điện thoại. "0901 234 567" -> "090****567" */
const maskPhone = (p: string) => {
  const d = p.replace(/D/g, "");
  return d.length > 6 ? `${d.slice(0, 3)}${"*".repeat(d.length - 6)}${d.slice(-3)}` : p;
};

export default async function OrderDonePage({ params }: PageProps<"/dat-hang/[code]">) {
  await connection();
  const { code } = await params;
  const db = await getDb();
  const [o] = await db.select().from(schema.orders).where(eq(schema.orders.code, code)).limit(1);
  if (!o) notFound();
  const items = JSON.parse(o.items) as OrderItem[];
  const showQr = o.paymentMethod === "bank" && o.paymentStatus !== "paid";

  return (
    <section className="mx-auto max-w-5xl px-6 py-14 lg:py-20">
      <CheckCircle2 size={44} className="text-leaf" aria-hidden />
      <h1 className="display mt-5 text-[clamp(2.4rem,5vw,3.8rem)] font-extrabold text-leaf">Cảm ơn {o.customerName}, đơn hàng đã được ghi nhận</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Mã đơn <b className="text-ink">{o.code}</b>. Nhân viên sẽ gọi số {maskPhone(o.phone)} để xác nhận trong ít phút. Cần thay đổi đơn, hãy gọi{" "}
        <a href={telHref} className="font-semibold text-leaf underline">
          {site.phone}
        </a>
        .
      </p>

      <div className={`mt-12 grid gap-8 ${showQr ? "lg:grid-cols-2" : ""}`}>
        {showQr && (
          <div className="rounded-lg bg-white p-6 ring-1 ring-line">
            <h2 className="text-xl font-semibold">Chuyển khoản để hoàn tất</h2>
            <p className="mt-2 text-muted">Mở ứng dụng ngân hàng và quét mã. Số tiền và nội dung đã được điền sẵn.</p>
            {/* eslint-disable-next-line @next/next/no-img-element -- ảnh QR động từ VietQR */}
            <img src={vietQrUrl(o.total, o.code)} alt={`Mã QR chuyển khoản ${vnd(o.total)} cho đơn ${o.code}`} className="mx-auto mt-5 w-full max-w-xs" />
            <dl className="mt-5 space-y-1.5 text-[0.95rem]">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Ngân hàng</dt>
                <dd className="text-right">{site.bank.bankName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Số tài khoản</dt>
                <dd className="font-semibold tabular-nums">{site.bank.accountNo}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Chủ tài khoản</dt>
                <dd className="text-right">{site.bank.accountName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Nội dung</dt>
                <dd className="font-semibold">{o.code}</dd>
              </div>
            </dl>
          </div>
        )}

        <div className="rounded-lg bg-mist/70 p-6">
          <h2 className="text-xl font-semibold">Chi tiết đơn hàng</h2>
          <ul className="mt-4 space-y-2 border-b border-line pb-4">
            {items.map((i) => (
              <li key={i.productId} className="flex justify-between gap-4">
                <span>
                  {i.name} <span className="text-muted">({i.unit}) × {i.qty}</span>
                </span>
                <span className="tabular-nums">{vnd(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2">
            <div className="flex justify-between">
              <dt className="text-muted">Phí giao hàng</dt>
              <dd>{o.shippingFee ? vnd(o.shippingFee) : "Miễn phí"}</dd>
            </div>
            <div className="flex justify-between text-lg font-bold">
              <dt>Tổng cộng</dt>
              <dd className="text-leaf">{vnd(o.total)}</dd>
            </div>
            <div className="flex justify-between pt-2">
              <dt className="text-muted">Thanh toán</dt>
              <dd>{paymentLabel(o.paymentMethod)}</dd>
            </div>
            {o.deliveryDate && (
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Ngày giao</dt>
                <dd className="text-right">{deliveryDateVi(o.deliveryDate)}</dd>
              </div>
            )}
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Giờ nhận</dt>
              <dd className="text-right">{o.deliveryTime || "Sớm nhất có thể"}</dd>
            </div>
          </dl>
        </div>
      </div>

      <Link href="/san-pham" className="mt-12 inline-flex h-13 items-center rounded-full bg-leaf px-7 font-semibold text-rice hover:bg-leaf-soft">
        Tiếp tục mua sắm
      </Link>
    </section>
  );
}
