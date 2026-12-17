import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/(imagens|videos)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
  // URLs da antiga loja Shopify (higitirso.com) e da versão EN anterior: redirecionar para não perder tráfego nem posicionamento.
  async redirects() {
    return [
      { source: "/products/:path*", destination: "/solucoes", permanent: true },
      { source: "/collections/:path*", destination: "/solucoes", permanent: true },
      { source: "/collections", destination: "/solucoes", permanent: true },
      { source: "/pages/contact", destination: "/contactos", permanent: true },
      { source: "/pages/:path*", destination: "/empresa", permanent: true },
      { source: "/blogs/:path*", destination: "/blog", permanent: true },
      { source: "/cart", destination: "/contactos", permanent: true },
      { source: "/account/:path*", destination: "/contactos", permanent: true },
      { source: "/en", destination: "/", permanent: false },
      { source: "/en/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
