import Link from "next/link";
import { AdminTitle } from "@/components/admin/ui";
import { PostForm } from "@/components/admin/PostForm";

export const metadata = { title: "Viết bài mới" };

export default function NewPost() {
  return (
    <>
      <Link href="/admin/bai-viet" className="text-sm text-muted hover:text-leaf">
        ‹ Bài viết
      </Link>
      <AdminTitle title="Viết bài mới" />
      <PostForm />
    </>
  );
}
