import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { categories, nav, site } from "@/config/site";
import { listPosts, listProducts } from "@/lib/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const [products, posts] = await Promise.all([listProducts(), listPosts()]);
  const now = new Date();
  const latest = (xs: { updatedAt: number }[]) => (xs.length ? new Date(Math.max(...xs.map((x) => x.updatedAt))) : now);
  const productsUpdated = latest(products);
  const postsUpdated = latest(posts);

  return [
    ...nav.map((n) => ({
      url: site.url + n.href,
      lastModified: n.href === "/san-pham" || n.href === "/" ? productsUpdated : n.href === "/bai-viet" ? postsUpdated : undefined,
      changeFrequency: (n.href === "/" || n.href === "/san-pham" ? "daily" : "monthly") as "daily" | "monthly",
      priority: n.href === "/" ? 1 : n.href === "/san-pham" ? 0.9 : 0.7,
    })),
    ...categories.map((c) => ({
      url: `${site.url}/san-pham?danh-muc=${c.slug}`,
      lastModified: productsUpdated,
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
    ...products.map((p) => ({
      url: `${site.url}/san-pham/${p.slug}`,
      lastModified: new Date(p.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: p.image ? [p.image.startsWith("http") ? p.image : site.url + p.image] : undefined,
    })),
    ...posts.map((p) => ({
      url: `${site.url}/bai-viet/${p.slug}`,
      lastModified: new Date(p.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: p.cover ? [p.cover.startsWith("http") ? p.cover : site.url + p.cover] : undefined,
    })),
  ];
}
