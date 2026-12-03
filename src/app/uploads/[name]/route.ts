import { dataDir } from "@/lib/data-dir";
import { readFile } from "node:fs/promises";
import path from "node:path";

const MIME: Record<string, string> = { ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".avif": "image/avif" };

export async function GET(_: Request, ctx: RouteContext<"/uploads/[name]">) {
  const { name } = await ctx.params;
  if (!/^[a-z0-9-]+\.(jpg|png|webp|avif)$/.test(name)) return new Response("Not found", { status: 404 });
  try {
    const buf = await readFile(dataDir("uploads", name));
    return new Response(new Uint8Array(buf), {
      headers: { "Content-Type": MIME[path.extname(name)], "Cache-Control": "public, max-age=31536000, immutable" },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
