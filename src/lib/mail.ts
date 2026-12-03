import "server-only";
import nodemailer from "nodemailer";
import { site } from "@/config/site";

/**
 * Gửi email qua SMTP. Với Gmail: SMTP_HOST=smtp.gmail.com, SMTP_PORT=465,
 * SMTP_USER=<gmail>, SMTP_PASS=<mật khẩu ứng dụng 16 ký tự>.
 * Chưa cấu hình SMTP thì không gửi (dữ liệu vẫn được lưu trong trang quản trị).
 */
export async function sendMail(opts: { subject: string; html: string; replyTo?: string; to?: string }) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.warn("[thth] Chưa cấu hình SMTP, bỏ qua gửi email:", opts.subject);
    return false;
  }
  const port = Number(SMTP_PORT ?? 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  try {
    await transporter.sendMail({
      from: `"${site.name} Website" <${process.env.MAIL_FROM ?? SMTP_USER}>`,
      to: opts.to ?? process.env.CONTACT_TO ?? site.email,
      subject: opts.subject,
      html: opts.html,
      replyTo: opts.replyTo,
    });
    return true;
  } catch (e) {
    console.error("[thth] Gửi email thất bại:", e);
    return false;
  }
}

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
