import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/footer/site-footer";
import { SiteNavbar } from "@/components/navigation/site-navbar";
import { LegalPageContent } from "@/components/pages/legal-page";
import { getBreadcrumbs } from "@/lib/breadcrumbs";
import { buildPageMetadata } from "@/lib/metadata";
import { getLocalizedRoute, getLocalizedRouteAlternates } from "@/lib/routes";
import {
  getBreadcrumbJsonLd,
  getOrganizationJsonLd,
  getWebSiteJsonLd,
} from "@/lib/structured-data";
import { getSiteUrl } from "@/lib/site-config";

import { getDictionary } from "../dictionaries";

type PageProps = {
  params: Promise<{ lang: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "es" }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;

  if (lang !== "es") {
    return {};
  }

  const dictionary = await getDictionary("es");
  const labels = dictionary.pages.privacy;

  return buildPageMetadata({
    lang: "es",
    path: getLocalizedRoute("es", "privacy"),
    title: labels.seo.title,
    description: labels.seo.description,
    keywords: labels.seo.keywords,
    languageAlternates: getLocalizedRouteAlternates("privacy"),
  });
}

export default async function PrivacyPage({ params }: PageProps) {
  const { lang } = await params;

  if (lang !== "es") {
    notFound();
  }

  const dictionary = await getDictionary("es");
  const labels = dictionary.pages.privacy;
  const pageUrl = `${getSiteUrl()}${getLocalizedRoute("es", "privacy")}`;

  const breadcrumbs = getBreadcrumbs({
    lang: "es",
    homeLabel: dictionary.navigation.home,
    currentLabel: dictionary.pages.privacy.title,
    route: "privacy",
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        name: labels.seo.title,
        description: labels.seo.description,
        url: pageUrl,
        inLanguage: "es",
        isPartOf: { "@id": `${getSiteUrl()}/#website` },
        about: { "@id": `${getSiteUrl()}/#organization` },
      },
      getOrganizationJsonLd(),
      getWebSiteJsonLd("es"),
      getBreadcrumbJsonLd(breadcrumbs),
    ],
  };

  return (
    <>
      <SiteNavbar lang="es" labels={dictionary.navbar} />
      <main className="flex-1">
        <LegalPageContent
          lang="es"
          labels={labels}
          jsonLd={jsonLd}
          breadcrumbs={breadcrumbs}
        />
      </main>
      <SiteFooter lang={"es"} labels={dictionary.footer} />
    </>
  );
}
