import { dataDir } from "@/lib/data-dir";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

const TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/avif": ".avif",
};

const uploadDir = () => dataDir("uploads");

/** Tải ảnh lên (chỉ quản trị viên). Ảnh lưu trong data/uploads, phục vụ qua /uploads/<tên file>. */
export async function POST(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Chưa đăng nhập" }, { status: 401 });
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "Không có tệp" }, { status: 400 });
  const ext = TYPES[file.type];
  if (!ext) return NextResponse.json({ error: "Chỉ nhận ảnh JPG, PNG, WebP, AVIF." }, { status: 400 });
  if (file.size > 5 * 1024 * 1024) return NextResponse.json({ error: "Ảnh tối đa 5MB." }, { status: 400 });

  const name = `${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 8)}${ext}`;
  await mkdir(uploadDir(), { recursive: true });
  await writeFile(path.join(uploadDir(), name), Buffer.from(await file.arrayBuffer()));
  return NextResponse.json({ url: `/uploads/${name}` });
}
