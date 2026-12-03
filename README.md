# Website Thiên Hưng Thịnh

Website giới thiệu và bán thực phẩm tươi (rau củ quả, trái cây, thịt, cá) có giỏ hàng, đặt hàng và trang quản trị.

**Công nghệ:** Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · SQLite/libSQL + Drizzle ORM · Nodemailer.

## Chạy trên máy

```bash
npm install
cp .env.example .env.local   # rồi điền các giá trị cần thiết
npm run dev                  # http://localhost:3000
```

Lần chạy đầu tiên tự tạo CSDL `data/thienhungthinh.db` và nạp sản phẩm, bài viết mẫu.

Trang quản trị: `/admin`. Tài khoản đầu tiên lấy từ `ADMIN_EMAIL` / `ADMIN_PASSWORD` trong `.env.local`
(khi chạy thử trên máy mà bỏ trống: `admin@thienhungthinh.vn` / `ThienHungThinh@2026`, **phải đổi ngay** trong mục Tài khoản).

Khi chạy thật (`npm run build && npm start` hoặc deploy), **bắt buộc** đặt `AUTH_SECRET` và `ADMIN_PASSWORD`:
thiếu `AUTH_SECRET` thì không đăng nhập được, thiếu `ADMIN_PASSWORD` thì không tạo tài khoản quản trị.
Mật khẩu và khóa mặc định ở trên nằm công khai trong mã nguồn nên không bao giờ được dùng khi chạy thật.

## Cấu trúc

| Đường dẫn | Trang |
| --- | --- |
| `/` | Trang chủ |
| `/gioi-thieu` | Giới thiệu |
| `/dich-vu` | Dịch vụ |
| `/san-pham`, `/san-pham/[slug]` | Sản phẩm (lọc theo danh mục, tìm kiếm) |
| `/chung-nhan` | Chứng nhận |
| `/bai-viet`, `/bai-viet/[slug]` | Bài viết |
| `/lien-he` | Liên hệ (form gửi email, bản đồ, Zalo, gọi điện) |
| `/gio-hang`, `/thanh-toan`, `/dat-hang/[mã]` | Giỏ hàng, đặt hàng, xác nhận đơn |
| `/admin/...` | Quản trị: sản phẩm, bài viết, đơn hàng, liên hệ, tài khoản |

## Thông tin đã lấy từ website cũ (thucphamthienhungthinh.com)

Tên pháp lý, MST 3602798416, địa chỉ Biên Hòa, hai số điện thoại, email, bản đồ, Facebook, logo (`public/brand/logo-cu.png`),
ảnh trụ sở, khu sơ chế, văn phòng, xe, tập thể (`public/company/`), chứng nhận HACCP và bảo hiểm trách nhiệm sản phẩm (`public/certs/`),
nội dung Sứ mệnh, Tầm nhìn, Giá trị cốt lõi, Slogan.

## Chỗ cần thay khi có thông tin chính thức

- **Màu, font, bo góc:** `src/app/globals.css` (khối `:root`) và font trong `src/app/layout.tsx`.
- **Logo:** `src/components/brand/Logo.tsx`.
- **Số điện thoại, Zalo, địa chỉ, bản đồ, tài khoản ngân hàng:** `src/config/site.ts` (hoặc biến môi trường).
- **Chứng nhận:** `src/components/certs/Certs.tsx` (số hiệu, ngày hiệu lực, file scan đặt trong `public/certs/`).
- **Nội dung các trang Giới thiệu, Dịch vụ:** file `page.tsx` tương ứng trong `src/app/(site)/`.
- **Ảnh mẫu** đang lấy từ Unsplash; thay bằng ảnh thật qua trang quản trị (sản phẩm, bài viết) hoặc trong code (các trang tĩnh).

## Email

Form liên hệ và đơn hàng mới gửi về `CONTACT_TO` (mặc định buisonotp@gmail.com) qua SMTP.
Với Gmail: bật xác minh 2 bước, tạo *Mật khẩu ứng dụng*, điền `SMTP_USER` và `SMTP_PASS`.
Chưa cấu hình SMTP thì tin nhắn vẫn lưu trong trang quản trị.

## Thanh toán

- Thanh toán khi nhận hàng (COD).
- Chuyển khoản: trang xác nhận đơn hiện mã VietQR đã điền sẵn số tiền và mã đơn.
- VNPay / MoMo: khung sẵn trong `src/lib/gateways.ts`, bật bằng `NEXT_PUBLIC_PAYMENT_VNPAY_ENABLED` / `NEXT_PUBLIC_PAYMENT_MOMO_ENABLED` sau khi tích hợp.

## Triển khai

- **VPS / máy chủ Node (đơn giản nhất):** `npm run build && npm start`. CSDL và ảnh tải lên nằm trong thư mục `data/`, cần sao lưu định kỳ.
- **Vercel / serverless:** dùng CSDL Turso (`DATABASE_URL`, `DATABASE_AUTH_TOKEN`). Lưu ý ảnh tải lên cần chuyển sang dịch vụ lưu trữ (S3, Cloudinary, Vercel Blob) vì máy chủ serverless không giữ file.
- Luôn đặt `AUTH_SECRET` là chuỗi ngẫu nhiên dài trên môi trường thật.
