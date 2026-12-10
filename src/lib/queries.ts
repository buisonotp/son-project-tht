import "server-only";
import { and, asc, desc, eq, like, ne, or } from "drizzle-orm";
import { getDb, schema } from "@/db";

const { products, posts, boardItems } = schema;

export async function listProducts(opts: { category?: string; q?: string; featured?: boolean; limit?: number } = {}) {
  const db = await getDb();
  const where = [];
  if (opts.category) where.push(eq(products.category, opts.category));
  if (opts.featured) where.push(eq(products.featured, true));
  if (opts.q) where.push(or(like(products.name, `%${opts.q}%`), like(products.origin, `%${opts.q}%`)));
  const q = db
    .select()
    .from(products)
    .where(where.length ? and(...where) : undefined)
    .orderBy(asc(products.sortOrder), desc(products.createdAt));
  return opts.limit ? q.limit(opts.limit) : q;
}

export async function getProduct(slug: string) {
  const db = await getDb();
  const [p] = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
  return p ?? null;
}

export async function relatedProducts(category: string, excludeId: number, limit = 4) {
  const db = await getDb();
  return db
    .select()
    .from(products)
    .where(and(eq(products.category, category), ne(products.id, excludeId)))
    .orderBy(asc(products.sortOrder))
    .limit(limit);
}

/**
 * Dữ liệu cho bảng "Đặt hàng nhiều tuần này" trên trang chủ: CHỈ lấy danh sách quản trị chọn ở /admin/dat-hang-nhieu
 * (theo thứ tự đã đặt, bỏ sản phẩm hết hàng). Danh sách trống thì trang chủ ẩn bảng.
 */
export async function homeBoard(limit = 6) {
  const db = await getDb();
  const rows = await db
    .select({ product: products, ordered: boardItems.orderedQty })
    .from(boardItems)
    .innerJoin(products, eq(products.id, boardItems.productId))
    .where(eq(products.inStock, true))
    .orderBy(asc(boardItems.sortOrder), asc(boardItems.id))
    .limit(limit);
  return rows;
}

export async function listPosts(limit?: number) {
  const db = await getDb();
  const q = db.select().from(posts).where(eq(posts.published, true)).orderBy(desc(posts.publishedAt));
  return limit ? q.limit(limit) : q;
}

export async function getPost(slug: string) {
  const db = await getDb();
  const [p] = await db.select().from(posts).where(and(eq(posts.slug, slug), eq(posts.published, true))).limit(1);
  return p ?? null;
}
