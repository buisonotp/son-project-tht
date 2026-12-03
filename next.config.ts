import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dữ liệu (sản phẩm, bài viết) đọc trực tiếp từ CSDL theo từng request,
  // nên tắt Cache Components để giữ mô hình render đơn giản.
  cacheComponents: false,
  // Thư viện CSDL dùng native binding: không bundle, để Node tự require.
  serverExternalPackages: ["@libsql/client", "libsql"],
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
