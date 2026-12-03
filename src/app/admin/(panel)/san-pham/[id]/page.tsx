import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { AdminTitle } from "@/components/admin/ui";
import { ProductForm } from "@/components/admin/ProductForm";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteProduct } from "@/app/actions/admin";

export const metadata = { title: "Sửa sản phẩm" };

export default async function EditProduct({ params }: PageProps<"/admin/san-pham/[id]">) {
  const { id } = await params;
  const db = await getDb();
  const [p] = await db.select().from(schema.products).where(eq(schema.products.id, Number(id))).limit(1);
  if (!p) notFound();
  return (
    <>
      <Link href="/admin/san-pham" className="text-sm text-muted hover:text-leaf">
        ‹ Sản phẩm
      </Link>
      <AdminTitle title={p.name}>
        <Link href={`/san-pham/${p.slug}`} target="_blank" className="mt-1 inline-block text-sm text-leaf underline">
          Xem trên website
        </Link>
      </AdminTitle>
      <ProductForm p={p} />
      <div className="mt-10 border-t border-line pt-6">
        <DeleteButton action={deleteProduct} id={p.id} what="sản phẩm" />
      </div>
    </>
  );
}
