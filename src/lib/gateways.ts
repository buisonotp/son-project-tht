import "server-only";
import type { Order } from "@/db/schema";

/**
 * Khung tích hợp cổng thanh toán online.
 * Khi có tài khoản merchant:
 *  - VNPay: dùng VNP_TMN_CODE, VNP_HASH_SECRET, tạo URL ký HMAC-SHA512 (tài liệu sandbox.vnpayment.vn),
 *    thêm route /api/payments/vnpay/return và /api/payments/vnpay/ipn để cập nhật payment_status.
 *  - MoMo: dùng MOMO_PARTNER_CODE, MOMO_ACCESS_KEY, MOMO_SECRET_KEY, gọi API create (ký HMAC-SHA256),
 *    thêm route IPN tương tự.
 * Hàm trả về URL để chuyển khách sang trang thanh toán của cổng.
 */
export async function createPaymentUrl(order: Order): Promise<string | null> {
  switch (order.paymentMethod) {
    case "vnpay":
    case "momo":
      // TODO: hiện thực khi có thông tin merchant.
      return null;
    default:
      return null;
  }
}
