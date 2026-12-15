import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      // The "Bukky para negocios" page used to live in /public/sales and was
      // loaded through an iframe. It is now rendered by /es/sales.
      { source: "/sales", destination: "/es/sales", permanent: true },
      { source: "/sales/index.html", destination: "/es/sales", permanent: true },
      { source: "/piloto", destination: "/es/sales", permanent: true },
      { source: "/es/piloto", destination: "/es/sales", permanent: true },
      { source: "/es/piloto/", destination: "/es/sales", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
    ];
  },
};

export default nextConfig;
