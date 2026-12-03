export const vnd = (n: number) =>
  new Intl.NumberFormat("vi-VN").format(Math.round(n)) + "₫";

export const dateVi = (ts: number) =>
  new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" }).format(ts);

export const dateTimeVi = (ts: number) =>
  new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(ts);

/** "Cải bó xôi Đà Lạt" -> "cai-bo-xoi-da-lat" */
export function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export const effectivePrice = (p: { price: number; salePrice: number | null }) =>
  p.salePrice && p.salePrice < p.price ? p.salePrice : p.price;

/** "12 kg", còn đơn vị bắt đầu bằng số (vd "300g") thì "85 × 300g" cho dễ đọc. */
export const qtyUnit = (qty: number, unit: string) => (/^\d/.test(unit) ? `${qty} × ${unit}` : `${qty} ${unit}`);
