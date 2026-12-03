import type { Metadata } from "next";
import Image from "@/components/ui/Img";
import Link from "next/link";
import { Phone } from "lucide-react";
import { PageIntro } from "@/components/ui/PageIntro";
import { img, photos } from "@/db/seed-data";
import { site, telHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Dịch vụ",
  description: "Cung cấp thực phẩm tươi cho gia đình, nhà hàng, khách sạn, trường học và bếp ăn công nghiệp.",
};

const services = [
  {
    title: "Giao hàng cho gia đình",
    photo: photos.vegWhite,
    text: "Đặt trên website, qua điện thoại hoặc Zalo. Giao trong 2 giờ nội thành, miễn phí từ 500.000₫.",
    points: ["Giỏ rau củ theo tuần", "Sơ chế sẵn theo yêu cầu", "Thanh toán khi nhận hàng"],
  },
  {
    title: "Nhà hàng và khách sạn",
    photo: photos.salmonSeared,
    text: "Nguồn hàng ổn định cho bếp chuyên nghiệp, quy cách cắt theo tiêu chuẩn của từng bếp trưởng.",
    points: ["Pha lóc theo quy cách riêng", "Giao trước giờ mở bếp", "Bảng giá cố định theo tuần"],
  },
  {
    title: "Trường học và bếp ăn công nghiệp",
    photo: photos.kitchenTeam,
    text: "Cung cấp số lượng lớn kèm đầy đủ hồ sơ an toàn thực phẩm theo quy định.",
    points: ["Giao trước 6 giờ 30 sáng", "Phiếu kiểm dịch, mẫu lưu", "Hóa đơn VAT, công nợ theo tháng"],
  },
  {
    title: "Quà tặng và giỏ trái cây",
    photo: photos.fruits,
    text: "Giỏ trái cây, giỏ quà Tết, quà tặng đối tác với thiệp và đóng gói theo yêu cầu.",
    points: ["Thiết kế giỏ theo ngân sách", "Giao đúng giờ hẹn", "In logo doanh nghiệp"],
  },
];

const process = [
  { title: "Gửi nhu cầu", text: "Cho chúng tôi biết loại hàng, số lượng ước tính và khung giờ nhận." },
  { title: "Nhận báo giá trong 24 giờ", text: "Báo giá chi tiết theo tuần, kèm mẫu hàng nếu bạn cần kiểm tra trước." },
  { title: "Giao thử 1 tuần", text: "Chạy thử để bếp đánh giá chất lượng và độ đúng giờ trước khi ký hợp đồng." },
  { title: "Ký hợp đồng và vận hành", text: "Có nhân viên phụ trách riêng, đặt hàng qua Zalo nhóm hoặc bảng tính chung." },
];

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        title="Một đầu mối cho cả rau, thịt và cá"
        lead="Từ bữa cơm gia đình đến bếp ăn ba nghìn suất mỗi ngày, Thiên Hưng Thịnh có quy trình phù hợp cho từng loại khách hàng."
        crumbs={[{ label: "Dịch vụ" }]}
      />

      <section className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <div className="space-y-16 lg:space-y-24">
          {services.map((s, i) => (
            <article key={s.title} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className={`relative aspect-[16/11] overflow-hidden rounded-lg lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                <Image src={img(s.photo, 1200)} alt="" fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" />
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
