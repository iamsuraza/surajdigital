import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageMetadataOptions): Metadata {
  const normalizedPath = path === "/" ? "" : path;
  const canonicalUrl = `${siteConfig.url}${normalizedPath || "/"}`;
  const fullTitle =
    path === "/"
      ? `${siteConfig.name} — ${title}`
      : `${title} | ${siteConfig.name}`;

  return {
    title: path === "/" ? { absolute: fullTitle } : title,
    description,
    keywords: [
      "Suraj Digital",
      "website development in Nepal",
      "affordable website development in Nepal",
      "digital solutions Nepal",
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      type: "website",
      locale: "en_US",
      images: [
        {
          url: `${siteConfig.url}${siteConfig.logoLightPath}`,
          width: 704,
          height: 475,
          alt: `${siteConfig.name} — ${siteConfig.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${siteConfig.url}${siteConfig.logoLightPath}`],
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: `${siteConfig.url}/`,
    logo: `${siteConfig.url}${siteConfig.logoLightPath}`,
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: "+977-9703022143",
    areaServed: {
      "@type": "Country",
      name: siteConfig.country,
    },
    sameAs: [siteConfig.social.facebook, siteConfig.social.tiktok],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: siteConfig.email,
        telephone: "+977-9703022143",
        availableLanguage: ["English"],
        areaServed: "NP",
      },
    ],
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: `${siteConfig.url}/`,
    description: siteConfig.description,
    inLanguage: "en",
  };
}

export function buildServicesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.name} Services`,
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.shortDescription,
        provider: {
          "@type": "Organization",
          name: siteConfig.name,
          url: `${siteConfig.url}/`,
        },
        areaServed: {
          "@type": "Country",
          name: siteConfig.country,
        },
        url: `${siteConfig.url}/services#${service.id}`,
      },
    })),
  };
}
