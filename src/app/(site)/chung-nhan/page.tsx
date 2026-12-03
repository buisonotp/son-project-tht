import type { Metadata } from "next";
import Link from "next/link";
import { FileText } from "lucide-react";
import { PageIntro } from "@/components/ui/PageIntro";
import { certifications } from "@/components/certs/Certs";

export const metadata: Metadata = {
  title: "Chứng nhận",
  description: "Các chứng nhận an toàn thực phẩm và tiêu chuẩn chất lượng của Thiên Hưng Thịnh.",
};

const checks = [
  { title: "Test nhanh dư lượng thuốc BVTV", text: "Lấy mẫu ngẫu nhiên mỗi lô rau trước khi nhập kho." },
  { title: "Kiểm dịch thú y", text: "Thịt có giấy kiểm dịch và tem truy xuất từ cơ sở giết mổ." },
  { title: "Nhật ký nhiệt độ kho lạnh", text: "Ghi tự động mỗi 15 phút, lưu trữ 12 tháng." },
  { title: "Gửi mẫu kiểm nghiệm định kỳ", text: "Mẫu đại diện gửi phòng thí nghiệm độc lập mỗi quý." },
];

export default function CertificatesPage() {
  return (
    <>
      <PageIntro
        title="Chứng nhận và kiểm soát chất lượng"
        lead="Các chứng nhận dưới đây được đánh giá lại định kỳ. Bạn có thể yêu cầu bản sao có đóng dấu khi ký hợp đồng cung cấp."
        crumbs={[{ label: "Chứng nhận" }]}
      />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <ul className="grid gap-6 md:grid-cols-2">
          {certifications.map((c) => (
            <li key={c.code} className="grid grid-cols-[7.5rem_1fr] gap-6 rounded-lg border border-line bg-white p-6 sm:grid-cols-[9rem_1fr] sm:p-8">
              <div className="flex aspect-square flex-col items-center justify-center rounded-full border-2 border-dashed border-leaf/40 text-center">
                <span className="display text-2xl font-extrabold text-leaf sm:text-[1.7rem]">{c.code}</span>
              </div>
              <div>
                <h2 className="text-xl leading-snug font-semibold">{c.name}</h2>
                <dl className="mt-4 space-y-2 text-[0.95rem]">
                  <div>
                    <dt className="inline text-muted">Phạm vi: </dt>
                    <dd className="inline">{c.scope}</dd>
                  </div>
                  <div>
                    <dt className="inline text-muted">Đơn vị cấp: </dt>
                    <dd className="inline">{c.issuer}</dd>
                  </div>
                  <div>
                    <dt className="inline text-muted">Số hiệu: </dt>
                    <dd className="inline tabular-nums">{c.number}</dd>
                  </div>
                  <div>
                    <dt className="inline text-muted">Hiệu lực đến: </dt>
                    <dd className="inline">{c.validUntil}</dd>
                  </div>
                </dl>
                {c.file ? (
                  <a href={c.file} target="_blank" className="mt-5 inline-flex items-center gap-2 font-semibold text-leaf underline-offset-4 hover:underline">
                    <FileText size={18} aria-hidden /> Xem bản scan
                  </a>
                ) : (
                  <p className="mt-5 text-sm text-muted">Bản scan đang được cập nhật.</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-mist">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="display text-[clamp(2rem,4vw,3rem)] font-extrabold text-leaf">Kiểm tra hằng ngày</h2>
            <p className="mt-4 leading-relaxed text-muted">Chứng nhận là nền tảng. Việc kiểm tra mỗi ngày mới là điều giữ cho từng lô hàng an toàn.</p>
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
        <p className="text-lg">Cần hồ sơ năng lực hoặc bản sao chứng nhận cho đấu thầu?</p>
        <Link href="/lien-he?chu-de=ho-so" className="mt-5 inline-flex h-13 items-center rounded-full bg-leaf px-7 font-semibold text-rice hover:bg-leaf-soft">
          Yêu cầu hồ sơ năng lực
        </Link>
      </section>
    </>
  );
}
