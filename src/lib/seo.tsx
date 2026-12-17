import type { Metadata } from "next";
import { site } from "@/content/site";

export const absolute = (path = "/") => new URL(path, site.url).toString();

export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      type,
      siteName: site.name,
      locale: "pt_PT",
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: title }] } : {}),
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, ...(image ? { images: [image] } : {}) },
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const organizationLd = () => ({
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": absolute("/#organizacao"),
  name: site.name,
  legalName: site.legalName,
  taxID: site.nif,
  url: site.url,
  logo: absolute("/imagens/marca/logo-azul.svg"),
  image: absolute("/opengraph-image"),
  description: site.description,
  email: site.email,
  telephone: site.phone.display,
  foundingDate: "2023",
  areaServed: { "@type": "Country", name: "Portugal" },
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: site.address.postalCode,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  contactPoint: [
    { "@type": "ContactPoint", telephone: site.phone.display, contactType: "sales", areaServed: "PT", availableLanguage: ["Portuguese"] },
    { "@type": "ContactPoint", telephone: site.mobile.display, contactType: "customer service", areaServed: "PT" },
  ],
  sameAs: [site.social.instagram, site.social.facebook],
});

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": absolute("/#website"),
  url: site.url,
  name: site.name,
  inLanguage: "pt-PT",
  publisher: { "@id": absolute("/#organizacao") },
});

export const breadcrumbLd = (items: { label: string; href: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: absolute(c.href) })),
});

export const faqLd = (faqs: readonly { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const serviceLd = (name: string, description: string, path: string, audience?: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  description,
  url: absolute(path),
  provider: { "@id": absolute("/#organizacao") },
  areaServed: { "@type": "Country", name: "Portugal" },
  ...(audience ? { audience: { "@type": "BusinessAudience", name: audience } } : {}),
});
