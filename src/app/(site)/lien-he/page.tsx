import type { Metadata } from "next";
import { FileText, Mail, MapPin, Phone } from "lucide-react";
import { PageIntro } from "@/components/ui/PageIntro";
import { ContactForm } from "@/components/contact/ContactForm";
import { ZaloIcon } from "@/components/layout/FloatingContact";
import { site, telHref, zaloHref, ogBase } from "@/config/site";

export const metadata: Metadata = {
  title: "Liên hệ đặt thực phẩm – Hotline 0986 556 729",
  description: "Đặt rau củ, thịt, cá tươi và báo giá sỉ: gọi 0986 556 729, nhắn Zalo hoặc ghé A726B, Tổ 17A, KP1, P. Long Bình, TP. Biên Hòa, Đồng Nai.",
  alternates: { canonical: "/lien-he" },
  openGraph: { ...ogBase, url: "/lien-he", title: "Liên hệ đặt thực phẩm – Hotline 0986 556 729", description: "Đặt rau củ, thịt, cá tươi và báo giá sỉ: gọi 0986 556 729, nhắn Zalo hoặc ghé A726B, Tổ 17A, KP1, P. Long Bình, TP. Biên Hòa, Đồng Nai." },
};

export default async function ContactPage({ searchParams }: PageProps<"/lien-he">) {
  const sp = await searchParams;
  const topic = typeof sp["chu-de"] === "string" ? sp["chu-de"] : "";

  return (
    <>
      <PageIntro
        title="Liên hệ với chúng tôi"
        lead="Cách nhanh nhất là gọi hoặc nhắn Zalo. Với báo giá doanh nghiệp, hãy gửi tin nhắn bên dưới để chúng tôi chuẩn bị đầy đủ thông tin."
        crumbs={[{ label: "Liên hệ" }]}
      />

      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <a href={telHref} className="flex items-center gap-4 rounded-lg bg-leaf p-5 text-rice hover:bg-leaf-soft">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-turmeric text-night">
                <Phone size={22} aria-hidden />
              </span>
              <span>
                <span className="block text-sm text-mist/80">Gọi đặt hàng</span>
                <span className="display block text-2xl font-bold">{site.phone}</span>
              </span>
            </a>
            <a href={zaloHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-lg bg-[#0068ff] p-5 text-white hover:brightness-110">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-[#0068ff]">
                <ZaloIcon size={28} />
              </span>
              <span>
                <span className="block text-sm text-white/80">Nhắn Zalo</span>
                <span className="display block text-2xl font-bold">{site.zalo.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3")}</span>
              </span>
            </a>
          </div>

          <ul className="mt-10 space-y-5 text-[1.02rem]">
            <li className="flex gap-4">
              <MapPin className="mt-0.5 shrink-0 text-leaf" aria-hidden />
              <span>
                <span className="block font-semibold">{site.legalName}</span>
                {site.address}
              </span>
            </li>
            <li className="flex gap-4">
              <Phone className="mt-0.5 shrink-0 text-leaf" aria-hidden />
              <span>
                <a href={telHref} className="hover:text-leaf">
                  {site.phone}
                </a>
                {" – "}
                <a href={`tel:${site.phone2.replace(/\s/g, "")}`} className="hover:text-leaf">
                  {site.phone2}
                </a>
              </span>
            </li>
            <li className="flex gap-4">
              <Mail className="mt-0.5 shrink-0 text-leaf" aria-hidden />
              <a href={`mailto:${site.email}`} className="break-all hover:text-leaf">
                {site.email}
              </a>
            </li>
            <li className="flex gap-4">
              <FileText className="mt-0.5 shrink-0 text-leaf" aria-hidden />
              <span>MST: {site.taxCode}</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7">
          <h2 className="display text-[clamp(1.9rem,3.4vw,2.6rem)] font-extrabold text-leaf">Gửi tin nhắn</h2>
          <p className="mt-2 mb-8 text-muted">Chúng tôi phản hồi trong thời gian sớm nhất.</p>
          <ContactForm defaultTopic={topic} />
        </div>
      </section>

      <section aria-label="Bản đồ" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="overflow-hidden rounded-lg border border-line">
          <iframe
            title={`Bản đồ đường đến ${site.name}`}
            src={site.mapEmbed}
            className="block h-[420px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
