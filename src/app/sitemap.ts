import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { nav, site } from "@/config/site";
import { listPosts, listProducts } from "@/lib/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const [products, posts] = await Promise.all([listProducts(), listPosts()]);
  return [
    ...nav.map((n) => ({ url: site.url + n.href, changeFrequency: "weekly" as const })),
    ...products.map((p) => ({ url: `${site.url}/san-pham/${p.slug}`, lastModified: new Date(p.updatedAt) })),
    ...posts.map((p) => ({ url: `${site.url}/bai-viet/${p.slug}`, lastModified: new Date(p.updatedAt) })),
  ];
}
