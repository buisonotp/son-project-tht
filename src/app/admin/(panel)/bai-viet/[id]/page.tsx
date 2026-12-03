import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { AdminTitle } from "@/components/admin/ui";
import { PostForm } from "@/components/admin/PostForm";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deletePost } from "@/app/actions/admin";

export const metadata = { title: "Sửa bài viết" };

export default async function EditPost({ params }: PageProps<"/admin/bai-viet/[id]">) {
  const { id } = await params;
  const db = await getDb();
  const [p] = await db.select().from(schema.posts).where(eq(schema.posts.id, Number(id))).limit(1);
  if (!p) notFound();
  return (
    <>
      <Link href="/admin/bai-viet" className="text-sm text-muted hover:text-leaf">
        ‹ Bài viết
      </Link>
      <AdminTitle title="Sửa bài viết">
        {p.published && (
          <Link href={`/bai-viet/${p.slug}`} target="_blank" className="mt-1 inline-block text-sm text-leaf underline">
            Xem trên website
          </Link>
        )}
      </AdminTitle>
      <PostForm p={p} />
      <div className="mt-10 border-t border-line pt-6">
        <DeleteButton action={deletePost} id={p.id} what="bài viết" />
      </div>
    </>
  );
}
