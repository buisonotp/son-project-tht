import Link from "next/link";
import { connection } from "next/server";
import { count, desc, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { AdminTitle, Badge, Panel } from "@/components/admin/ui";
import { dateTimeVi, vnd } from "@/lib/format";
import { orderStatusLabel } from "@/lib/payments";

export default async function Dashboard() {
  await connection();
  const db = await getDb();
  const [[p], [b], [o], [c], recent] = await Promise.all([
    db.select({ n: count() }).from(schema.products),
    db.select({ n: count() }).from(schema.posts),
    db.select({ n: count() }).from(schema.orders).where(eq(schema.orders.status, "new")),
    db.select({ n: count() }).from(schema.contacts).where(eq(schema.contacts.handled, false)),
    db.select().from(schema.orders).orderBy(desc(schema.orders.createdAt)).limit(8),
  ]);

  const tiles = [
    { href: "/admin/don-hang", label: "Đơn hàng mới", n: o.n },
    { href: "/admin/lien-he", label: "Liên hệ chưa xử lý", n: c.n },
    { href: "/admin/san-pham", label: "Sản phẩm", n: p.n },
    { href: "/admin/bai-viet", label: "Bài viết", n: b.n },
  ];

  return (
    <>
      <AdminTitle title="Tổng quan" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {tiles.map((t) => (
          <Link key={t.href} href={t.href} className="rounded-lg bg-white p-5 ring-1 ring-line hover:ring-leaf">
            <p className="text-sm text-muted">{t.label}</p>
            <p className="display mt-2 text-4xl font-extrabold text-leaf">{t.n}</p>
          </Link>
        ))}
      </div>

      <h2 className="mt-12 mb-4 text-xl font-semibold">Đơn hàng gần đây</h2>
      <Panel className="overflow-x-auto">
        {recent.length === 0 ? (
          <p className="p-6 text-muted">Chưa có đơn hàng nào. Đơn đặt trên website sẽ hiện ở đây.</p>
        ) : (
          <table className="rtable w-full md:min-w-[640px] text-left text-[0.95rem]">
            <thead className="border-b border-line text-sm text-muted">
              <tr>
                <th className="px-5 py-3 font-medium">Mã đơn</th>
                <th className="px-5 py-3 font-medium">Khách hàng</th>
                <th className="px-5 py-3 font-medium">Thời gian</th>
                <th className="px-5 py-3 font-medium">Tổng tiền</th>
                <th className="px-5 py-3 font-medium">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {recent.map((r) => (
                <tr key={r.id}>
                  <td className="px-5 py-3 font-semibold">
                    <Link href={`/admin/don-hang#${r.code}`} className="hover:text-leaf">
                      {r.code}
                    </Link>
                  </td>
                  <td className="px-5 py-3">
                    {r.customerName}
                    <span className="block text-sm text-muted">{r.phone}</span>
                  </td>
                  <td className="px-5 py-3 text-muted">{dateTimeVi(r.createdAt)}</td>
                  <td className="px-5 py-3 font-semibold tabular-nums">{vnd(r.total)}</td>
                  <td className="px-5 py-3">
                    <Badge tone={r.status === "new" ? "yellow" : r.status === "done" ? "green" : r.status === "cancelled" ? "red" : "blue"}>
                      {orderStatusLabel[r.status] ?? r.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Panel>
    </>
  );
}
