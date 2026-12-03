import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SignJWT, jwtVerify } from "jose";
import { authSecret } from "./secret";

export const SESSION_COOKIE = "thth_admin";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 ngày


export type Session = { id: number; email: string; name: string };

/** Trả về false nếu chưa cấu hình AUTH_SECRET (khi chạy thật). */
export async function createSession(s: Session): Promise<boolean> {
  const key = authSecret();
  if (!key) return false;
  const token = await new SignJWT({ ...s })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(key);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
  return true;
}

export async function getSession(): Promise<Session | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const key = authSecret();
  if (!token || !key) return null;
  try {
    const { payload } = await jwtVerify(token, key);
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
