import type { Metadata } from "next";
import { ogBase } from "@/config/site";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/ui/PageIntro";
import { certifications } from "@/components/certs/Certs";

export const metadata: Metadata = {
  title: "Chứng nhận HACCP & an toàn thực phẩm",
  description: "Chứng nhận HACCP (TCVN 5603:2008) do IQS cấp, bảo hiểm trách nhiệm sản phẩm và giấy đăng ký doanh nghiệp số 3602798416 của Thiên Hưng Thịnh.",
  alternates: { canonical: "/chung-nhan" },
  openGraph: { ...ogBase, url: "/chung-nhan", title: "Chứng nhận HACCP & an toàn thực phẩm", description: "Chứng nhận HACCP (TCVN 5603:2008) do IQS cấp, bảo hiểm trách nhiệm sản phẩm và giấy đăng ký doanh nghiệp số 3602798416 của Thiên Hưng Thịnh." },
};

const checks = [
  { title: "Kiểm soát nguồn hàng", text: "Chỉ nhập hàng có nguồn gốc rõ ràng từ nhà vườn và cơ sở liên kết. Không kinh doanh trái cây xuất xứ Trung Quốc." },
  { title: "Thịt qua kiểm dịch", text: "Không mua bán thịt gia súc, gia cầm chưa qua kiểm dịch hợp pháp." },
  { title: "Khu sơ chế riêng", text: "Hàng được phân loại, sơ chế tại khu vực sơ chế của công ty trước khi giao." },
  { title: "Xe vận chuyển chuyên dụng", text: "Đội xe tải của công ty giao hàng đến bếp ăn và khách hàng mỗi ngày." },
];

export default function CertificatesPage() {
  return (
    <>
      <PageIntro
        title="Chứng nhận và kiểm soát chất lượng"
        lead="Thiên Hưng Thịnh vận hành theo hệ thống HACCP và có bảo hiểm trách nhiệm sản phẩm cho hoạt động cung cấp thực phẩm. Bấm vào từng giấy để xem bản scan."
        crumbs={[{ label: "Chứng nhận" }]}
      />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <ul className="space-y-8">
          {certifications.map((c) => (
            <li key={c.number} className="grid gap-6 rounded-lg border border-line bg-white p-6 sm:p-8 md:grid-cols-[13rem_1fr] md:gap-10">
              {c.file ? (
                <a href={c.file} target="_blank" className="group relative block aspect-[1/1.41] overflow-hidden rounded-md bg-mist ring-1 ring-line" aria-label={`Xem bản scan ${c.name}`}>
                  <Image src={c.file} alt={`Bản scan ${c.name}`} fill sizes="208px" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
                </a>
              ) : (
                <div className="flex aspect-[1/1.41] flex-col items-center justify-center rounded-md border-2 border-dashed border-leaf/40 p-4 text-center">
                  <span className="display text-3xl font-extrabold text-leaf">{c.code}</span>
                  <span className="mt-1 text-sm text-muted">{c.short}</span>
                </div>
              )}
              <div>
                <p className="display text-3xl font-extrabold text-leaf">{c.code}</p>
                <h2 className="mt-2 text-xl leading-snug font-semibold">{c.name}</h2>
                <dl className="mt-5 space-y-2 text-[0.98rem]">
                  {[
                    ["Phạm vi", c.scope],
                    ["Đơn vị cấp", c.issuer],
                    ["Số hiệu", c.number],
                    ["Hiệu lực", c.valid],
                  ].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[7rem_1fr] gap-3">
                      <dt className="text-muted">{k}</dt>
                      <dd className="tabular-nums">{v}</dd>
                    </div>
                  ))}
                </dl>
                {c.file && (
                  <a href={c.file} target="_blank" className="mt-6 inline-flex font-semibold text-leaf underline underline-offset-4">
                    Xem bản scan
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-mist">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="display text-[clamp(2rem,4vw,3rem)] font-extrabold text-leaf">Cam kết mỗi ngày</h2>
            <p className="mt-4 leading-relaxed text-muted">Chứng nhận là nền tảng. Việc kiểm soát từng chuyến hàng mới là điều giữ cho bữa ăn an toàn.</p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-lg bg-line sm:grid-cols-2 lg:col-span-8">
            {checks.map((c) => (
              <li key={c.title} className="bg-rice p-7">
                <h3 className="text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-muted">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 text-center">
        <p className="text-lg">Cần hồ sơ năng lực hoặc bản sao chứng nhận cho đấu thầu suất ăn?</p>
        <Link href="/lien-he?chu-de=ho-so" className="mt-5 inline-flex h-13 items-center rounded-full bg-leaf px-7 font-semibold text-rice hover:bg-leaf-soft">
          Yêu cầu hồ sơ năng lực
        </Link>
      </section>
    </>
  );
}
