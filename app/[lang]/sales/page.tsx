import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { StructuredData } from "@/components/seo/structured-data";
import { getBreadcrumbs } from "@/lib/breadcrumbs";
import { buildPageMetadata } from "@/lib/metadata";
import { salesRoute } from "@/lib/routes";
import { getSalesDocument } from "@/lib/sales-document";
import { getDictionary } from "../dictionaries";
import {
  getBreadcrumbJsonLd,
  getOrganizationJsonLd,
  getWebSiteJsonLd,
} from "@/lib/structured-data";
import { getOgImagePath, getSiteAssetUrl, getSiteUrl, siteConfig } from "@/lib/site-config";

type SalesPageProps = {
  params: Promise<{ lang: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "es" }];
}

const salesSeo = {
  title: "Sistema de reservas en español para tu negocio",
  description:
    "Bukky es el sistema de reservas en español para consultorios, clínicas, spas y centros de bienestar en Venezuela. Tus clientes reservan solos desde un enlace y tú controlas toda la agenda desde un panel.",
  keywords: [
    "sistema de reservas",
    "software de reservas",
    "agenda online",
    "reservas para clínicas",
    "software para consultorios",
    "sistema de citas Venezuela",
    "software para spas",
    "turnos online",
  ],
};

export async function generateMetadata({
  params,
}: SalesPageProps): Promise<Metadata> {
  const { lang } = await params;

  if (lang !== "es") {
    return {};
  }

  return buildPageMetadata({
    lang: "es",
    path: salesRoute,
    title: salesSeo.title,
    description: salesSeo.description,
    keywords: salesSeo.keywords,
    languageAlternates: { es: salesRoute },
  });
}

export default async function SalesPage({ params }: SalesPageProps) {
  const { lang } = await params;

  if (lang !== "es") {
    notFound();
  }

  const document = await getSalesDocument();
  const dictionary = await getDictionary("es");
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}${salesRoute}`;
  const ogImageUrl = getSiteAssetUrl(getOgImagePath("es"));
  const breadcrumbs = getBreadcrumbs({
    lang: "es",
    homeLabel: dictionary.navigation.home,
    currentLabel: "Bukky para negocios",
    href: salesRoute,
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        name: `${siteConfig.name} | ${salesSeo.title}`,
        description: salesSeo.description,
        url: pageUrl,
        inLanguage: "es-VE",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: ogImageUrl,
          width: 1200,
          height: 630,
        },
      },
      getOrganizationJsonLd(),
      getWebSiteJsonLd("es"),
      getBreadcrumbJsonLd(breadcrumbs),
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: document.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <StructuredData data={jsonLd} />

      <style dangerouslySetInnerHTML={{ __html: document.styles }} />

      <main
        className="sales-page"
        dangerouslySetInnerHTML={{ __html: document.bodyHtml }}
      />

      <script dangerouslySetInnerHTML={{ __html: document.scriptHtml }} />
    </>
  );
}
