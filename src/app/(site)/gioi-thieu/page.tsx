import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/ui/PageIntro";
import { site, ogBase } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "Giới thiệu Công ty TNHH MTV Thực phẩm Thiên Hưng Thịnh" },
  description: "Công ty TNHH MTV Thực phẩm Thiên Hưng Thịnh: hơn 10 năm phân phối thực phẩm tươi sống tại Biên Hòa, Đồng Nai, khu sơ chế riêng theo quy trình HACCP.",
  alternates: { canonical: "/gioi-thieu" },
  openGraph: { ...ogBase, url: "/gioi-thieu", title: "Giới thiệu Công ty Thực phẩm Thiên Hưng Thịnh", description: "Công ty TNHH MTV Thực phẩm Thiên Hưng Thịnh: hơn 10 năm phân phối thực phẩm tươi sống tại Biên Hòa, Đồng Nai, khu sơ chế riêng theo quy trình HACCP." },
};

const mission = [
  "Cung cấp nguồn thực phẩm tươi sạch, đáp ứng chất lượng dinh dưỡng và an toàn cho sức khỏe đến tay người tiêu dùng.",
  "Cung cấp giá bán buôn cho khách hàng mua sỉ, lẻ và đặc biệt cho các công ty, xí nghiệp chế biến thực phẩm.",
  "Cung cấp hàng hóa đúng nguồn gốc, xuất xứ: rau củ quả, trái cây, hải sản tươi sống, thịt, cá và đặc sản có thương hiệu của Việt Nam.",
];

const values = ["Tầm nhìn và chiến lược", "Quản lý nhân sự", "Văn hóa tổ chức", "Hiệu suất và năng suất", "Chính trực", "Đối tác tin cậy", "Phát triển"];

const facilities = [
  { src: "/company/khu-so-che.jpg", title: "Khu vực sơ chế", text: "Bàn inox, khu rửa và phân loại riêng cho rau củ, thịt và hải sản." },
  { src: "/company/xe-van-chuyen.jpg", title: "Đội xe vận chuyển", text: "Xe tải mang thương hiệu Thiên Hưng Thịnh giao hàng mỗi ngày." },
  { src: "/company/van-phong.jpg", title: "Văn phòng công ty", text: "Tiếp nhận đơn hàng, chăm sóc khách hàng và điều phối giao nhận." },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        title="Thực phẩm vì sức khỏe"
        lead={`Từ năm 2012, ${site.legalName} phân phối thực phẩm tươi sống và cung cấp nguyên liệu cho suất ăn công nghiệp tại Biên Hòa, Đồng Nai.`}
        crumbs={[{ label: "Giới thiệu" }]}
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-12 lg:py-24">
        <div className="relative aspect-[700/748] overflow-hidden rounded-lg lg:col-span-5">
          <Image src="/company/tru-so.jpg" alt="Trụ sở Công ty Thiên Hưng Thịnh tại Phường Long Bình, Biên Hòa" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-4">
          <h2 className="display text-[clamp(2rem,4vw,3rem)] font-extrabold text-leaf">Chúng tôi là ai</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/85">
            <p>
              {site.legalName} là nhà phân phối rau củ quả, trái cây, hải sản tươi sống, thịt, cá, suất ăn công nghiệp và các đặc sản có
              thương hiệu của các vùng miền Việt Nam.
            </p>
            <p>
              Dựa trên thế mạnh là người bản địa tại vùng có nhiều nông sản, thủy hải sản đặc sản, chúng tôi liên kết chặt chẽ với các nhà
              vườn để cung cấp cho khách hàng giá tốt nhất và đúng nguồn gốc xuất xứ.
            </p>
            <p>
              Thiên Hưng Thịnh chỉ bán thực phẩm có thương hiệu của Việt Nam và không bán hoa quả xuất xứ Trung Quốc, đúng với tiêu chí:
              rau củ quả đồng hành cùng sức khỏe Việt.
            </p>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-3">
            <div>
              <dt className="text-sm text-muted">Thành lập</dt>
              <dd className="display mt-1 text-3xl font-extrabold text-leaf">2012</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Mã số doanh nghiệp</dt>
              <dd className="display mt-1 text-3xl font-extrabold text-leaf">{site.taxCode}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Hệ thống quản lý</dt>
              <dd className="display mt-1 text-3xl font-extrabold text-leaf">HACCP</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="bg-leaf text-rice">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="display text-[clamp(2rem,4vw,3rem)] font-extrabold">Sứ mệnh</h2>
            <ul className="mt-8 space-y-6">
              {mission.map((m) => (
                <li key={m} className="border-t-2 border-turmeric pt-5 text-lg leading-relaxed text-mist/90">
                  {m}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <h2 className="display text-[clamp(2rem,4vw,3rem)] font-extrabold">Tầm nhìn</h2>
            <p className="mt-8 text-lg leading-relaxed text-mist/90">
              Mở rộng và phát triển thị trường, phát triển kênh thương mại điện tử và chuỗi cửa hàng.
            </p>
            <p className="display mt-14 text-3xl font-bold text-turmeric">{site.slogan}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <h2 className="display text-[clamp(2rem,4vw,3rem)] font-extrabold text-leaf lg:col-span-4">Giá trị cốt lõi</h2>
          <ul className="flex flex-wrap gap-3 lg:col-span-8">
            {values.map((v) => (
              <li key={v} className="rounded-full bg-mist px-5 py-3 text-lg font-medium text-leaf">
                {v}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="display text-[clamp(2rem,4vw,3rem)] font-extrabold text-leaf">Cơ sở vật chất</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {facilities.map((f) => (
              <figure key={f.src}>
                <div className="relative aspect-[1000/486] overflow-hidden rounded-lg bg-mist">
                  <Image src={f.src} alt={f.title} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-4">
                  <span className="block text-lg font-semibold">{f.title}</span>
                  <span className="mt-1 block text-muted">{f.text}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image src="/company/hoat-dong-02.jpg" alt="Tập thể nhân viên Thiên Hưng Thịnh" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="display text-[clamp(2rem,4vw,3rem)] font-extrabold text-leaf">Đội ngũ Thiên Hưng Thịnh</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
              Đội ngũ thu mua, sơ chế, giao nhận và chăm sóc khách hàng làm việc mỗi ngày để bữa ăn của bạn và người lao động luôn tươi ngon, an
              toàn.
            </p>
            <Link href="/lien-he" className="mt-8 inline-flex h-13 items-center rounded-full bg-leaf px-7 font-semibold text-rice hover:bg-leaf-soft">
              Liên hệ hợp tác
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
