import type { Locale } from "@/lib/i18n";
import type { BreadcrumbItem } from "@/lib/breadcrumbs";
import { getSiteUrl, siteConfig } from "@/lib/site-config";

export const INSTAGRAM_PROFILE_URL = "https://www.instagram.com/bukky.wegox";

export type BreadcrumbEntry = BreadcrumbItem;

export function getOrganizationJsonLd() {
  const siteUrl = getSiteUrl();

  return {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: siteConfig.name,
    url: siteUrl,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/icon-512.png`,
      width: 512,
      height: 512,
    },
    image: `${siteUrl}/icon-512.png`,
    sameAs: [INSTAGRAM_PROFILE_URL],
  } as const;
}

export function getWebSiteJsonLd(lang: Locale) {
  const siteUrl = getSiteUrl();

  return {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: siteConfig.name,
    url: siteUrl,
    inLanguage: lang,
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
  } as const;
}

export function getBreadcrumbJsonLd(entries: BreadcrumbEntry[]) {
  const siteUrl = getSiteUrl();

  return {
    "@type": "BreadcrumbList",
    "@id": `${siteUrl}${entries[entries.length - 1]?.href ?? "/"}#breadcrumb`,
    itemListElement: entries.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: `${siteUrl}${entry.href}`,
    })),
  } as const;
}
