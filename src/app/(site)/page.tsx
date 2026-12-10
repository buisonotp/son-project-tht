import type { Metadata } from "next";
import Image from "@/components/ui/Img";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowUpRight, Phone } from "lucide-react";
import { MarketBoard } from "@/components/home/MarketBoard";
import { ProductCard } from "@/components/product/ProductCard";
import { CertBadge, certifications } from "@/components/certs/Certs";
import { ZaloIcon } from "@/components/layout/FloatingContact";
import { categories, site, telHref, zaloHref, ogBase } from "@/config/site";
import { img, photos } from "@/db/seed-data";
import { dateVi } from "@/lib/format";
import { homeBoard, listPosts, listProducts } from "@/lib/queries";

export const metadata: Metadata = {
  title: { absolute: "Thiên Hưng Thịnh – Thực phẩm tươi sống tại Biên Hòa, Đồng Nai" },
  description:
    "Thiên Hưng Thịnh phân phối rau củ quả, trái cây, thịt, cá, hải sản tươi sống và cung cấp thực phẩm cho suất ăn công nghiệp tại Biên Hòa, Đồng Nai từ năm 2012.",
  alternates: { canonical: "/" },
  openGraph: { ...ogBase, url: "/" },
};

const categoryPhotos: Record<string, string> = {
  "rau-cu-qua": photos.vegPile,
  "trai-cay": photos.fruits,
  thit: photos.meatBoard,
  "ca-hai-san": photos.seafoodIce,
};

const categoryNotes: Record<string, string> = {
  "rau-cu-qua": "Rau, củ, quả liên kết trực tiếp với nhà vườn, đúng nguồn gốc xuất xứ.",
  "trai-cay": "Trái cây Việt Nam có thương hiệu. Không bán hoa quả xuất xứ Trung Quốc.",
  thit: "Thịt heo, bò, gà đã qua kiểm dịch hợp pháp.",
  "ca-hai-san": "Cá, tôm, cua, mực và hải sản tươi sống.",
};

const journey = [
  { time: "Bước 1", title: "Thu mua tại nguồn", text: "Nhận hàng từ nhà vườn và cơ sở liên kết, kiểm tra nguồn gốc từng chuyến." },
  { time: "Bước 2", title: "Phân loại và sơ chế", text: "Rửa, phân loại, sơ chế tại khu sơ chế riêng theo quy trình HACCP." },
  { time: "Bước 3", title: "Đóng gói theo đơn", text: "Chia hàng theo từng bếp ăn, nhà hàng hay hộ gia đình, đúng quy cách đã thỏa thuận." },
  { time: "Bước 4", title: "Giao bằng xe công ty", text: "Đội xe Thiên Hưng Thịnh giao tận nơi trong ngày tại Biên Hòa và các khu công nghiệp lân cận." },
];

export default async function HomePage() {
  await connection();
  const [featured, latest, posts, top] = await Promise.all([
    listProducts({ featured: true, limit: 8 }),
    listProducts({ limit: 6 }),
    listPosts(3),
    homeBoard(6),
  ]);

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 pt-10 pb-16 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-24">
          <div className="lg:col-span-6 lg:pt-6">
            <p className="inline-flex items-center gap-2 rounded-full bg-mist px-3.5 py-1.5 text-sm font-medium text-leaf">
              <span className="h-2 w-2 rounded-full bg-leaf-soft" aria-hidden />
              Đang nhận đơn giao trong sáng nay
            </p>
            <h1 className="display mt-6 text-[clamp(2.9rem,7.4vw,6rem)] font-extrabold text-leaf">
              Rau, thịt, cá tươi về bếp trong ngày.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Từ năm 2012, Thiên Hưng Thịnh phân phối thực phẩm tươi sống và cung cấp nguyên liệu cho suất ăn công nghiệp tại Biên
              Hòa, Đồng Nai. Giá sỉ cho doanh nghiệp, giao tận nơi cho cả gia đình.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/san-pham" className="inline-flex h-14 items-center rounded-full bg-leaf px-8 text-[1.02rem] font-semibold text-rice hover:bg-leaf-soft">
                Xem sản phẩm hôm nay
              </Link>
              <Link
                href="/dich-vu"
                className="inline-flex h-14 items-center rounded-full border-2 border-leaf px-7 text-[1.02rem] font-semibold text-leaf hover:bg-leaf hover:text-rice"
              >
                Báo giá cho doanh nghiệp
              </Link>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6 text-sm">
              <div>
                <dt className="text-muted">Hoạt động từ</dt>
                <dd className="mt-1 text-base font-semibold">Năm 2012</dd>
              </div>
              <div>
                <dt className="text-muted">Quản lý chất lượng</dt>
                <dd className="mt-1 text-base font-semibold">HACCP</dd>
              </div>
              <div>
                <dt className="text-muted">Giao hàng</dt>
                <dd className="mt-1 text-base font-semibold">Trong ngày</dd>
              </div>
            </dl>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg sm:aspect-[5/4] lg:ml-10 lg:aspect-[4/5]">
              <Image src={img(photos.marketStall, 1400)} alt="Quầy rau củ quả tươi buổi sáng" fill priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
            {top.length > 0 && (
              <div className="relative z-10 -mt-24 px-0 sm:px-8 lg:absolute lg:bottom-[-2.5rem] lg:left-[-3rem] lg:mt-0 lg:w-[25rem] lg:px-0">
                <MarketBoard items={top} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============ DANH MỤC ============ */}
      <section className="mx-auto max-w-7xl px-6 pt-12 pb-20 lg:pt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="display max-w-xl text-[clamp(2rem,4vw,3.2rem)] font-extrabold text-leaf">Bốn quầy hàng, một chuẩn tươi</h2>
          <Link href="/san-pham" className="inline-flex items-center gap-1 font-semibold text-leaf underline-offset-4 hover:underline">
            Tất cả sản phẩm <ArrowUpRight size={18} aria-hidden />
          </Link>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-[1.25fr_1fr] lg:grid-rows-3">
          {categories.map((c, i) => (
            <Link
              key={c.slug}
              href={`/san-pham?danh-muc=${c.slug}`}
              className={`group relative flex overflow-hidden rounded-lg bg-night ${
                i === 0 ? "min-h-[22rem] md:col-span-2 lg:col-span-1 lg:row-span-3 lg:min-h-[36rem]" : "min-h-[13rem]"
              }`}
            >
              <Image
                src={img(categoryPhotos[c.slug], i === 0 ? 1400 : 900)}
                alt={`${c.label} tươi tại Thiên Hưng Thịnh`}
                fill
                sizes={i === 0 ? "(min-width:1024px) 55vw, 100vw" : "(min-width:1024px) 40vw, 50vw"}
                className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/30 to-transparent" aria-hidden />
              <span className="relative mt-auto block p-6 text-rice sm:p-7">
                <span className={`display block font-extrabold ${i === 0 ? "text-5xl" : "text-3xl"}`}>{c.label}</span>
                <span className="mt-2 block max-w-sm text-[0.95rem] text-mist/90">{categoryNotes[c.slug]}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ============ HÀNH TRÌNH ============ */}
      <section className="bg-leaf text-rice">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="display text-[clamp(2rem,4vw,3.2rem)] font-extrabold">Từ nhà vườn đến bếp ăn trong ngày</h2>
              <p className="mt-5 max-w-sm leading-relaxed text-mist/85">
                Liên kết trực tiếp với nhà vườn giúp giá tốt hơn và nguồn gốc rõ ràng hơn. Mỗi đơn hàng đi qua cùng một quy trình.
              </p>
            </div>
            <ol className="grid gap-px overflow-hidden rounded-lg bg-white/15 sm:grid-cols-2 lg:col-span-8">
              {journey.map((s) => (
                <li key={s.time} className="bg-leaf p-7">
                  <span className="display text-4xl font-bold text-turmeric tabular-nums">{s.time}</span>
                  <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-mist/80">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ============ SẢN PHẨM NỔI BẬT ============ */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="display text-[clamp(2rem,4vw,3.2rem)] font-extrabold text-leaf">Sản phẩm nổi bật</h2>
            <p className="mt-3 text-muted">Giá tham khảo, cập nhật theo mùa vụ. Khách sỉ vui lòng liên hệ để nhận bảng giá riêng.</p>
          </div>
          <Link href="/san-pham" className="inline-flex items-center gap-1 font-semibold text-leaf underline-offset-4 hover:underline">
            Xem tất cả <ArrowUpRight size={18} aria-hidden />
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {(featured.length ? featured : latest).map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      {/* ============ DOANH NGHIỆP ============ */}
      <section className="bg-mist">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-24">
          <div className="relative aspect-[1000/486] lg:aspect-[4/3] overflow-hidden rounded-lg">
            <Image src="/company/khu-so-che.jpg" alt="Khu vực sơ chế của Thiên Hưng Thịnh" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="display text-[clamp(2rem,4vw,3.2rem)] font-extrabold text-leaf">Nguyên liệu cho suất ăn công nghiệp</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-muted">
              Bếp ăn công ty, nhà máy, xí nghiệp chế biến và nhà hàng tại Đồng Nai nhận hàng từ Thiên Hưng Thịnh mỗi ngày. Bạn có một đầu mối duy nhất
              cho cả rau, thịt và cá.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                ["Giá bán buôn", "Bảng giá sỉ giúp bếp chủ động thực đơn và chi phí."],
                ["Giao sớm theo ca", "Bếp kịp sơ chế cho bữa trưa của công nhân."],
                ["Hồ sơ an toàn thực phẩm", "Chứng nhận HACCP, bảo hiểm trách nhiệm sản phẩm, hóa đơn VAT."],
                ["Công nợ linh hoạt", "Thanh toán theo tuần hoặc theo tháng."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-4 border-b border-line pb-4">
                  <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-turmeric" aria-hidden />
                  <span>
                    <span className="font-semibold">{t}.</span> <span className="text-muted">{d}</span>
                  </span>
                </li>
              ))}
            </ul>
            <Link href="/dich-vu" className="mt-9 inline-flex h-13 items-center rounded-full bg-leaf px-7 font-semibold text-rice hover:bg-leaf-soft">
              Xem dịch vụ doanh nghiệp
            </Link>
          </div>
        </div>
      </section>

      {/* ============ CHỨNG NHẬN ============ */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="display text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold text-leaf">Kiểm soát bởi tiêu chuẩn, không bởi lời hứa</h2>
            <Link href="/chung-nhan" className="mt-5 inline-flex items-center gap-1 font-semibold text-leaf underline-offset-4 hover:underline">
              Xem giấy chứng nhận <ArrowUpRight size={18} aria-hidden />
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-8">
            {certifications.map((c) => (
              <li key={c.code}>
                <CertBadge c={c} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ BÀI VIẾT ============ */}
      {posts.length > 0 && (
        <section className="border-t border-line">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="display text-[clamp(2rem,4vw,3.2rem)] font-extrabold text-leaf">Từ bếp và từ vườn</h2>
              <Link href="/bai-viet" className="inline-flex items-center gap-1 font-semibold text-leaf underline-offset-4 hover:underline">
                Tất cả bài viết <ArrowUpRight size={18} aria-hidden />
              </Link>
            </div>
            <div className="mt-10 grid gap-10 md:grid-cols-3">
              {posts.map((p) => (
                <article key={p.id}>
                  <Link href={`/bai-viet/${p.slug}`} className="group block">
                    <div className="relative aspect-[3/2] overflow-hidden rounded-lg bg-mist">
                      {p.cover && <Image src={p.cover} alt={p.title} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />}
                    </div>
                    <p className="mt-4 text-sm text-muted">
                      {p.category}, {dateVi(p.publishedAt)}
                    </p>
                    <h3 className="mt-1.5 text-xl leading-snug font-semibold group-hover:text-leaf">{p.title}</h3>
                    <p className="mt-2 line-clamp-2 text-muted">{p.excerpt}</p>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ LIÊN HỆ NHANH ============ */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-lg bg-turmeric px-7 py-12 sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div>
            <h2 className="display text-[clamp(1.9rem,3.6vw,2.8rem)] font-extrabold text-night">Đặt hàng qua điện thoại hoặc Zalo</h2>
            <p className="mt-3 max-w-xl text-night/75">Hotline {site.phone} hoặc {site.phone2}. Gửi danh sách hàng cần mua, chúng tôi báo giá và giao trong ngày.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
            <a href={telHref} className="inline-flex h-14 items-center gap-2 rounded-full bg-night px-7 font-semibold text-rice hover:bg-leaf">
              <Phone size={19} aria-hidden /> {site.phone}
            </a>
            <a href={zaloHref} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center gap-2 rounded-full bg-white px-7 font-semibold text-[#0068ff]">
              <ZaloIcon size={24} /> Nhắn Zalo
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
