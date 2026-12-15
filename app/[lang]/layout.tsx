import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsReady } from "@/components/seo/js-ready";
import { defaultLocale, isValidLocale, locales, type Locale } from "@/lib/i18n";
import { getSiteUrl, siteConfig } from "@/lib/site-config";

import { getDictionary } from "./dictionaries";
import "../globals.css";

type LayoutProps = Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>;

const openGraphLocaleMap: Record<Locale, string> = {
  es: "es_ES",
  en: "en_US",
};

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    return {};
  }

  const dictionary = await getDictionary(lang);
  const metadataTitle = `${siteConfig.name} | ${dictionary.seo.title}`;
  const metadataDescription = dictionary.seo.description;

  return {
    metadataBase: new URL(getSiteUrl()),
    title: metadataTitle,
    description: metadataDescription,
    keywords: dictionary.seo.keywords,
    applicationName: siteConfig.name,
    category: "software",
    alternates: {
      canonical: `/${lang}`,
      languages: {
        es: "/es",
        en: "/en",
        "x-default": `/${defaultLocale}`,
      },
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      url: `/${lang}`,
      title: metadataTitle,
      description: metadataDescription,
      locale: openGraphLocaleMap[lang],
      alternateLocale: locales
        .filter((locale) => locale !== lang)
        .map((locale) => openGraphLocaleMap[locale]),
    },
    twitter: {
      card: "summary_large_image",
      title: metadataTitle,
      description: metadataDescription,
      creator: siteConfig.twitterHandle,
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  return (
    <html lang={lang} className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        {/*
          Marca el documento como "con JavaScript" antes de que se parsee el
          cuerpo. El estado oculto del revelado por scroll solo se aplica
          cuando este atributo existe: si el JS no corre (bloqueado, error de
          red o sin soporte) el contenido se muestra desde el primer HTML.

          El temporizador es la red de seguridad para el caso en que este
          script inline si corre pero la aplicacion no hidrata: si en 4 s no
          se cargo la app, se marca el fallback y todo el contenido se
          muestra igualmente. JsReady cancela el temporizador al hidratar.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'document.documentElement.setAttribute("data-js","true");window.__bukkyRevealFallback=setTimeout(function(){document.documentElement.setAttribute("data-js-fallback","true")},4000);',
          }}
        />
        <JsReady />
        {children}
      </body>
    </html>
  );
}
