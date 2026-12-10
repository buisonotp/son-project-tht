/**
 * Thông tin doanh nghiệp dùng chung toàn site.
 * Lấy từ website cũ thucphamthienhungthinh.com và giấy chứng nhận ĐKDN.
 * Riêng giờ làm việc, tài khoản ngân hàng, phí giao hàng vẫn là GIÁ TRỊ TẠM.
 */
export const site = {
  name: "Thiên Hưng Thịnh",
  legalName: "Công ty TNHH MTV Thực phẩm Thiên Hưng Thịnh",
  tagline: "Thực phẩm vì sức khỏe",
  slogan: "Thực Phẩm Vì Sức Khỏe – Food For Your Health",
  description:
    "Thiên Hưng Thịnh phân phối rau củ quả, trái cây, thịt, cá, hải sản tươi sống và cung cấp thực phẩm cho suất ăn công nghiệp tại Biên Hòa, Đồng Nai từ năm 2012.",
  // Địa chỉ chính thức (dùng cho sitemap, canonical, Open Graph). Khi có tên miền riêng, đặt NEXT_PUBLIC_SITE_URL.
  // Trên Vercel tự lấy tên miền production (vd son-project-tht.vercel.app) nếu chưa đặt.
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
  ).replace(/\/$/, ""),
  geo: { lat: 10.9536635, lng: 106.8853963 }, // theo bản đồ Google của công ty
  foundedIso: "2012-04-16",

  // Liên hệ
  phone: process.env.NEXT_PUBLIC_PHONE ?? "0986 556 729", // hotline
  phone2: "0906 296 368",
  zalo: process.env.NEXT_PUBLIC_ZALO ?? "0986556729", // giả định Zalo trùng hotline, cần xác nhận
  email: "thienhungthinh79@gmail.com",
  address: "A726B, Tổ 17A, KP1, Phường Long Bình, TP. Biên Hòa, Đồng Nai",
  area: "Biên Hòa, Đồng Nai",
  hours: "Giờ làm việc: đang cập nhật", // TẠM
  taxCode: "3602798416",
  founded: "16/04/2012",

  // Bản đồ Google (lấy từ website cũ)
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d935.0593597764824!2d106.88539637390781!3d10.953663545323566!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x462d1f4120f1c0b1!2zQ8O0bmcgdHkgVE5ISCBNVFYgdGjhu7FjIHBo4bqpbSBUaGnDqm4gSMawbmcgVGjhu4tuaA!5e0!3m2!1svi!2s!4v1677050653893!5m2!1svi!2s",

  social: {
    facebook: "https://www.facebook.com/Th%E1%BB%B1c-Ph%E1%BA%A9m-Thi%C3%AAn-H%C6%B0ng-Th%E1%BB%8Bnh-1366789850113853/",
  },

  // Chuyển khoản ngân hàng (TẠM). bankId theo chuẩn VietQR, ví dụ: VCB, ACB, TCB, MB...
  bank: {
    bankId: process.env.BANK_ID ?? "VCB",
    bankName: "Ngân hàng: đang cập nhật",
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

/** Trường Open Graph chung: trang nào khai báo openGraph riêng thì trải (...) vào để không mất tên site, ngôn ngữ. */
export const ogBase = {
  type: "website" as const,
  locale: "vi_VN",
  siteName: site.name,
  // Ảnh mặc định khi chia sẻ lên Facebook/Zalo (1200x630). Trang sản phẩm, bài viết dùng ảnh riêng.
  images: [{ url: "/og-default.jpg", width: 1200, height: 630, alt: "Thiên Hưng Thịnh – Thực phẩm tươi sống tại Biên Hòa, Đồng Nai" }],
};
