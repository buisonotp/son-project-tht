import { site } from "@/config/site";

/**
 * Phương thức thanh toán.
 * COD và chuyển khoản (VietQR) chạy ngay. VNPay / MoMo đã có chỗ trong luồng đặt hàng:
 * khi có tài khoản merchant, hiện thực `createPaymentUrl` trong src/lib/gateways/*
 * rồi bật cờ PAYMENT_VNPAY_ENABLED / PAYMENT_MOMO_ENABLED.
 */
export type PaymentMethod = "cod" | "bank" | "vnpay" | "momo";

export const paymentMethods: {
  id: PaymentMethod;
  label: string;
  hint: string;
  enabled: boolean;
}[] = [
  { id: "cod", label: "Thanh toán khi nhận hàng", hint: "Trả tiền mặt hoặc chuyển khoản cho nhân viên giao hàng.", enabled: true },
  { id: "bank", label: "Chuyển khoản ngân hàng", hint: "Quét mã VietQR sau khi đặt hàng, nội dung ghi sẵn mã đơn.", enabled: true },
  { id: "vnpay", label: "VNPay", hint: "Thẻ ATM, Visa/Master, QR ngân hàng.", enabled: process.env.NEXT_PUBLIC_PAYMENT_VNPAY_ENABLED === "true" },
  { id: "momo", label: "Ví MoMo", hint: "Thanh toán bằng ví MoMo.", enabled: process.env.NEXT_PUBLIC_PAYMENT_MOMO_ENABLED === "true" },
];

export const paymentLabel = (id: string) => paymentMethods.find((m) => m.id === id)?.label ?? id;

/** Ảnh mã QR chuyển khoản theo chuẩn VietQR (img.vietqr.io), đã điền số tiền và nội dung. */
export function vietQrUrl(amount: number, content: string) {
  const { bankId, accountNo, accountName } = site.bank;
  const q = new URLSearchParams({ amount: String(amount), addInfo: content, accountName });
  return `https://img.vietqr.io/image/${bankId}-${accountNo}-compact2.png?${q}`;
}

export const orderStatusLabel: Record<string, string> = {
  new: "Mới",
  confirmed: "Đã xác nhận",
  shipping: "Đang giao",
  done: "Hoàn thành",
  cancelled: "Đã hủy",
};

export const paymentStatusLabel: Record<string, string> = {
  pending: "Chưa thanh toán",
  paid: "Đã thanh toán",
  refunded: "Đã hoàn tiền",
};
