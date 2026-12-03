import { Phone } from "lucide-react";
import { site, telHref, zaloHref } from "@/config/site";

export function ZaloIcon({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="currentColor"
        d="M24 4C12.4 4 3 12.2 3 22.3c0 5.8 3.1 11 8 14.3-.3 2.2-1.3 4.6-3.2 6.4 4.1-.2 7.4-1.7 9.6-3.3 2.1.6 4.3.9 6.6.9 11.6 0 21-8.2 21-18.3S35.6 4 24 4z"
      />
      <text x="24" y="27.5" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0068ff" fontFamily="Arial, sans-serif">
        Zalo
      </text>
    </svg>
  );
}

/** Nút liên hệ nổi: Zalo + gọi điện. Hiển thị mọi trang công khai. */
export function FloatingContact() {
  return (
    <div className="fixed right-4 bottom-4 z-30 flex flex-col gap-3 sm:right-6 sm:bottom-6">
      <a
        href={zaloHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Nhắn Zalo ${site.zalo}`}
        className="grid h-14 w-14 place-items-center rounded-full bg-[#0068ff] text-white shadow-[0_8px_24px_-6px_rgba(0,104,255,.6)] transition-transform hover:scale-105"
      >
        <ZaloIcon />
      </a>
      <a
        href={telHref}
        aria-label={`Gọi ${site.phone}`}
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-chili text-white shadow-[0_8px_24px_-6px_rgba(194,59,34,.6)] transition-transform hover:scale-105"
      >
        <Phone size={24} className="relative" aria-hidden />
      </a>
    </div>
  );
}
