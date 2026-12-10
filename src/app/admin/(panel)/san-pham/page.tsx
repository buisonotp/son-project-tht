import Image from "@/components/ui/Img";
import Link from "next/link";
import { connection } from "next/server";
import { asc, desc } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { AdminTitle, Badge, Notice, Panel } from "@/components/admin/ui";
import { categoryLabel } from "@/config/site";
import { vnd } from "@/lib/format";
import { Pencil } from "lucide-react";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteProduct } from "@/app/actions/admin";

export const metadata = { title: "Sản phẩm" };

export default async function AdminProducts({ searchParams }: PageProps<"/admin/san-pham">) {
  await connection();
  const sp = await searchParams;
  const db = await getDb();
  const rows = await db.select().from(schema.products).orderBy(asc(schema.products.sortOrder), desc(schema.products.createdAt));

  return (
    <>
      <AdminTitle title="Sản phẩm" action={{ href: "/admin/san-pham/moi", label: "Thêm sản phẩm" }}>
        <p className="mt-1 text-muted">{rows.length} sản phẩm</p>
      </AdminTitle>
      {sp.saved && <Notice>Đã lưu sản phẩm.</Notice>}
      {sp.deleted && <Notice>Đã xóa sản phẩm.</Notice>}
      <Panel className="overflow-x-auto">
        <table className="rtable w-full md:min-w-[860px] text-left text-[0.95rem]">
          <thead className="border-b border-line text-sm text-muted">
            <tr>
              <th className="px-5 py-3 font-medium">Sản phẩm</th>
              <th className="px-5 py-3 font-medium">Danh mục</th>
              <th className="px-5 py-3 font-medium">Giá</th>
              <th className="px-5 py-3 font-medium">Trạng thái</th>
              <th className="px-5 py-3 text-right font-medium">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((p) => (
              <tr key={p.id} className="hover:bg-mist/40">
                <td className="px-5 py-3">
                  <Link href={`/admin/san-pham/${p.id}`} className="flex items-center gap-3 font-semibold hover:text-leaf">
                    <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-mist">
                      {p.image && <Image src={p.image} alt="" fill sizes="48px" className="object-cover" />}
                    </span>
                    <span>
                      {p.name}
                      <span className="block text-sm font-normal text-muted">{p.unit}</span>
                    </span>
                  </Link>
                </td>
                <td className="px-5 py-3">{categoryLabel(p.category)}</td>
                <td className="px-5 py-3 tabular-nums">
                  {p.salePrice ? (
                    <>
                      <b>{vnd(p.salePrice)}</b> <span className="text-sm text-muted line-through">{vnd(p.price)}</span>
                    </>
                  ) : (
                    vnd(p.price)
                  )}
                </td>
                <td className="space-x-1 px-5 py-3">
                  {p.inStock ? <Badge tone="green">Còn hàng</Badge> : <Badge tone="red">Hết hàng</Badge>}
                  {p.featured && <Badge tone="yellow">Nổi bật</Badge>}
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/admin/san-pham/${p.id}`}
                      aria-label={`Sửa ${p.name}`}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-leaf hover:bg-mist"
                    >
                      <Pencil size={16} aria-hidden /> Sửa
                    </Link>
                    <DeleteButton action={deleteProduct} id={p.id} what="sản phẩm" name={p.name} compact />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </>
  );
}
