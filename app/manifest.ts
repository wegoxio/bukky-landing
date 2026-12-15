import type { MetadataRoute } from "next";

import { defaultLocale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} | Sistema de reservas y agenda online`,
    short_name: siteConfig.name,
    description:
      "Software para agendar citas online, gestionar clientes, personal y servicios en negocios de servicios.",
    start_url: `/${defaultLocale}`,
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#111116",
    theme_color: "#1E1E1E",
    categories: ["business", "productivity"],
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
