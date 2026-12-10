import { categoryLabel, site } from "@/config/site";
import type { Post, Product } from "@/db/schema";
import { effectivePrice } from "@/lib/format";

/** Dữ liệu có cấu trúc (schema.org) cho Google: hiện giá, đánh giá, thông tin doanh nghiệp trên kết quả tìm kiếm. */
export function JsonLd({ data }: { data: object }) {
  // Thoát "<" để nội dung không thể đóng thẻ <script> sớm
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const abs = (path: string) => (/^https?:\/\//.test(path) ? path : `${site.url}${path.startsWith("/") ? "" : "/"}${path}`);
const phoneIntl = (p: string) => "+84" + p.replace(/\D/g, "").replace(/^0/, "");

export const orgId = () => `${site.url}/#organization`;

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": orgId(),
        name: site.name,
        legalName: site.legalName,
        slogan: site.slogan,
        description: site.description,
        url: site.url,
        logo: abs("/brand/logo-cu.png"),
        image: [abs("/company/tru-so.jpg"), abs("/company/khu-so-che.jpg"), abs("/company/xe-van-chuyen.jpg")],
        telephone: phoneIntl(site.phone),
        email: site.email,
        taxID: site.taxCode,
        foundingDate: site.foundedIso,
        priceRange: "₫₫",
        address: {
          "@type": "PostalAddress",
          streetAddress: "A726B, Tổ 17A, KP1, Phường Long Bình",
          addressLocality: "Biên Hòa",
          addressRegion: "Đồng Nai",
          addressCountry: "VN",
        },
        geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
        areaServed: [
          { "@type": "City", name: "Biên Hòa" },
          { "@type": "AdministrativeArea", name: "Đồng Nai" },
        ],
        contactPoint: [
          { "@type": "ContactPoint", telephone: phoneIntl(site.phone), contactType: "customer service", areaServed: "VN", availableLanguage: "vi" },
          { "@type": "ContactPoint", telephone: phoneIntl(site.phone2), contactType: "sales", areaServed: "VN", availableLanguage: "vi" },
        ],
        sameAs: [site.social.facebook],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "vi-VN",
        publisher: { "@id": orgId() },
        potentialAction: {
          "@type": "SearchAction",
          target: { "@type": "EntryPoint", urlTemplate: `${site.url}/san-pham?q={search_term_string}` },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Trang chủ", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function productLd(p: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.shortDesc || p.description.slice(0, 300),
    image: p.image ? [abs(p.image)] : undefined,
    sku: p.slug,
    category: categoryLabel(p.category),
    brand: { "@type": "Brand", name: site.name },
    countryOfOrigin: p.origin || undefined,
    offers: {
      "@type": "Offer",
      url: abs(`/san-pham/${p.slug}`),
      priceCurrency: "VND",
      price: effectivePrice(p),
      availability: p.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": orgId() },
      unitText: p.unit,
    },
  };
}

export function articleLd(p: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.excerpt,
    image: p.cover ? [abs(p.cover)] : undefined,
    datePublished: new Date(p.publishedAt).toISOString(),
    dateModified: new Date(p.updatedAt).toISOString(),
    articleSection: p.category,
    inLanguage: "vi-VN",
    mainEntityOfPage: abs(`/bai-viet/${p.slug}`),
    author: { "@id": orgId(), "@type": "Organization", name: site.name },
    publisher: { "@id": orgId(), "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: abs("/brand/logo-cu.png") } },
  };
}
