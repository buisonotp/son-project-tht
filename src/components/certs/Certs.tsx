/**
 * Giấy tờ, chứng nhận lấy từ website cũ (ảnh scan trong /public/certs).
 * Khi gia hạn chứng nhận, cập nhật số hiệu, ngày hiệu lực và thay file scan.
 */
export type Cert = {
  code: string;
  short: string;
  name: string;
  scope: string;
  issuer: string;
  number: string;
  valid: string;
  file?: string;
};

export const certifications: Cert[] = [
  {
    code: "HACCP",
    short: "TCVN 5603:2008",
    name: "Hệ thống Phân tích mối nguy và Điểm kiểm soát tới hạn (HACCP – TCVN 5603:2008, CXC 1-1969 Rev 5:2020)",
    scope: "Cung cấp thực phẩm rau, củ quả, thịt, thủy hải sản",
    issuer: "IQS Certification Co., Ltd",
    number: "IQS1509-HA-22",
    valid: "15/09/2022 – 15/09/2025",
    file: "/certs/iqs.jpg",
  },
  {
    code: "Bảo hiểm",
    short: "Trách nhiệm sản phẩm",
    name: "Giấy chứng nhận bảo hiểm trách nhiệm sản phẩm (cung cấp thực phẩm)",
    scope: "Mua bán rau, củ, quả, thực phẩm tươi sống, thực phẩm công nghệ, gia vị; cung cấp suất ăn công nghiệp",
    issuer: "Công ty Bảo hiểm Xuân Thành Đồng Nai",
    number: "0023/013/013/333/0009",
    valid: "01/01/2023 – 31/12/2024",
    file: "/certs/bao-hiem-trach-nhiem-san-pham.jpg",
  },
  {
    code: "ĐKDN",
    short: "MST 3602798416",
    name: "Giấy chứng nhận đăng ký doanh nghiệp – Công ty TNHH MTV Thực phẩm Thiên Hưng Thịnh",
    scope: "Đăng ký lần đầu ngày 16/04/2012, thay đổi lần thứ 7 ngày 12/06/2023",
    issuer: "Phòng Đăng ký kinh doanh – Sở Kế hoạch và Đầu tư tỉnh Đồng Nai",
    number: "3602798416",
    valid: "Đang hoạt động",
  },
];

export function CertBadge({ c }: { c: Cert }) {
  return (
    <div className="flex aspect-square flex-col items-center justify-center rounded-full border-2 border-dashed border-leaf/40 p-4 text-center">
      <span className="display text-[clamp(1.2rem,2.2vw,1.8rem)] font-extrabold text-leaf">{c.code}</span>
      <span className="mt-1 text-[0.72rem] leading-tight text-muted">{c.short}</span>
    </div>
  );
}
