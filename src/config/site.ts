/**
 * Thông tin doanh nghiệp dùng chung toàn site.
 * Mọi số điện thoại, địa chỉ, tài khoản ngân hàng đang là GIÁ TRỊ TẠM:
 * thay ở đây (hoặc qua biến môi trường) khi có thông tin chính thức.
 */
export const site = {
  name: "Thiên Hưng Thịnh",
  legalName: "Công ty TNHH Thực phẩm Thiên Hưng Thịnh",
  tagline: "Thực phẩm tươi về bếp trong ngày",
  description:
    "Thiên Hưng Thịnh cung cấp rau củ quả, thịt và cá tươi có nguồn gốc rõ ràng cho gia đình, nhà hàng và bếp ăn tập thể.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  // Liên hệ (tạm)
  phone: process.env.NEXT_PUBLIC_PHONE ?? "0900 000 000",
  zalo: process.env.NEXT_PUBLIC_ZALO ?? "0900000000",
  email: "buisonotp@gmail.com",
  address: "123 Đường Nguyễn Văn Linh, Quận 7, TP. Hồ Chí Minh",
  hours: "Mở cửa 5:00 – 21:00, kể cả Chủ nhật",
  taxCode: "0300000000",

  // Bản đồ Google: thay `q` bằng địa chỉ thật hoặc dán link embed từ Google Maps
  mapEmbed:
    "https://www.google.com/maps?q=Nguy%E1%BB%85n%20V%C4%83n%20Linh%2C%20Qu%E1%BA%ADn%207%2C%20H%E1%BB%93%20Ch%C3%AD%20Minh&output=embed",

  social: {
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
    tiktok: "https://tiktok.com/",
  },

  // Chuyển khoản ngân hàng (tạm). bankBin theo chuẩn VietQR, ví dụ: VCB, ACB, TCB, MB...
  bank: {
    bankId: process.env.BANK_ID ?? "VCB",
    bankName: "Vietcombank – CN TP. Hồ Chí Minh",
    accountNo: process.env.BANK_ACCOUNT_NO ?? "0000000000",
    accountName: process.env.BANK_ACCOUNT_NAME ?? "CONG TY TNHH THUC PHAM THIEN HUNG THINH",
  },

  shipping: {
    fee: 25000,
    freeFrom: 500000,
  },
} as const;

export const nav = [
  { href: "/", label: "Trang chủ" },
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/dich-vu", label: "Dịch vụ" },
  { href: "/san-pham", label: "Sản phẩm" },
  { href: "/chung-nhan", label: "Chứng nhận" },
  { href: "/bai-viet", label: "Bài viết" },
  { href: "/lien-he", label: "Liên hệ" },
] as const;

export const categories = [
  { slug: "rau-cu-qua", label: "Rau củ quả", short: "Rau củ" },
  { slug: "trai-cay", label: "Trái cây", short: "Trái cây" },
  { slug: "thit", label: "Thịt tươi", short: "Thịt" },
  { slug: "ca-hai-san", label: "Cá & hải sản", short: "Cá & hải sản" },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

export function categoryLabel(slug: string) {
  return categories.find((c) => c.slug === slug)?.label ?? slug;
}

export const telHref = `tel:${site.phone.replace(/\s/g, "")}`;
export const zaloHref = `https://zalo.me/${site.zalo}`;
