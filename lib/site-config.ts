import type { Locale } from "@/lib/i18n";

const siteName = process.env.NEXT_PUBLIC_SITE_NAME?.trim();
const siteCreator = process.env.NEXT_PUBLIC_SITE_CREATOR?.trim();
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const twitterHandle = process.env.NEXT_PUBLIC_TWITTER_HANDLE?.trim();
const canonicalSiteUrl = "https://bukky.wegox.io";

/**
 * Values that look like a real handle but are only placeholders. Shipping them
 * leaks a template value into `twitter:creator` and breaks social previews.
 */
const placeholderTwitterHandles = new Set([
  "tuusuario",
  "tuousuario",
  "usuario",
  "username",
  "yourusername",
  "your_username",
  "your-user",
  "changeme",
  "change-me",
  "change_me",
  "todo",
  "todotusuario",
  "xxx",
  "example",
]);

function getCanonicalSiteUrl(value: string | undefined): string {
  if (!value || value.length === 0) {
    return canonicalSiteUrl;
  }

  try {
    const url = new URL(value);

    if (url.hostname === "bukky-landing.vercel.app") {
      return canonicalSiteUrl;
    }

    return url.origin;
  } catch {
    return canonicalSiteUrl;
  }
}

function normalizeTwitterHandle(value: string | undefined): string | undefined {
  if (!value) {
    return undefined;
  }

  const normalized = value.trim().replace(/^@+/, "");

  if (!normalized) {
    return undefined;
  }

  if (placeholderTwitterHandles.has(normalized.toLowerCase())) {
    return undefined;
  }

  return `@${normalized}`;
}

export const siteConfig = {
  name: siteName && siteName.length > 0 ? siteName : "Bukky",
  creator:
    siteCreator && siteCreator.length > 0
      ? siteCreator
      : siteName && siteName.length > 0
        ? siteName
        : "Wegox",
  url: getCanonicalSiteUrl(siteUrl),
  twitterHandle: normalizeTwitterHandle(twitterHandle),
} as const;

/**
 * The Open Graph image is a generated route served from the localized segment
 * (`/[lang]/opengraph-image`). It must never be referenced with a file
 * extension: the route answers on the extensionless path only.
 */
export function getOgImagePath(lang: Locale): string {
  return `/${lang}/opengraph-image`;
}

export function getSiteUrl(): string {
  return siteConfig.url.endsWith("/")
    ? siteConfig.url.slice(0, -1)
    : siteConfig.url;
}

export function getSiteAssetUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }

  return `${getSiteUrl()}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}
