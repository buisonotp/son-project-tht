import Link from "next/link";
import { connection } from "next/server";
import { desc } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { AdminTitle, Badge, Notice, Panel } from "@/components/admin/ui";
import { dateVi } from "@/lib/format";

export const metadata = { title: "Bài viết" };

export default async function AdminPosts({ searchParams }: PageProps<"/admin/bai-viet">) {
  await connection();
  const sp = await searchParams;
  const db = await getDb();
  const rows = await db.select().from(schema.posts).orderBy(desc(schema.posts.publishedAt));
  return (
    <>
      <AdminTitle title="Bài viết" action={{ href: "/admin/bai-viet/moi", label: "Viết bài mới" }}>
        <p className="mt-1 text-muted">{rows.length} bài viết</p>
      </AdminTitle>
      {sp.saved && <Notice>Đã lưu bài viết.</Notice>}
      {sp.deleted && <Notice>Đã xóa bài viết.</Notice>}
      <Panel className="overflow-x-auto">
        {rows.length === 0 ? (
          <p className="p-6 text-muted">Chưa có bài viết. Bấm “Viết bài mới” để bắt đầu.</p>
        ) : (
          <table className="w-full min-w-[640px] text-left text-[0.95rem]">
            <thead className="border-b border-line text-sm text-muted">
              <tr>
                <th className="px-5 py-3 font-medium">Tiêu đề</th>
                <th className="px-5 py-3 font-medium">Chuyên mục</th>
                <th className="px-5 py-3 font-medium">Ngày đăng</th>
                <th className="px-5 py-3 font-medium">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((p) => (
                <tr key={p.id} className="hover:bg-mist/40">
                  <td className="px-5 py-3">
                    <Link href={`/admin/bai-viet/${p.id}`} className="font-semibold hover:text-leaf">
                      {p.title}
                    </Link>
                  </td>
                  <td className="px-5 py-3">{p.category}</td>
                  <td className="px-5 py-3 text-muted">{dateVi(p.publishedAt)}</td>
                  <td className="px-5 py-3">{p.published ? <Badge tone="green">Đã đăng</Badge> : <Badge>Bản nháp</Badge>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Panel>
    </>
  );
}
