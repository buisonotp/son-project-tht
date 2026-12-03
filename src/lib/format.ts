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

/** Khách chọn được ngày giao trong khoảng hôm nay đến MAX_DELIVERY_DAYS ngày tới. */
export const MAX_DELIVERY_DAYS = 30;

/** Ngày hôm nay theo giờ Việt Nam, dạng YYYY-MM-DD (cộng thêm `plusDays` ngày nếu cần). */
export function ymdVN(plusDays = 0) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(Date.now() + plusDays * 86400000);
}

/** "2026-12-04" -> "Thứ Sáu, 04/12/2026" */
export function deliveryDateVi(ymd: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd);
  if (!m) return "";
  const days = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  const dow = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])).getUTCDay();
  return `${days[dow]}, ${m[3]}/${m[2]}/${m[1]}`;
}
