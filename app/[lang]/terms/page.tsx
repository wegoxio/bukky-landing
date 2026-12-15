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
  return [{ lang: "en" }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;

  if (lang !== "en") {
    return {};
  }

  const dictionary = await getDictionary("en");
  const labels = dictionary.pages.terms;

  return buildPageMetadata({
    lang: "en",
    path: getLocalizedRoute("en", "terms"),
    title: labels.seo.title,
    description: labels.seo.description,
    keywords: labels.seo.keywords,
    languageAlternates: getLocalizedRouteAlternates("terms"),
  });
}

export default async function TermsPage({ params }: PageProps) {
  const { lang } = await params;

  if (lang !== "en") {
    notFound();
  }

  const dictionary = await getDictionary("en");
  const labels = dictionary.pages.terms;
  const pageUrl = `${getSiteUrl()}${getLocalizedRoute("en", "terms")}`;

  const breadcrumbs = getBreadcrumbs({
    lang: "en",
    homeLabel: dictionary.navigation.home,
    currentLabel: dictionary.pages.terms.title,
    route: "terms",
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
        inLanguage: "en",
        isPartOf: { "@id": `${getSiteUrl()}/#website` },
        about: { "@id": `${getSiteUrl()}/#organization` },
      },
      getOrganizationJsonLd(),
      getWebSiteJsonLd("en"),
      getBreadcrumbJsonLd(breadcrumbs),
    ],
  };

  return (
    <>
      <SiteNavbar lang="en" labels={dictionary.navbar} />
      <main className="flex-1">
        <LegalPageContent
          lang="en"
          labels={labels}
          jsonLd={jsonLd}
          breadcrumbs={breadcrumbs}
        />
      </main>
      <SiteFooter lang={"en"} labels={dictionary.footer} />
    </>
  );
}
