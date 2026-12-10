import type { Metadata } from "next";
import { ogBase } from "@/config/site";
import Image from "@/components/ui/Img";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { renderMarkdown } from "@/lib/markdown";
import { dateVi } from "@/lib/format";
import { getPost, listPosts } from "@/lib/queries";
import { articleLd, breadcrumbLd, JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata({ params }: PageProps<"/bai-viet/[slug]">): Promise<Metadata> {
  const p = await getPost((await params).slug);
  if (!p) return { title: "Không tìm thấy bài viết" };
  return {
    title: p.title,
    description: p.excerpt.slice(0, 160),
    alternates: { canonical: `/bai-viet/${p.slug}` },
    openGraph: {
      ...ogBase,
      type: "article",
      title: p.title,
      description: p.excerpt,
      url: `/bai-viet/${p.slug}`,
      publishedTime: new Date(p.publishedAt).toISOString(),
      modifiedTime: new Date(p.updatedAt).toISOString(),
      section: p.category,
      ...(p.cover ? { images: [{ url: p.cover, alt: p.title }] } : {}),
    },
  };
}

export default async function PostPage({ params }: PageProps<"/bai-viet/[slug]">) {
  await connection();
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const html = await renderMarkdown(post.content);
  const more = (await listPosts(4)).filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <article>
      <JsonLd data={articleLd(post)} />
      <JsonLd data={breadcrumbLd([{ name: "Bài viết", path: "/bai-viet" }, { name: post.title, path: `/bai-viet/${post.slug}` }])} />
      <header className="mx-auto max-w-4xl px-6 pt-12 pb-10">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href="/bai-viet" className="hover:text-leaf">
            Bài viết
          </Link>{" "}
          / {post.category}
        </nav>
        <h1 className="display mt-5 text-[clamp(2.3rem,5.4vw,4rem)] font-extrabold text-leaf">{post.title}</h1>
        <p className="mt-5 text-xl leading-relaxed text-muted">{post.excerpt}</p>
        <p className="mt-6 text-sm text-muted">Đăng ngày {dateVi(post.publishedAt)}</p>
      </header>
      {post.cover && (
        <div className="mx-auto max-w-6xl px-6">
          <div className="relative aspect-[16/8] overflow-hidden rounded-lg bg-mist">
            <Image src={post.cover} alt={post.title} fill priority sizes="(min-width:1152px) 1100px, 100vw" className="object-cover" />
          </div>
        </div>
      )}
      <div className="mx-auto max-w-4xl px-6 py-14">
        <div className="prose-thth" dangerouslySetInnerHTML={{ __html: html }} />
      </div>

      {more.length > 0 && (
        <aside className="border-t border-line bg-mist/50">
          <div className="mx-auto max-w-7xl px-6 py-14">
            <h2 className="display text-3xl font-extrabold text-leaf">Đọc thêm</h2>
            <ul className="mt-8 grid gap-8 md:grid-cols-3">
              {more.map((p) => (
                <li key={p.id}>
                  <Link href={`/bai-viet/${p.slug}`} className="group block">
                    <p className="text-sm text-muted">{p.category}</p>
                    <h3 className="mt-1 text-lg leading-snug font-semibold group-hover:text-leaf">{p.title}</h3>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      )}
    </article>
  );
}
