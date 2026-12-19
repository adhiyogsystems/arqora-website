import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  agentRules: false,
  poweredByHeader: false,
  experimental: {
    // English and German have separate root layouts, so unmatched URLs need a global 404.
    globalNotFound: true,
  },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // The old Vercel address keeps working, but sends people (and Google) to the real domain.
    return [
      // The template gallery became the website builder.
      { source: "/templates", destination: "/website-builder", permanent: true },
      { source: "/de/templates", destination: "/de/website-builder", permanent: true },
      {
        source: "/:path*",
        has: [{ type: "host", value: "arqoratech.vercel.app" }],
        destination: "https://www.arqoratech.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // The website builder shows demo sites in a live preview frame on our own pages.
      { source: "/demo/:path*", headers: [{ key: "X-Frame-Options", value: "SAMEORIGIN" }] },
    ];
  },
};

export default nextConfig;
