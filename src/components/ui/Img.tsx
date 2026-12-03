import NextImage, { type ImageProps } from "next/image";

const OPTIMIZABLE = ["https://images.unsplash.com/"];

/**
 * next/image cho ảnh nhập từ trang quản trị: ảnh trên site và Unsplash được tối ưu,
 * link ảnh từ tên miền khác hiển thị nguyên bản (không cần khai báo trong next.config).
 */
export default function Img(props: ImageProps) {
  const src = typeof props.src === "string" ? props.src : "";
  const unoptimized = props.unoptimized ?? (src !== "" && !src.startsWith("/") && !OPTIMIZABLE.some((p) => src.startsWith(p)));
  return <NextImage {...props} unoptimized={unoptimized} />;
}
