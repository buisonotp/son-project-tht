import path from "node:path";

/**
 * Thư mục lưu dữ liệu cục bộ (CSDL SQLite, ảnh tải lên).
 * - Máy chủ Node / VPS: `data/` trong thư mục dự án (giữ lâu dài).
 * - Vercel và các nền tảng serverless: chỉ ghi được vào /tmp, dữ liệu MẤT khi máy chủ khởi động lại.
 *   Khi chạy thật trên Vercel hãy đặt DATABASE_URL (Turso) để lưu đơn hàng, sản phẩm lâu dài.
 */
export function dataDir(...sub: string[]) {
  const base = process.env.VERCEL ? path.join("/tmp", "thth-data") : path.join(process.cwd(), "data");
  return path.join(base, ...sub);
}
