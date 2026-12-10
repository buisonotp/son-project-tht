"use server";

import bcrypt from "bcryptjs";
import { and, count, eq, ne } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getDb, schema } from "@/db";
import { createSession, destroySession, requireAdmin } from "@/lib/auth";
import { MISSING_SECRET_MESSAGE } from "@/lib/secret";
import { rateLimit } from "@/lib/rate-limit";
import { slugify } from "@/lib/format";
import { categories } from "@/config/site";

export type FormState = { error?: string; ok?: string };

// ---------- Đăng nhập ----------
const attempts = new Map<string, { n: number; until: number }>();

export async function login(_: FormState, fd: FormData): Promise<FormState> {
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const password = String(fd.get("password") ?? "");
  const next = String(fd.get("next") ?? "/admin");

  const a = attempts.get(email);
  if (a && a.until > Date.now()) return { error: "Đăng nhập sai quá nhiều lần. Thử lại sau 10 phút." };
  // Thêm giới hạn theo IP: chặn dò mật khẩu bằng cách đổi email liên tục
  if (!(await rateLimit("login", 20, 10 * 60_000))) return { error: "Đăng nhập sai quá nhiều lần. Thử lại sau 10 phút." };

  const db = await getDb();
  const [user] = await db.select().from(schema.admins).where(eq(schema.admins.email, email)).limit(1);
  const ok = user && (await bcrypt.compare(password, user.passwordHash));
  if (!ok) {
    if (!user) {
      const [{ n: admins }] = await db.select({ n: count() }).from(schema.admins);
      if (admins === 0) return { error: "Chưa có tài khoản quản trị. Đặt ADMIN_PASSWORD (và ADMIN_EMAIL nếu muốn) trong biến môi trường rồi khởi động lại website." };
    }
    const n = (a?.n ?? 0) + 1;
    attempts.set(email, { n, until: n >= 5 ? Date.now() + 10 * 60_000 : 0 });
    return { error: "Email hoặc mật khẩu không đúng." };
  }
  attempts.delete(email);
  if (!(await createSession({ id: user.id, email: user.email, name: user.name }))) return { error: MISSING_SECRET_MESSAGE };
  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/dang-nhap");
}

export async function changePassword(_: FormState, fd: FormData): Promise<FormState> {
  const s = await requireAdmin();
  const current = String(fd.get("current") ?? "");
  const next = String(fd.get("next") ?? "");
  if (next.length < 10) return { error: "Mật khẩu mới cần ít nhất 10 ký tự." };
  const db = await getDb();
  const [user] = await db.select().from(schema.admins).where(eq(schema.admins.id, s.id)).limit(1);
  if (!user || !(await bcrypt.compare(current, user.passwordHash))) return { error: "Mật khẩu hiện tại không đúng." };
  await db.update(schema.admins).set({ passwordHash: await bcrypt.hash(next, 10) }).where(eq(schema.admins.id, s.id));
  return { ok: "Đã đổi mật khẩu." };
}

// ---------- Sản phẩm ----------
const money = z.coerce.number().int().min(0).max(1_000_000_000);
const ProductInput = z.object({
  name: z.string().trim().min(2, "Tên sản phẩm cần ít nhất 2 ký tự.").max(120),
  slug: z.string().trim().max(90),
  category: z.enum(categories.map((c) => c.slug) as [string, ...string[]], { message: "Chọn danh mục." }),
  unit: z.string().trim().min(1, "Nhập đơn vị tính.").max(30),
  price: money,
  salePrice: z.union([z.literal(""), money]),
  origin: z.string().trim().max(120),
  image: z.string().trim().max(500),
  shortDesc: z.string().trim().max(300),
  description: z.string().max(20000),
  sortOrder: z.coerce.number().int().min(0).max(9999),
});

export async function saveProduct(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = Number(fd.get("id") || 0);
  const parsed = ProductInput.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message };
  const d = parsed.data;
  const slug = slugify(d.slug || d.name);
  if (!slug) return { error: "Đường dẫn (slug) không hợp lệ." };

  const db = await getDb();
  const dup = await db
    .select({ id: schema.products.id })
    .from(schema.products)
    .where(id ? and(eq(schema.products.slug, slug), ne(schema.products.id, id)) : eq(schema.products.slug, slug))
    .limit(1);
  if (dup.length) return { error: `Đường dẫn "${slug}" đã được dùng cho sản phẩm khác.` };

  const values = {
    ...d,
    slug,
    salePrice: d.salePrice === "" || d.salePrice === 0 ? null : d.salePrice,
    featured: fd.get("featured") === "on",
    inStock: fd.get("inStock") === "on",
    updatedAt: Date.now(),
  };
  if (id) await db.update(schema.products).set(values).where(eq(schema.products.id, id));
  else await db.insert(schema.products).values({ ...values, createdAt: Date.now() });

  revalidatePath("/", "layout");
  redirect("/admin/san-pham?saved=1");
}

export async function deleteProduct(fd: FormData) {
  await requireAdmin();
  const id = Number(fd.get("id"));
  const db = await getDb();
  await db.delete(schema.products).where(eq(schema.products.id, id));
  await db.delete(schema.boardItems).where(eq(schema.boardItems.productId, id));
  revalidatePath("/", "layout");
  redirect("/admin/san-pham?deleted=1");
}

// ---------- Bảng "Đặt hàng nhiều tuần này" ----------
const BoardInput = z.object({
  productId: z.coerce.number({ message: "Chọn sản phẩm." }).int().positive("Chọn sản phẩm."),
  orderedQty: z.union([z.literal(""), z.coerce.number().int("Số lượng phải là số nguyên.").min(0, "Số lượng không được âm.").max(1_000_000)]),
  sortOrder: z.union([z.literal(""), z.coerce.number().int().min(0).max(9999)]),
});

export async function saveBoardItem(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = Number(fd.get("id") || 0);
  const parsed = BoardInput.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message };
  const d = parsed.data;
  const db = await getDb();
  const [p] = await db.select({ id: schema.products.id }).from(schema.products).where(eq(schema.products.id, d.productId)).limit(1);
  if (!p) return { error: "Sản phẩm không tồn tại." };
  const dup = await db
    .select({ id: schema.boardItems.id })
    .from(schema.boardItems)
    .where(id ? and(eq(schema.boardItems.productId, d.productId), ne(schema.boardItems.id, id)) : eq(schema.boardItems.productId, d.productId))
    .limit(1);
  if (dup.length) return { error: "Sản phẩm này đã có trong bảng." };

  const values = { productId: d.productId, orderedQty: d.orderedQty === "" ? 0 : d.orderedQty };
  if (id) {
    // Để trống thứ tự khi sửa: giữ nguyên vị trí cũ
    await db
      .update(schema.boardItems)
      .set(d.sortOrder === "" ? values : { ...values, sortOrder: d.sortOrder })
      .where(eq(schema.boardItems.id, id));
  } else {
    // Để trống thứ tự khi thêm: đưa xuống cuối bảng
    const all = await db.select({ s: schema.boardItems.sortOrder }).from(schema.boardItems);
    const sortOrder = d.sortOrder === "" ? all.reduce((m, r) => Math.max(m, r.s), 0) + 1 : d.sortOrder;
    await db.insert(schema.boardItems).values({ ...values, sortOrder, createdAt: Date.now() });
  }

  revalidatePath("/", "layout");
  redirect("/admin/dat-hang-nhieu?saved=1");
}

export async function deleteBoardItem(fd: FormData) {
  await requireAdmin();
  const db = await getDb();
  await db.delete(schema.boardItems).where(eq(schema.boardItems.id, Number(fd.get("id"))));
  revalidatePath("/", "layout");
  redirect("/admin/dat-hang-nhieu?deleted=1");
}

// ---------- Bài viết ----------
const PostInput = z.object({
  title: z.string().trim().min(4, "Tiêu đề cần ít nhất 4 ký tự.").max(200),
  slug: z.string().trim().max(90),
  excerpt: z.string().trim().max(400),
  content: z.string().max(100000),
  cover: z.string().trim().max(500),
  category: z.string().trim().min(1, "Nhập chuyên mục.").max(60),
  publishedAt: z.string().trim(),
});

export async function savePost(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = Number(fd.get("id") || 0);
  const parsed = PostInput.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message };
  const d = parsed.data;
  const slug = slugify(d.slug || d.title);
  if (!slug) return { error: "Đường dẫn (slug) không hợp lệ." };

  const db = await getDb();
  const dup = await db
    .select({ id: schema.posts.id })
    .from(schema.posts)
    .where(id ? and(eq(schema.posts.slug, slug), ne(schema.posts.id, id)) : eq(schema.posts.slug, slug))
    .limit(1);
  if (dup.length) return { error: `Đường dẫn "${slug}" đã được dùng cho bài viết khác.` };

  const publishedAt = d.publishedAt ? new Date(d.publishedAt + "T08:00:00+07:00").getTime() : Date.now();
  const values = {
    title: d.title,
    slug,
    excerpt: d.excerpt,
    content: d.content,
    cover: d.cover,
    category: d.category,
    published: fd.get("published") === "on",
    publishedAt: Number.isFinite(publishedAt) ? publishedAt : Date.now(),
    updatedAt: Date.now(),
  };
  if (id) await db.update(schema.posts).set(values).where(eq(schema.posts.id, id));
  else await db.insert(schema.posts).values({ ...values, createdAt: Date.now() });

  revalidatePath("/", "layout");
  redirect("/admin/bai-viet?saved=1");
}

export async function deletePost(fd: FormData) {
  await requireAdmin();
  const id = Number(fd.get("id"));
  const db = await getDb();
  await db.delete(schema.posts).where(eq(schema.posts.id, id));
  revalidatePath("/", "layout");
  redirect("/admin/bai-viet?deleted=1");
}

// ---------- Đơn hàng & liên hệ ----------
export async function updateOrder(fd: FormData) {
  await requireAdmin();
  const id = Number(fd.get("id"));
  const status = String(fd.get("status") ?? "");
  const paymentStatus = String(fd.get("paymentStatus") ?? "");
  const okStatus = ["new", "confirmed", "shipping", "done", "cancelled"];
  const okPay = ["pending", "paid", "refunded"];
  if (!okStatus.includes(status) || !okPay.includes(paymentStatus)) return;
  const db = await getDb();
  await db.update(schema.orders).set({ status, paymentStatus }).where(eq(schema.orders.id, id));
  revalidatePath("/admin/don-hang");
}

export async function toggleContact(fd: FormData) {
  await requireAdmin();
  const id = Number(fd.get("id"));
  const handled = fd.get("handled") === "1";
  const db = await getDb();
  await db.update(schema.contacts).set({ handled }).where(eq(schema.contacts.id, id));
  revalidatePath("/admin/lien-he");
}
