import type { Locale } from "@/lib/i18n";
import { isValidLocale } from "@/lib/i18n";

export type MarketingRoute =
  | "home"
  | "features"
  | "pricing"
  | "contact"
  | "privacy"
  | "terms";

const localizedSegments: Record<MarketingRoute, Record<Locale, string>> = {
  home: {
    es: "",
    en: "",
  },
  features: {
    es: "funciones",
    en: "features",
  },
  pricing: {
    es: "precios",
    en: "pricing",
  },
  contact: {
    es: "contacto",
    en: "contact",
  },
  privacy: {
    es: "privacidad",
    en: "privacy",
  },
  terms: {
    es: "terminos",
    en: "terms",
  },
};

export function getLocalizedRoute(
  lang: Locale,
  route: MarketingRoute,
): string {
  const segment = localizedSegments[route][lang];

  return segment ? `/${lang}/${segment}` : `/${lang}`;
}

export function isMarketingRoute(value: string): value is MarketingRoute {
  return Object.prototype.hasOwnProperty.call(localizedSegments, value);
}

/**
 * Indice slug -> { ruta, locale } de los segmentos que existen en algun
 * idioma. Sirve para resolver rutas escritas sin locale (`/pricing`) o con
 * el slug de otro locale (`/es/pricing`) a su ruta canonica.
 */
const localizedSlugIndex: Record<
  string,
  { route: MarketingRoute; locale: Locale }
> = {};

for (const route of Object.keys(localizedSegments) as MarketingRoute[]) {
  for (const lang of Object.keys(localizedSegments[route]) as Locale[]) {
    const segment = localizedSegments[route][lang];

    if (segment) {
      localizedSlugIndex[segment] = { route, locale: lang };
    }
  }
}

/**
 * Resuelve una ruta mal escrita a su ruta canonica:
 *
 *   /pricing     -> /en/pricing   (el slug ingles implica el locale ingles)
 *   /precios     -> /es/precios
 *   /es/pricing  -> /es/precios   (slug ingles dentro del locale español)
 *   /en/precios  -> /en/pricing
 *
 * Devuelve null cuando el path ya es canonico, cuando no corresponde a
 * ninguna ruta de marketing (debe responder 404) o cuando es la home.
 */
export function resolveLocalizedPath(pathname: string): string | null {
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) {
    return null;
  }

  const [first, ...rest] = segments;
  const tail = rest.join("/");

  if (!isValidLocale(first)) {
    // Ruta sin locale: el slug decide el idioma y se conserva el slug.
    const hit = localizedSlugIndex[first];

    if (!hit) {
      return null;
    }

    return `/${hit.locale}/${first}${tail ? `/${tail}` : ""}`;
  }

  if (!tail) {
    // Home del locale: ya es canonica.
    return null;
  }

  // Ruta con locale: si el slug pertenece a otro idioma, se corrige.
  const [slug, ...slugRest] = tail.split("/");
  const hit = localizedSlugIndex[slug];

  if (!hit || hit.locale === first) {
    return null;
  }

  const canonicalSlug = localizedSegments[hit.route][first];

  return `/${first}/${canonicalSlug}${slugRest.length ? `/${slugRest.join("/")}` : ""}`;
}

export function getHomeSectionRoute(lang: Locale, sectionId: string): string {
  return `/${lang}#${sectionId}`;
}

export function getLocalizedRouteAlternates(
  route: MarketingRoute,
): Record<Locale, string> {
  return {
    es: getLocalizedRoute("es", route),
    en: getLocalizedRoute("en", route),
  };
}

export function getTranslatedMarketingPath(
  pathname: string,
  nextLang: Locale,
): string {
  const normalizedPathname =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  for (const route of Object.keys(localizedSegments) as MarketingRoute[]) {
    for (const lang of Object.keys(localizedSegments[route]) as Locale[]) {
      if (normalizedPathname === getLocalizedRoute(lang, route)) {
        return getLocalizedRoute(nextLang, route);
      }
    }
  }

  return getLocalizedRoute(nextLang, "home");
}

/**
 * The "Bukky para negocios" page is written in Spanish only, so it sits
 * outside the symmetric locale map and is not translated into `/en`.
 */
export const salesRoute = "/es/sales";

