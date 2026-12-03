import type { Metadata } from "next";
import Image from "@/components/ui/Img";
import Link from "next/link";
import { PageIntro } from "@/components/ui/PageIntro";
import { img, photos } from "@/db/seed-data";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description: "Câu chuyện, cách làm việc và đội ngũ của Thiên Hưng Thịnh.",
};

const milestones = [
  { year: "2014", text: "Bắt đầu từ một sạp rau ở chợ Tân Mỹ, Quận 7, bán rau Đà Lạt chở về mỗi đêm." },
  { year: "2017", text: "Ký hợp đồng bao tiêu với hợp tác xã đầu tiên tại Đơn Dương, Lâm Đồng." },
  { year: "2019", text: "Mở xưởng sơ chế và kho lạnh 400m², bắt đầu cung cấp cho nhà hàng." },
  { year: "2022", text: "Bổ sung quầy thịt và cá, đạt chứng nhận HACCP cho xưởng pha lóc." },
  { year: "2025", text: "Phục vụ hơn 120 bếp ăn doanh nghiệp và ra mắt đặt hàng trực tuyến cho gia đình." },
];

const values = [
  { title: "Tươi là trong ngày", text: "Hàng nhận buổi sáng là hàng thu hoạch buổi sáng. Chúng tôi không trữ rau qua đêm để bán." },
  { title: "Nói rõ nguồn gốc", text: "Mỗi lô hàng có tem ghi vùng trồng, ngày thu hoạch và người chịu trách nhiệm kiểm tra." },
  { title: "Công bằng với người trồng", text: "Giá thu mua được chốt trước mỗi vụ, giúp nông dân yên tâm canh tác sạch." },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        title="Từ một sạp rau ở chợ Tân Mỹ"
        lead="Thiên Hưng Thịnh lớn lên cùng những gian bếp Sài Gòn. Mười năm qua, việc chúng tôi làm vẫn vậy: mang thực phẩm vừa thu hoạch đến bếp nhanh nhất có thể."
        crumbs={[{ label: "Giới thiệu" }]}
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-12 lg:py-24">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg lg:col-span-5">
          <Image src={img(photos.field, 1200)} alt="Vùng trồng rau ở Lâm Đồng" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-8">
          <h2 className="display text-[clamp(2rem,4vw,3rem)] font-extrabold text-leaf">Chúng tôi là ai</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/85">
            <p>
              Thiên Hưng Thịnh là nhà cung cấp thực phẩm tươi sống tại TP. Hồ Chí Minh, chuyên rau củ quả, trái cây, thịt và cá. Chúng
              tôi làm việc trực tiếp với hợp tác xã ở Lâm Đồng, nhà vườn ở Củ Chi và miền Tây, trang trại chăn nuôi ở Đồng Nai,
              Tây Ninh và cảng cá Vũng Tàu.
            </p>
            <p>
              Mỗi đêm, đội thu mua có mặt tại vùng trồng và cảng. Đến sáng, hàng đã được sơ chế, kiểm tra và giữ lạnh tại xưởng ở
              Quận 7, sẵn sàng giao cho gia đình, nhà hàng, khách sạn và bếp ăn tập thể.
            </p>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
            {[
              ["38", "vùng trồng và trang trại đối tác"],
              ["120+", "bếp ăn doanh nghiệp"],
              ["2.400", "đơn gia đình mỗi tháng"],
              ["400m²", "xưởng sơ chế và kho lạnh"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="display text-4xl font-extrabold text-leaf">{n}</dd>
                <dd className="mt-1 text-sm text-muted">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-leaf text-rice">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="display text-[clamp(2rem,4vw,3rem)] font-extrabold">Ba điều chúng tôi giữ</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="border-t-2 border-turmeric pt-6">
                <h3 className="text-xl font-semibold">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-mist/85">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <h2 className="display text-[clamp(2rem,4vw,3rem)] font-extrabold text-leaf lg:col-span-4">Chặng đường</h2>
          <ol className="relative lg:col-span-8">
            {milestones.map((m) => (
              <li key={m.year} className="grid grid-cols-[5.5rem_1fr] gap-6 border-b border-line py-6 first:pt-0 sm:grid-cols-[7rem_1fr]">
                <span className="display text-3xl font-bold text-turmeric-deep tabular-nums">{m.year}</span>
                <p className="text-lg leading-relaxed">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 lg:grid-cols-2">
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
            <Image src={img(photos.coldStore, 1200)} alt="Kho lạnh bảo quản thực phẩm" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="display text-[clamp(2rem,4vw,3rem)] font-extrabold text-leaf">Ghé thăm xưởng của chúng tôi</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
              Khách hàng doanh nghiệp có thể đặt lịch tham quan xưởng sơ chế và kho lạnh vào sáng thứ Ba và thứ Năm hằng tuần.
            </p>
            <Link href="/lien-he" className="mt-8 inline-flex h-13 items-center rounded-full bg-leaf px-7 font-semibold text-rice hover:bg-leaf-soft">
              Đặt lịch tham quan
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
