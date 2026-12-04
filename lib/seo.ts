import type { Metadata } from "next";
import type { Locale } from "@/lib/locale";
import { getContent } from "@/lib/content";
import { site } from "@/lib/site";

export function buildMetadata(locale: Locale): Metadata {
  const content = getContent(locale);
  const url = locale === "fr" ? `${site.url}/fr` : site.url;

  return {
    metadataBase: new URL(site.url),
    title: content.meta.title,
    description: content.meta.description,
    keywords: content.meta.keywords,
    alternates: {
      canonical: url,
      languages: {
        en: site.url,
        fr: `${site.url}/fr`,
        "x-default": site.url,
      },
    },
    openGraph: {
      title: content.meta.ogTitle,
      description: content.meta.ogDescription,
      url,
      siteName: content.meta.siteName,
      type: "website",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title: content.meta.ogTitle,
      description: content.meta.ogDescription,
      images: ["/twitter-image"],
    },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    email: site.email,
    jobTitle: "IT Transformation & Consulting",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Casablanca",
      addressCountry: "MA",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "École Mohammadia d’Ingénieurs",
    },
    sameAs: [site.linkedIn],
  };
}
