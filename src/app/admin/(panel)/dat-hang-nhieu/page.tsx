import Image from "@/components/ui/Img";
import Link from "next/link";
import { connection } from "next/server";
import { asc, eq } from "drizzle-orm";
import { Pencil } from "lucide-react";
import { getDb, schema } from "@/db";
import { AdminTitle, Badge, Notice, Panel } from "@/components/admin/ui";
import { BoardItemForm } from "@/components/admin/BoardItemForm";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteBoardItem } from "@/app/actions/admin";
import { qtyUnit } from "@/lib/format";

export const metadata = { title: "Đặt hàng nhiều tuần này" };

const SHOWN = 6; // số dòng hiện trên trang chủ

export default async function AdminBoard({ searchParams }: PageProps<"/admin/dat-hang-nhieu">) {
  await connection();
  const sp = await searchParams;
  const db = await getDb();
  const [rows, products] = await Promise.all([
    db
      .select({ item: schema.boardItems, product: schema.products })
      .from(schema.boardItems)
      .innerJoin(schema.products, eq(schema.products.id, schema.boardItems.productId))
      .orderBy(asc(schema.boardItems.sortOrder), asc(schema.boardItems.id)),
    db
      .select({ id: schema.products.id, name: schema.products.name, unit: schema.products.unit, inStock: schema.products.inStock })
      .from(schema.products),
  ]);
  products.sort((a, b) => a.name.localeCompare(b.name, "vi"));
  const editing = sp.sua ? rows.find((r) => r.item.id === Number(sp.sua))?.item : undefined;
  let shown = 0;

  return (
    <>
      <AdminTitle title="Đặt hàng nhiều tuần này">
        <p className="mt-1 max-w-2xl text-muted">
          Chọn sản phẩm hiện trong bảng “Đặt hàng nhiều tuần này” trên trang chủ. Trang chủ hiện {SHOWN} dòng đầu còn hàng. Khi danh sách trống, bảng tự xếp
          hạng theo số lượng khách đặt trên website trong 7 ngày qua.
        </p>
      </AdminTitle>
      {sp.saved && <Notice>Đã lưu.</Notice>}
      {sp.deleted && <Notice>Đã xóa khỏi bảng.</Notice>}

      <div className="grid items-start gap-8 xl:grid-cols-3">
        <Panel className="overflow-x-auto xl:col-span-2">
          {rows.length === 0 ? (
            <p className="p-6 text-muted">Chưa chọn sản phẩm nào, trang chủ đang tự xếp hạng theo đơn hàng. Thêm sản phẩm ở khung bên cạnh để tự chọn.</p>
          ) : (
            <table className="w-full min-w-[640px] text-left text-[0.95rem]">
              <thead className="border-b border-line text-sm text-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">Thứ tự</th>
                  <th className="px-5 py-3 font-medium">Sản phẩm</th>
                  <th className="px-5 py-3 font-medium">Đã đặt</th>
                  <th className="px-5 py-3 font-medium">Trang chủ</th>
                  <th className="px-5 py-3 text-right font-medium">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rows.map(({ item, product: p }) => {
                  const visible = p.inStock && shown < SHOWN;
                  if (visible) shown++;
                  return (
                    <tr key={item.id} className={item.id === editing?.id ? "bg-turmeric/10" : "hover:bg-mist/40"}>
                      <td className="px-5 py-3 tabular-nums">{item.sortOrder}</td>
                      <td className="px-5 py-3">
                        <span className="flex items-center gap-3 font-semibold">
                          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md bg-mist">
                            {p.image && <Image src={p.image} alt="" fill sizes="40px" className="object-cover" />}
                          </span>
                          {p.name}
                        </span>
                      </td>
                      <td className="px-5 py-3 whitespace-nowrap tabular-nums">{item.orderedQty > 0 ? qtyUnit(item.orderedQty, p.unit) : <span className="text-muted">—</span>}</td>
                      <td className="px-5 py-3">
                        {!p.inStock ? <Badge tone="red">Hết hàng, ẩn</Badge> : visible ? <Badge tone="green">Đang hiện</Badge> : <Badge>Ngoài {SHOWN} dòng</Badge>}
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <Link
                            href={`/admin/dat-hang-nhieu?sua=${item.id}`}
                            aria-label={`Sửa ${p.name}`}
                            className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-leaf hover:bg-mist"
                          >
                            <Pencil size={16} aria-hidden /> Sửa
                          </Link>
                          <DeleteButton action={deleteBoardItem} id={item.id} what="khỏi bảng" name={p.name} compact />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </Panel>
        <BoardItemForm key={editing?.id ?? "new"} item={editing} products={products} />
      </div>
    </>
  );
}
