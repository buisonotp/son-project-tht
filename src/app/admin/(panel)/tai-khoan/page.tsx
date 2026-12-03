import { AdminTitle } from "@/components/admin/ui";
import { PasswordForm } from "@/components/admin/PasswordForm";
import { requireAdmin } from "@/lib/auth";

export const metadata = { title: "Tài khoản" };

export default async function Account() {
  const s = await requireAdmin();
  return (
    <>
      <AdminTitle title="Tài khoản">
        <p className="mt-1 text-muted">Đăng nhập với {s.email}</p>
      </AdminTitle>
      <div className="max-w-md rounded-lg bg-white p-6 ring-1 ring-line">
        <h2 className="text-lg font-semibold">Đổi mật khẩu</h2>
        <PasswordForm />
      </div>
    </>
  );
}
