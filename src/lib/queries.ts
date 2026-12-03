import "server-only";
import { and, asc, desc, eq, gte, inArray, like, ne, or } from "drizzle-orm";
import { getDb, schema } from "@/db";
import type { OrderItem } from "@/db/schema";

const { products, posts, orders, boardItems } = schema;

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
 * Sản phẩm được đặt nhiều nhất trong `days` ngày qua (tính theo số lượng, bỏ đơn đã hủy).
 * Nếu chưa đủ dữ liệu đơn hàng, bù bằng sản phẩm nổi bật (rồi sản phẩm khác) để bảng luôn đủ dòng.
 */
export async function topOrderedProducts(days = 7, limit = 6) {
  const db = await getDb();
  const since = Date.now() - days * 86400000;
  const recent = await db
    .select({ items: orders.items })
    .from(orders)
    .where(and(gte(orders.createdAt, since), ne(orders.status, "cancelled")));

  const qty = new Map<number, number>();
  for (const o of recent) {
    try {
      for (const it of JSON.parse(o.items) as OrderItem[]) qty.set(it.productId, (qty.get(it.productId) ?? 0) + it.qty);
    } catch {}
  }
  const rankedIds = [...qty.entries()].sort((a, b) => b[1] - a[1]).map(([id]) => id);
  const ranked = rankedIds.length
    ? (await db.select().from(products).where(and(inArray(products.id, rankedIds), eq(products.inStock, true)))).sort(
        (a, b) => rankedIds.indexOf(a.id) - rankedIds.indexOf(b.id),
      )
    : [];

  const result = ranked.slice(0, limit).map((p) => ({ product: p, ordered: qty.get(p.id) ?? 0 }));
  if (result.length < limit) {
    // Sản phẩm nổi bật trước, rồi đến các sản phẩm còn lại
    const all = await listProducts();
    const fill = [...all.filter((p) => p.featured), ...all.filter((p) => !p.featured)];
    for (const p of fill) {
      if (result.length >= limit) break;
      if (p.inStock && !result.some((r) => r.product.id === p.id)) result.push({ product: p, ordered: 0 });
    }
  }
  return result;
}

/**
 * Dữ liệu cho bảng "Đặt hàng nhiều tuần này" trên trang chủ.
 * Nếu quản trị đã tự chọn sản phẩm thì dùng danh sách đó (bỏ sản phẩm hết hàng hoặc đã xóa),
 * còn không thì tự xếp hạng theo đơn hàng 7 ngày qua.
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
  return rows.length ? rows : topOrderedProducts(7, limit);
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
