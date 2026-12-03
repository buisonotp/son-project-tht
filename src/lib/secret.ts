/**
 * Khóa ký phiên đăng nhập quản trị (dùng chung cho proxy.ts và lib/auth.ts).
 * Khi chạy thật mà thiếu AUTH_SECRET thì trả về null: không ai đăng nhập được,
 * vì khóa mặc định nằm công khai trong mã nguồn.
 */
const DEV_SECRET = "dev-only-secret-change-me-in-production-please";

export function authSecret(): Uint8Array | null {
  const s = process.env.AUTH_SECRET?.trim();
  if (!s && process.env.NODE_ENV === "production") return null;
  return new TextEncoder().encode(s || DEV_SECRET);
}

export const MISSING_SECRET_MESSAGE =
  "Website chưa được cấu hình AUTH_SECRET nên chưa đăng nhập được. Thêm AUTH_SECRET (chuỗi ngẫu nhiên dài) vào file .env.local hoặc biến môi trường của hosting rồi khởi động lại.";
