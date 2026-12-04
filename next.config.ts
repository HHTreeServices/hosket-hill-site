import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Keep every address except the real domain out of search results: the Vercel preview
  // links (e.g. hosket-hill.vercel.app) and localhost get a noindex header. The live
  // domain is unaffected.
  async headers() {
    return [
      {
        source: "/:path*",
        missing: [{ type: "host", value: "(www\\.)?hoskethilltreeservices\\.com" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  // Old Wix URLs.
  async redirects() {
    const map: Record<string, string> = {
      "/about-us": "/about",
      "/services-2": "/residential-tree-surgery",
      "/projects-2": "/reviews",
      "/contact-us": "/contact",
      "/about-1": "/projects",
      "/about-3": "/projects",
      "/about-3-1": "/projects",
      "/about-3-2": "/projects",
      "/about-3-3": "/projects",
      "/about-3-4": "/machinery",
      "/coming-soon": "/",
      // Interim URLs used during the build, before the keyword-led paths (8 Nov 2026)
      "/commercial": "/commercial-tree-surgery",
      "/services": "/residential-tree-surgery",
    };
    return Object.entries(map).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
