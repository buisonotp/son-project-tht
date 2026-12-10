import "server-only";
import { dataDir } from "@/lib/data-dir";
import { createClient, type Client } from "@libsql/client";
import { drizzle, type LibSQLDatabase } from "drizzle-orm/libsql";
import bcrypt from "bcryptjs";
import { mkdirSync } from "node:fs";
import path from "node:path";
import * as schema from "./schema";
import { seedPosts, seedProducts } from "./seed-data";

/**
 * CSDL: SQLite qua libSQL.
 * - Mặc định: file `data/thienhungthinh.db` (chạy được trên VPS / máy chủ Node).
 * - Khi deploy serverless (Vercel...): đặt DATABASE_URL=libsql://... và
 *   DATABASE_AUTH_TOKEN của Turso, không cần sửa code.
 */
type Db = LibSQLDatabase<typeof schema>;

const g = globalThis as unknown as { __ththDb?: Db; __ththReady?: Promise<void>; __ththClient?: Client };

/** CSDL từ xa (Turso). Hỗ trợ cả tên biến do tích hợp Turso trên Vercel Marketplace tự tạo. */
function remoteDb() {
  const url = (process.env.DATABASE_URL || process.env.TURSO_DATABASE_URL)?.trim();
  const authToken = (process.env.DATABASE_AUTH_TOKEN || process.env.TURSO_AUTH_TOKEN)?.trim();
  return url ? { url, authToken } : null;
}

/** true khi chạy trên Vercel mà chưa có CSDL lâu dài: mọi thay đổi chỉ tạm thời, mất khi máy chủ đổi. */
export function isTemporaryDb() {
  return Boolean(process.env.VERCEL) && !remoteDb();
}

function client() {
  if (!g.__ththClient) {
    const remote = remoteDb();
    let url = remote?.url;
    if (!url) {
      const dir = dataDir();
      mkdirSync(dir, { recursive: true });
      url = "file:" + path.join(dir, "thienhungthinh.db").replace(/\\/g, "/");
    }
    g.__ththClient = createClient({ url, authToken: remote?.authToken });
  }
  return g.__ththClient;
}

async function init() {
  const c = client();
  for (const sql of schema.DDL) await c.execute(sql);
  for (const sql of schema.MIGRATIONS) {
    try {
      await c.execute(sql);
    } catch {
      // cột đã có
    }
  }
  const now = Date.now();

  const p = await c.execute("SELECT COUNT(*) AS n FROM products");
  if (Number(p.rows[0].n) === 0) {
    const d = drizzle(c, { schema });
    await d.insert(schema.products).values(
      seedProducts.map((x, i) => ({
        ...x,
        salePrice: x.salePrice ?? null,
        featured: x.featured ?? false,
        inStock: true,
        sortOrder: i,
        createdAt: now - i * 1000,
        updatedAt: now,
      })),
    );
  }

  const b = await c.execute("SELECT COUNT(*) AS n FROM posts");
  if (Number(b.rows[0].n) === 0) {
    const d = drizzle(c, { schema });
    await d.insert(schema.posts).values(
      seedPosts.map((x, i) => ({
        ...x,
        published: true,
        publishedAt: now - i * 86400000 * 4,
        createdAt: now,
        updatedAt: now,
      })),
    );
  }

  const a = await c.execute("SELECT COUNT(*) AS n FROM admins");
  if (Number(a.rows[0].n) === 0) {
    // trim(): giá trị dán vào biến môi trường hay dính khoảng trắng / xuống dòng
    const email = (process.env.ADMIN_EMAIL?.trim() || "admin@thienhungthinh.vn").toLowerCase();
    const envPassword = process.env.ADMIN_PASSWORD?.trim();
    const isProd = process.env.NODE_ENV === "production";
    if (!envPassword && isProd) {
      // Mật khẩu mặc định nằm công khai trong mã nguồn: khi chạy thật bắt buộc tự đặt.
      console.warn("[thth] Chưa có tài khoản quản trị. Đặt ADMIN_PASSWORD trong biến môi trường rồi khởi động lại để tạo.");
      return;
    }
    const password = envPassword || "ThienHungThinh@2026";
    if (!envPassword) {
      console.warn(`[thth] Tạo tài khoản quản trị mặc định ${email} (chỉ khi chạy thử trên máy). Hãy đổi mật khẩu.`);
    }
    await c.execute({
      sql: "INSERT INTO admins (email, name, password_hash, created_at) VALUES (?, ?, ?, ?)",
      args: [email, "Quản trị viên", await bcrypt.hash(password, 10), now],
    });
  }
}

export async function getDb(): Promise<Db> {
  if (!g.__ththReady) {
    g.__ththReady = init().catch((e) => {
      g.__ththReady = undefined;
      throw e;
    });
  }
  await g.__ththReady;
  if (!g.__ththDb) g.__ththDb = drizzle(client(), { schema });
  return g.__ththDb;
}

export { schema };
