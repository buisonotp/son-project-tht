import "server-only";
import { headers } from "next/headers";

/**
 * Giới hạn số lần gửi theo IP (chống spam form, dò mật khẩu, đặt đơn ảo).
 * Lưu trong bộ nhớ của từng máy chủ: đủ chặn spam thông thường. Trên Vercel mỗi máy chủ đếm riêng.
 */
const buckets = new Map<string, { n: number; reset: number }>();

export async function clientIp() {
  const h = await headers();
  return (h.get("x-forwarded-for")?.split(",")[0] ?? h.get("x-real-ip") ?? "unknown").trim();
}

/** Trả về true nếu còn được phép (và tính thêm 1 lần), false nếu đã vượt `max` lần trong `windowMs`. */
export async function rateLimit(action: string, max: number, windowMs: number) {
  const key = `${action}:${await clientIp()}`;
  const now = Date.now();
  if (buckets.size > 5000) for (const [k, v] of buckets) if (v.reset < now) buckets.delete(k);
  const b = buckets.get(key);
  if (!b || b.reset < now) {
    buckets.set(key, { n: 1, reset: now + windowMs });
    return true;
  }
  if (b.n >= max) return false;
  b.n++;
  return true;
}

export const TOO_MANY = "Bạn thao tác quá nhanh. Vui lòng thử lại sau ít phút.";
