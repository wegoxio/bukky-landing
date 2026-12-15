import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/footer/site-footer";
import { SiteNavbar } from "@/components/navigation/site-navbar";
import { ContactPageContent } from "@/components/pages/marketing-pages";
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
  const labels = dictionary.pages.contact;

  return buildPageMetadata({
    lang: "es",
    path: getLocalizedRoute("es", "contact"),
    title: labels.seo.title,
    description: labels.seo.description,
    keywords: labels.seo.keywords,
    languageAlternates: getLocalizedRouteAlternates("contact"),
  });
}

export default async function ContactPage({ params }: PageProps) {
  const { lang } = await params;

  if (lang !== "es") {
    notFound();
  }

  const dictionary = await getDictionary("es");
  const labels = dictionary.pages.contact;
  const pageUrl = `${getSiteUrl()}${getLocalizedRoute("es", "contact")}`;

  const breadcrumbs = getBreadcrumbs({
    lang: "es",
    homeLabel: dictionary.navigation.home,
    currentLabel: dictionary.navbar.contact,
    route: "contact",
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${pageUrl}#webpage`,
        name: labels.seo.title,
        description: labels.seo.description,
        url: pageUrl,
        inLanguage: "es",
        isPartOf: { "@id": `${getSiteUrl()}/#website` },
        mainEntity: { "@id": `${getSiteUrl()}/#organization` },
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
        <ContactPageContent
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
