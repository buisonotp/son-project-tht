import type { Metadata } from "next";
import Image from "@/components/ui/Img";
import Link from "next/link";
import { Phone } from "lucide-react";
import { PageIntro } from "@/components/ui/PageIntro";
import { img, photos } from "@/db/seed-data";
import { site, telHref, ogBase } from "@/config/site";

export const metadata: Metadata = {
  title: "Cung cấp thực phẩm cho bếp ăn công nghiệp Đồng Nai",
  description: "Cung cấp thực phẩm tươi sống cho suất ăn công nghiệp, bếp ăn khu công nghiệp, nhà hàng và gia đình tại Biên Hòa, Đồng Nai. Giao bằng xe công ty trong ngày.",
  alternates: { canonical: "/dich-vu" },
  openGraph: { ...ogBase, url: "/dich-vu", title: "Cung cấp thực phẩm cho bếp ăn công nghiệp Đồng Nai", description: "Cung cấp thực phẩm tươi sống cho suất ăn công nghiệp, bếp ăn khu công nghiệp, nhà hàng và gia đình tại Biên Hòa, Đồng Nai. Giao bằng xe công ty trong ngày." },
};

const services = [
  {
    title: "Thực phẩm cho suất ăn công nghiệp",
    photo: "/company/khu-so-che.jpg",
    text: "Cung cấp rau củ, thịt, cá, hải sản số lượng lớn cho bếp ăn công ty, nhà máy và khu công nghiệp tại Biên Hòa và các vùng lân cận.",
    points: ["Giao theo ca, đúng giờ bếp cần", "Sơ chế theo yêu cầu của bếp", "Có chứng nhận HACCP và bảo hiểm trách nhiệm sản phẩm"],
  },
  {
    title: "Phân phối sỉ cho doanh nghiệp",
    photo: img(photos.vegPile, 1200),
    text: "Giá bán buôn cho nhà hàng, bếp ăn tập thể và các công ty, xí nghiệp chế biến thực phẩm.",
    points: ["Bảng giá sỉ theo mùa vụ", "Hàng đúng nguồn gốc xuất xứ", "Hóa đơn VAT đầy đủ"],
  },
  {
    title: "Giao hàng tận nơi",
    photo: "/company/xe-van-chuyen.jpg",
    text: "Đội xe tải của công ty giao hàng trong ngày. Khách lẻ đặt qua website, điện thoại hoặc Zalo.",
    points: ["Đặt hàng online hoặc qua Zalo", "Thanh toán khi nhận hàng hoặc chuyển khoản", "Giao trong ngày"],
  },
  {
    title: "Đặc sản vùng miền",
    photo: img(photos.fruits, 1200),
    text: "Trái cây và đặc sản có thương hiệu của các vùng miền Việt Nam. Không bán hoa quả xuất xứ Trung Quốc.",
    points: ["Trái cây Việt theo mùa", "Đặc sản có thương hiệu", "Đóng gói làm quà theo yêu cầu"],
  },
];

const process = [
  { title: "Gửi nhu cầu", text: "Cho chúng tôi biết loại hàng, số lượng ước tính và khung giờ nhận." },
  { title: "Nhận báo giá", text: "Báo giá sỉ chi tiết, kèm mẫu hàng nếu bạn cần kiểm tra trước." },
  { title: "Giao hàng thử", text: "Bếp đánh giá chất lượng và độ đúng giờ trước khi ký hợp đồng." },
  { title: "Ký hợp đồng và vận hành", text: "Có nhân viên phụ trách riêng, đặt hàng qua Zalo nhóm hoặc bảng tính chung." },
];

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        title="Một đầu mối cho cả rau, thịt và cá"
        lead="Từ bữa cơm gia đình đến bếp ăn công nghiệp hàng nghìn suất, Thiên Hưng Thịnh có cách phục vụ phù hợp cho từng khách hàng."
        crumbs={[{ label: "Dịch vụ" }]}
      />

      <section className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <div className="space-y-16 lg:space-y-24">
          {services.map((s, i) => (
            <article key={s.title} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className={`relative aspect-[16/11] overflow-hidden rounded-lg lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                <Image src={s.photo} alt={s.title} fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" />
              </div>
              <div className="lg:col-span-5">
                <h2 className="display text-[clamp(1.9rem,3.4vw,2.7rem)] font-extrabold text-leaf">{s.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">{s.text}</p>
                <ul className="mt-6 space-y-3">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-3">
                      <span className="h-2.5 w-2.5 rounded-full bg-turmeric" aria-hidden />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-night text-rice">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="display max-w-2xl text-[clamp(2rem,4vw,3rem)] font-extrabold">Bắt đầu hợp tác trong một tuần</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <li key={p.title} className="border-t border-white/20 pt-6">
                <span className="display text-5xl font-bold text-turmeric">{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-mist/75">{p.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14 flex flex-wrap gap-3">
            <Link href="/lien-he?chu-de=bao-gia" className="inline-flex h-14 items-center rounded-full bg-turmeric px-8 font-semibold text-night hover:bg-rice">
              Yêu cầu báo giá
            </Link>
            <a href={telHref} className="inline-flex h-14 items-center gap-2 rounded-full border-2 border-white/30 px-7 font-semibold hover:border-turmeric">
              <Phone size={18} aria-hidden /> {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
