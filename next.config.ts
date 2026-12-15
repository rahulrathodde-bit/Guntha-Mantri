import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

/** STATIC_PREVIEW=1 builds a static, API-less preview (used for the hosted design preview only). */
const staticPreview = process.env.STATIC_PREVIEW === "1";

const nextConfig: NextConfig = {
  ...(staticPreview ? { output: "export" as const, trailingSlash: true, distDir: "out-build" } : {}),
  // Cache Components / PPR for the production build; static export does not support them yet.
  cacheComponents: !staticPreview,
  partialPrefetching: !staticPreview,
  poweredByHeader: false,
  images: {
    unoptimized: staticPreview,
    formats: ["image/avif", "image/webp"],
    // Add your image CDN / Supabase storage host here when real photos are hosted remotely.
    remotePatterns: [{ protocol: "https", hostname: "**.supabase.co" }],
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
    if (staticPreview) return [];
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/img/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    if (staticPreview) return [];
    // Clean-URL redirects for common alternate spellings and legacy WordPress URLs.
    return [
      { source: "/property/:slug", destination: "/properties/:slug", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/mumbai-3", destination: "/mumbai-3-0", permanent: true },
      { source: "/third-mumbai", destination: "/mumbai-3-0", permanent: true },
      { source: "/tisari-mumbai", destination: "/mumbai-3-0", permanent: true },
      { source: "/guides/:slug", destination: "/buyers-guide/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
