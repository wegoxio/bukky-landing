import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/footer/site-footer";
import { IndustryUseCasesSection } from "@/components/industries/industry-use-cases-section";
import { SiteNavbar } from "@/components/navigation/site-navbar";
import { FeaturesPageContent } from "@/components/pages/marketing-pages";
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
  const labels = dictionary.pages.features;

  return buildPageMetadata({
    lang: "es",
    path: getLocalizedRoute("es", "features"),
    title: labels.seo.title,
    description: labels.seo.description,
    keywords: labels.seo.keywords,
    languageAlternates: getLocalizedRouteAlternates("features"),
  });
}

export default async function FeaturesPage({ params }: PageProps) {
  const { lang } = await params;

  if (lang !== "es") {
    notFound();
  }

  const dictionary = await getDictionary("es");
  const labels = dictionary.pages.features;
  const pageUrl = `${getSiteUrl()}${getLocalizedRoute("es", "features")}`;

  const breadcrumbs = getBreadcrumbs({
    lang: "es",
    homeLabel: dictionary.navigation.home,
    currentLabel: dictionary.navbar.features,
    route: "features",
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
        <FeaturesPageContent
          lang="es"
          labels={labels}
          jsonLd={jsonLd}
          breadcrumbs={breadcrumbs}
        />
        <IndustryUseCasesSection labels={dictionary.industries} />
      </main>
      <SiteFooter lang={"es"} labels={dictionary.footer} />
    </>
  );
}
