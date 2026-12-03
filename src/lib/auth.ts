import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "thth_admin";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 ngày

export function secretKey() {
  const s = process.env.AUTH_SECRET;
  if (!s && process.env.NODE_ENV === "production") {
    // Khóa mặc định nằm công khai trong mã nguồn: không bao giờ dùng khi chạy thật.
    throw new Error("Thiếu AUTH_SECRET. Đặt một chuỗi ngẫu nhiên dài trong biến môi trường trước khi chạy.");
  }
  return new TextEncoder().encode(s || "dev-only-secret-change-me-in-production-please");
}

export type Session = { id: number; email: string; name: string };

export async function createSession(s: Session) {
  const token = await new SignJWT({ ...s })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secretKey());
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function getSession(): Promise<Session | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey());
    return { id: Number(payload.id), email: String(payload.email), name: String(payload.name) };
  } catch {
    return null;
  }
}

/** Dùng trong mọi server action / trang quản trị. */
export async function requireAdmin() {
  const s = await getSession();
  if (!s) redirect("/admin/dang-nhap");
  return s;
}

export async function destroySession() {
  (await cookies()).delete(SESSION_COOKIE);
}
