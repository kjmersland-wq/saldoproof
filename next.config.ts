import type { NextConfig } from "next";
import { EN_GUIDE_SLUGS } from "./content/guides/en-slugs";

const API_ORIGIN = process.env.SALDOPROOF_API_ORIGIN ?? "http://127.0.0.1:8000";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // English lives at the root: "/", "/legal/*", "/contact" and the guide pages are served by the [locale]=en routes.
  // In production Vercel routes /api/* to the Python functions; in `next dev` we proxy
  // them to `python scripts/dev_api.py`.
  async rewrites() {
    const locale = [
      { source: "/", destination: "/en" },
      { source: "/legal/:doc(imprint|privacy|terms|cookies)", destination: "/en/legal/:doc" },
      { source: "/contact", destination: "/en/contact" },
      ...EN_GUIDE_SLUGS.map((slug) => ({ source: `/${slug}`, destination: `/en/${slug}` })),
    ];
    if (process.env.NODE_ENV !== "development") return { beforeFiles: locale };
    return {
      beforeFiles: [
        ...locale,
        { source: "/api/verify", destination: `${API_ORIGIN}/api/verify` },
        { source: "/api/activate-license", destination: `${API_ORIGIN}/api/activate-license` },
      ],
    };
  },
  // Keep a single URL per page: /en is the root.
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
