import Image from "next/image";
import logo from "../../../public/brand/logo-cu.png";

/**
 * Logo lấy từ website cũ (file /public/brand/logo-cu.png, độ phân giải thấp 140×92).
 * Khi có file logo gốc (SVG hoặc PNG lớn), thay file đó và giữ nguyên component.
 */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const fg = tone === "dark" ? "var(--brand-leaf)" : "var(--brand-rice)";
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className={`inline-flex shrink-0 items-center ${tone === "light" ? "rounded-md bg-white p-1" : ""}`}>
        <Image src={logo} alt="" height={tone === "light" ? 36 : 42} priority />
      </span>
      <span className="leading-none">
        <span className="display block text-[1.35rem] font-extrabold" style={{ color: fg }}>
          Thiên Hưng Thịnh
        </span>
        <span className="mt-1 block text-[0.7rem] font-medium tracking-wide" style={{ color: tone === "dark" ? "var(--brand-muted)" : "var(--brand-mist)" }}>
          Thực phẩm vì sức khỏe
        </span>
      </span>
    </span>
  );
}
