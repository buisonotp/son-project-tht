import Link from "next/link";
import { AdminTitle } from "@/components/admin/ui";
import { ProductForm } from "@/components/admin/ProductForm";

export const metadata = { title: "Thêm sản phẩm" };

export default function NewProduct() {
  return (
    <>
      <Link href="/admin/san-pham" className="text-sm text-muted hover:text-leaf">
        ‹ Sản phẩm
      </Link>
      <AdminTitle title="Thêm sản phẩm" />
      <ProductForm />
    </>
  );
}
