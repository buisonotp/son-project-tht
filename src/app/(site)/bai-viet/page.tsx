import type { Metadata } from "next";
import { ogBase } from "@/config/site";
import Image from "@/components/ui/Img";
import Link from "next/link";
import { connection } from "next/server";
import { PageIntro } from "@/components/ui/PageIntro";
import { dateVi } from "@/lib/format";
import { listPosts } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Bài viết & kinh nghiệm chọn thực phẩm",
  description: "Mẹo chọn và bảo quản rau củ, thịt, cá tươi, công thức nấu ăn và tin tức hoạt động của Thiên Hưng Thịnh tại Biên Hòa, Đồng Nai.",
  alternates: { canonical: "/bai-viet" },
  openGraph: { ...ogBase, url: "/bai-viet", title: "Bài viết & kinh nghiệm chọn thực phẩm", description: "Mẹo chọn và bảo quản rau củ, thịt, cá tươi, công thức nấu ăn và tin tức hoạt động của Thiên Hưng Thịnh tại Biên Hòa, Đồng Nai." },
};

export default async function PostsPage() {
  await connection();
  const posts = await listPosts();
  const [first, ...rest] = posts;

  return (
    <>
      <PageIntro title="Bài viết" lead="Mẹo chọn thực phẩm, công thức từ bếp đối tác và chuyện hậu trường ở vùng trồng." crumbs={[{ label: "Bài viết" }]} />
      <section className="mx-auto max-w-7xl px-6 py-14">
        {!first && <p className="text-muted">Chưa có bài viết nào.</p>}
        {first && (
          <article className="grid items-center gap-8 lg:grid-cols-12">
            <Link href={`/bai-viet/${first.slug}`} className="relative block aspect-[16/10] overflow-hidden rounded-lg bg-mist lg:col-span-7">
              {first.cover && <Image src={first.cover} alt={first.title} fill priority sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" />}
            </Link>
            <div className="lg:col-span-5">
              <p className="text-sm text-muted">
                {first.category}, {dateVi(first.publishedAt)}
              </p>
              <h2 className="display mt-3 text-[clamp(2rem,3.6vw,2.9rem)] font-extrabold text-leaf">
                <Link href={`/bai-viet/${first.slug}`} className="hover:underline">
                  {first.title}
                </Link>
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{first.excerpt}</p>
              <Link href={`/bai-viet/${first.slug}`} className="mt-6 inline-flex font-semibold text-leaf underline underline-offset-4">
                Đọc bài viết
              </Link>
            </div>
          </article>
        )}
        {rest.length > 0 && (
          <div className="mt-16 grid gap-x-8 gap-y-12 border-t border-line pt-14 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <article key={p.id}>
                <Link href={`/bai-viet/${p.slug}`} className="group block">
                  <div className="relative aspect-[3/2] overflow-hidden rounded-lg bg-mist">
                    {p.cover && <Image src={p.cover} alt={p.title} fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />}
                  </div>
                  <p className="mt-4 text-sm text-muted">
                    {p.category}, {dateVi(p.publishedAt)}
                  </p>
                  <h2 className="mt-1.5 text-xl leading-snug font-semibold group-hover:text-leaf">{p.title}</h2>
                  <p className="mt-2 line-clamp-2 text-muted">{p.excerpt}</p>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
