import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";

// Chặn khu vực quản trị khi chưa đăng nhập (kiểm tra lại lần nữa trong từng action).
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/admin/dang-nhap")) return NextResponse.next();

  const token = req.cookies.get("thth_admin")?.value;
  const secret = new TextEncoder().encode(process.env.AUTH_SECRET ?? "dev-only-secret-change-me-in-production-please");
  if (token) {
    try {
      await jwtVerify(token, secret);
      return NextResponse.next();
    } catch {}
  }
  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Chưa đăng nhập" }, { status: 401 });
  }
  const url = new URL("/admin/dang-nhap", req.url);
  url.searchParams.set("next", pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
