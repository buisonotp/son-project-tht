import Link from "next/link";
import { connection } from "next/server";
import { desc, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import type { OrderItem } from "@/db/schema";
import { AdminTitle, Badge, Panel } from "@/components/admin/ui";
import { updateOrder } from "@/app/actions/admin";
import { dateTimeVi, deliveryDateVi, vnd } from "@/lib/format";
import { orderStatusLabel, paymentLabel, paymentStatusLabel } from "@/lib/payments";

export const metadata = { title: "Đơn hàng" };

const tone = (s: string) => (s === "new" ? "yellow" : s === "done" ? "green" : s === "cancelled" ? "red" : "blue") as "yellow";

export default async function AdminOrders({ searchParams }: PageProps<"/admin/don-hang">) {
  await connection();
  const sp = await searchParams;
  const filter = typeof sp.tt === "string" && sp.tt in orderStatusLabel ? sp.tt : undefined;
  const db = await getDb();
  const rows = await db
    .select()
    .from(schema.orders)
    .where(filter ? eq(schema.orders.status, filter) : undefined)
    .orderBy(desc(schema.orders.createdAt))
    .limit(200);

  return (
    <>
      <AdminTitle title="Đơn hàng" />
      <nav aria-label="Lọc trạng thái" className="mb-6 flex flex-wrap gap-2">
        <Link href="/admin/don-hang" className={`rounded-full px-4 py-2 text-sm font-medium ${!filter ? "bg-leaf text-rice" : "bg-white ring-1 ring-line"}`}>
          Tất cả
        </Link>
        {Object.entries(orderStatusLabel).map(([k, v]) => (
          <Link key={k} href={`/admin/don-hang?tt=${k}`} className={`rounded-full px-4 py-2 text-sm font-medium ${filter === k ? "bg-leaf text-rice" : "bg-white ring-1 ring-line"}`}>
            {v}
          </Link>
        ))}
      </nav>

      {rows.length === 0 && (
        <Panel>
          <p className="p-6 text-muted">Chưa có đơn hàng nào{filter ? " ở trạng thái này" : ""}.</p>
        </Panel>
      )}

      <div className="space-y-4">
        {rows.map((o) => {
          const items = JSON.parse(o.items) as OrderItem[];
          return (
            <Panel key={o.id} className="p-5">
              <details id={o.code}>
                <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-6 gap-y-2">
                  <span className="font-bold">{o.code}</span>
                  <span>
                    {o.customerName} <span className="text-muted">{o.phone}</span>
                  </span>
                  <span className="text-sm text-muted">{dateTimeVi(o.createdAt)}</span>
                  {o.deliveryDate && <span className="text-sm font-semibold text-leaf">Giao {deliveryDateVi(o.deliveryDate)}</span>}
                  <span className="ml-auto flex items-center gap-2">
                    <Badge tone={tone(o.status)}>{orderStatusLabel[o.status]}</Badge>
                    <Badge tone={o.paymentStatus === "paid" ? "green" : "gray"}>{paymentStatusLabel[o.paymentStatus]}</Badge>
                    <b className="tabular-nums">{vnd(o.total)}</b>
                  </span>
                </summary>
                <div className="mt-5 grid gap-6 border-t border-line pt-5 lg:grid-cols-3">
                  <div className="text-[0.95rem] lg:col-span-1">
                    <p>
                      <span className="text-muted">Địa chỉ:</span> {o.address}
                    </p>
                    <p>
                      <span className="text-muted">Nhận hàng:</span> {o.deliveryDate ? `${deliveryDateVi(o.deliveryDate)}, ` : ""}
                      {o.deliveryTime || "Sớm nhất"}
                    </p>
                    {o.email && (
                      <p>
                        <span className="text-muted">Email:</span> {o.email}
                      </p>
                    )}
                    <p>
                      <span className="text-muted">Thanh toán:</span> {paymentLabel(o.paymentMethod)}
                    </p>
                    {o.note && (
                      <p className="mt-2 rounded-md bg-turmeric/15 p-3">
                        <span className="text-muted">Ghi chú:</span> {o.note}
                      </p>
                    )}
                  </div>
                  <ul className="space-y-1 text-[0.95rem] lg:col-span-1">
                    {items.map((i) => (
                      <li key={i.productId} className="flex justify-between gap-3">
                        <span>
                          {i.name} ({i.unit}) × {i.qty}
                        </span>
                        <span className="tabular-nums">{vnd(i.price * i.qty)}</span>
                      </li>
                    ))}
                    <li className="flex justify-between gap-3 text-muted">
                      <span>Phí giao</span>
                      <span>{vnd(o.shippingFee)}</span>
                    </li>
                  </ul>
                  <form action={updateOrder} className="flex flex-wrap items-end gap-3 lg:col-span-1 lg:justify-end">
                    <input type="hidden" name="id" value={o.id} />
                    <label className="text-sm">
                      Trạng thái đơn
                      <select name="status" defaultValue={o.status} className="mt-1 block rounded-md border border-line bg-white px-3 py-2">
                        {Object.entries(orderStatusLabel).map(([k, v]) => (
                          <option key={k} value={k}>
                            {v}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="text-sm">
                      Thanh toán
                      <select name="paymentStatus" defaultValue={o.paymentStatus} className="mt-1 block rounded-md border border-line bg-white px-3 py-2">
                        {Object.entries(paymentStatusLabel).map(([k, v]) => (
                          <option key={k} value={k}>
                            {v}
                          </option>
                        ))}
                      </select>
                    </label>
                    <button className="h-10 rounded-full bg-leaf px-5 text-sm font-semibold text-rice hover:bg-leaf-soft">Cập nhật</button>
                  </form>
                </div>
              </details>
            </Panel>
          );
        })}
      </div>
    </>
  );
}
