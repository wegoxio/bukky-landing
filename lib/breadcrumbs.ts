import type { Locale } from "@/lib/i18n";
import { getLocalizedRoute, type MarketingRoute } from "@/lib/routes";

export type BreadcrumbItem = {
  name: string;
  href: string;
};

/**
 * Builds the breadcrumb trail for a page. The same array feeds the visible
 * navigation and the `BreadcrumbList` structured data, so the markup always
 * matches what the visitor sees.
 *
 * Pass `route` for the localized marketing routes, or `href` for a page that
 * lives outside that map (for example the Spanish-only sales page).
 */
export function getBreadcrumbs({
  lang,
  homeLabel,
  currentLabel,
  route,
  href,
}: {
  lang: Locale;
  homeLabel: string;
  currentLabel: string;
  route?: MarketingRoute;
  href?: string;
}): BreadcrumbItem[] {
  const currentHref =
    href ?? (route ? getLocalizedRoute(lang, route) : `/${lang}`);

  return [
    { name: homeLabel, href: `/${lang}` },
    { name: currentLabel, href: currentHref },
  ];
}
