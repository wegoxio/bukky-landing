import { notFound } from "next/navigation";

import {
  ogImageContentType,
  ogImageSize,
  renderOgImage,
} from "@/components/seo/opengraph-image";
import { isValidLocale, locales } from "@/lib/i18n";

import { getDictionary } from "./dictionaries";

export const alt = "Bukky";
export const size = ogImageSize;
export const contentType = ogImageContentType;
export const runtime = "nodejs";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);

  return renderOgImage({
    title: dictionary.seo.ogTitle,
    description: dictionary.seo.ogDescription,
    badge: dictionary.seo.ogBadge,
  });
}
