/**
 * Logo TẠM. Khi có logo chính thức: đặt file vào /public/brand/logo.svg
 * và thay nội dung component này bằng <Image src="/brand/logo.svg" ... />.
 */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const fg = tone === "dark" ? "var(--brand-leaf)" : "var(--brand-rice)";
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill={fg} />
        {/* mặt trời buổi sớm + luống rau */}
        <circle cx="27" cy="13" r="5" fill="var(--brand-turmeric)" />
        <path d="M7 31c6-9 13-12 26-12" stroke={tone === "dark" ? "var(--brand-rice)" : "var(--brand-leaf)"} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M7 25c5-5 10-7 16-7.5" stroke={tone === "dark" ? "var(--brand-rice)" : "var(--brand-leaf)"} strokeWidth="3" fill="none" strokeLinecap="round" opacity=".55" />
      </svg>
      <span className="leading-none">
        <span className="display block text-[1.35rem] font-extrabold" style={{ color: fg }}>
          Thiên Hưng Thịnh
        </span>
        <span className="mt-1 block text-[0.7rem] font-medium tracking-wide" style={{ color: tone === "dark" ? "var(--brand-muted)" : "var(--brand-mist)" }}>
          Thực phẩm tươi trong ngày
        </span>
      </span>
    </span>
  );
}
