import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { JsonLd, organizationLd } from "@/components/seo/JsonLd";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#noi-dung" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-turmeric focus:px-4 focus:py-2">
        Bỏ qua đến nội dung
      </a>
      <Header />
      <main id="noi-dung" className="flex-1">
        {children}
      </main>
      <Footer />
      <FloatingContact />
      <JsonLd data={organizationLd()} />
    </>
  );
}
