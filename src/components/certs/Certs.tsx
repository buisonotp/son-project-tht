/** Danh sách chứng nhận (TẠM). Thay số hiệu, đơn vị cấp, ngày hiệu lực và ảnh scan khi có hồ sơ thật. */
export type Cert = {
  code: string;
  name: string;
  scope: string;
  issuer: string;
  number: string;
  validUntil: string;
  file?: string; // đường dẫn ảnh/PDF scan, ví dụ /certs/vietgap.pdf
};

export const certifications: Cert[] = [
  {
    code: "VietGAP",
    name: "Thực hành sản xuất nông nghiệp tốt",
    scope: "Rau ăn lá, rau ăn quả tại 5 hợp tác xã đối tác ở Đơn Dương, Lâm Đồng",
    issuer: "Tổ chức chứng nhận được Bộ NN&PTNT chỉ định",
    number: "VietGAP-TT-00-00-00-0000",
    validUntil: "12/2028",
  },
  {
    code: "HACCP",
    name: "Phân tích mối nguy và điểm kiểm soát tới hạn",
    scope: "Xưởng sơ chế, pha lóc thịt và cá tại Quận 7, TP.HCM",
    issuer: "Đơn vị chứng nhận độc lập",
    number: "HACCP-0000/2026",
    validUntil: "06/2029",
  },
  {
    code: "ISO 22000",
    name: "Hệ thống quản lý an toàn thực phẩm ISO 22000:2018",
    scope: "Thu mua, sơ chế, bảo quản lạnh và phân phối thực phẩm tươi sống",
    issuer: "Đơn vị chứng nhận độc lập",
    number: "ISO22000-0000",
    validUntil: "03/2029",
  },
  {
    code: "ATTP",
    name: "Giấy chứng nhận cơ sở đủ điều kiện an toàn thực phẩm",
    scope: "Kinh doanh thực phẩm tươi sống và sơ chế",
    issuer: "Sở An toàn thực phẩm TP.HCM",
    number: "0000/2026/ATTP-CNĐK",
    validUntil: "01/2029",
  },
];

export function CertBadge({ c }: { c: Cert }) {
  return (
    <div className="flex aspect-square flex-col items-center justify-center rounded-full border-2 border-dashed border-leaf/40 p-4 text-center">
      <span className="display text-[clamp(1.3rem,2.4vw,1.9rem)] font-extrabold text-leaf">{c.code}</span>
      <span className="mt-1 text-[0.72rem] leading-tight text-muted">Hiệu lực đến {c.validUntil}</span>
    </div>
  );
}
