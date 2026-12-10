import { dataDir } from "@/lib/data-dir";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { rateLimit, TOO_MANY } from "@/lib/rate-limit";

const TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/avif": ".avif",
};

const uploadDir = () => dataDir("uploads");

/** So khớp vài byte đầu của tệp với định dạng ảnh khai báo. */
function looksLike(b: Buffer, type: string) {
  const ascii = (from: number, to: number) => b.subarray(from, to).toString("latin1");
  switch (type) {
    case "image/jpeg":
      return b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
    case "image/png":
      return b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    case "image/webp":
      return ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP";
    case "image/avif":
      return ascii(4, 8) === "ftyp" && /avi[fs]/.test(ascii(8, 12));
    default:
      return false;
  }
}

/** Tải ảnh lên (chỉ quản trị viên). Ảnh lưu trong data/uploads, phục vụ qua /uploads/<tên file>. */
export async function POST(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Chưa đăng nhập" }, { status: 401 });
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "Không có tệp" }, { status: 400 });
  const ext = TYPES[file.type];
  if (!ext) return NextResponse.json({ error: "Chỉ nhận ảnh JPG, PNG, WebP, AVIF." }, { status: 400 });
  if (file.size > 5 * 1024 * 1024) return NextResponse.json({ error: "Ảnh tối đa 5MB." }, { status: 400 });
  if (!(await rateLimit("upload", 60, 10 * 60_000))) return NextResponse.json({ error: TOO_MANY }, { status: 429 });

  // Kiểm tra nội dung thật của tệp (loại tệp do trình duyệt khai báo có thể bị giả mạo)
  const buf = Buffer.from(await file.arrayBuffer());
  if (!looksLike(buf, file.type)) return NextResponse.json({ error: "Tệp không phải ảnh hợp lệ." }, { status: 400 });

  const name = `${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 8)}${ext}`;
  await mkdir(uploadDir(), { recursive: true });
  await writeFile(path.join(uploadDir(), name), buf);
  return NextResponse.json({ url: `/uploads/${name}` });
}
