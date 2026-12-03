import Image from "@/components/ui/Img";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowUpRight, Phone } from "lucide-react";
import { MarketBoard } from "@/components/home/MarketBoard";
import { ProductCard } from "@/components/product/ProductCard";
import { CertBadge, certifications } from "@/components/certs/Certs";
import { ZaloIcon } from "@/components/layout/FloatingContact";
import { categories, site, telHref, zaloHref } from "@/config/site";
import { img, photos } from "@/db/seed-data";
import { dateVi } from "@/lib/format";
import { listPosts, listProducts } from "@/lib/queries";

const categoryPhotos: Record<string, string> = {
  "rau-cu-qua": photos.vegPile,
  "trai-cay": photos.fruits,
  thit: photos.meatBoard,
  "ca-hai-san": photos.seafoodIce,
};

const categoryNotes: Record<string, string> = {
  "rau-cu-qua": "Hơn 60 loại rau lá, rau gia vị và củ quả từ Lâm Đồng, Củ Chi.",
  "trai-cay": "Trái cây miền Tây chín cây, hái theo đơn.",
  thit: "Heo, bò, gà pha lóc trong đêm tại xưởng đạt HACCP.",
  "ca-hai-san": "Cá, tôm, mực theo chuyến tàu sáng ở Vũng Tàu.",
};

const journey = [
  { time: "04:00", title: "Thu hoạch và đánh bắt", text: "Rau cắt khi còn sương, cá chọn ngay tại cảng, thịt pha lóc trong đêm." },
  { time: "06:30", title: "Sơ chế và kiểm định", text: "Rửa, phân loại, test nhanh dư lượng thuốc bảo vệ thực vật cho từng lô." },
  { time: "08:00", title: "Vào kho lạnh 0–4°C", text: "Đóng gói, dán tem truy xuất nguồn gốc, giữ lạnh cho đến khi lên xe." },
  { time: "10:00", title: "Giao đến bếp của bạn", text: "Xe lạnh giao trong 2 giờ nội thành. Không ưng ý, đổi ngay trong ngày." },
];

export default async function HomePage() {
  await connection();
  const [featured, latest, posts] = await Promise.all([
    listProducts({ featured: true, limit: 8 }),
    listProducts({ limit: 6 }),
    listPosts(3),
  ]);
  const boardItems = (featured.length >= 5 ? featured : latest).slice(0, 6);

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
              Thiên Hưng Thịnh thu mua mỗi sáng từ vùng trồng và cảng cá đối tác, sơ chế, giữ lạnh và giao tận nơi cho gia
              đình, nhà hàng và bếp ăn tập thể tại TP.HCM.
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
                <dt className="text-muted">Giao nội thành</dt>
                <dd className="mt-1 text-base font-semibold">Trong 2 giờ</dd>
              </div>
              <div>
                <dt className="text-muted">Miễn phí giao từ</dt>
                <dd className="mt-1 text-base font-semibold">500.000₫</dd>
              </div>
              <div>
                <dt className="text-muted">Đổi trả</dt>
                <dd className="mt-1 text-base font-semibold">Ngay trong ngày</dd>
              </div>
            </dl>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg sm:aspect-[5/4] lg:ml-10 lg:aspect-[4/5]">
              <Image src={img(photos.marketStall, 1400)} alt="Quầy rau củ quả tươi buổi sáng" fill priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="relative z-10 -mt-24 px-0 sm:px-8 lg:absolute lg:bottom-[-2.5rem] lg:left-[-3rem] lg:mt-0 lg:w-[25rem] lg:px-0">
              <MarketBoard items={boardItems} />
            </div>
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
                alt=""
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
              <h2 className="display text-[clamp(2rem,4vw,3.2rem)] font-extrabold">Sáu tiếng từ vườn đến bếp</h2>
              <p className="mt-5 max-w-sm leading-relaxed text-mist/85">
                Không qua chợ đầu mối, không trữ qua đêm. Mỗi đơn hàng đi theo một lịch trình cố định mỗi sáng.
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
            <h2 className="display text-[clamp(2rem,4vw,3.2rem)] font-extrabold text-leaf">Được đặt nhiều tuần này</h2>
            <p className="mt-3 text-muted">Giá đã gồm sơ chế cơ bản. Đặt trước 9 giờ để nhận trong buổi sáng.</p>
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
          <div className="relative aspect-[5/4] overflow-hidden rounded-lg">
            <Image src={img(photos.kitchenTeam, 1200)} alt="Bếp nhà hàng đang chuẩn bị món" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="display text-[clamp(2rem,4vw,3.2rem)] font-extrabold text-leaf">Nguồn hàng ổn định cho nhà hàng và bếp ăn</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-muted">
              Hơn 120 nhà hàng, trường học và khu công nghiệp nhận hàng từ Thiên Hưng Thịnh mỗi sáng. Bạn có một đầu mối duy nhất
              cho cả rau, thịt và cá.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                ["Bảng giá theo tuần", "Chủ động lên thực đơn và cân đối chi phí."],
                ["Giao trước 6 giờ 30", "Bếp kịp sơ chế cho ca trưa."],
                ["Hồ sơ an toàn thực phẩm", "Phiếu kiểm dịch, hóa đơn VAT, truy xuất theo lô."],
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
                      {p.cover && <Image src={p.cover} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />}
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
            <p className="mt-3 max-w-xl text-night/75">Nhân viên tư vấn trực từ 5 giờ sáng. Gửi danh sách, chúng tôi báo giá và giao ngay.</p>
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
