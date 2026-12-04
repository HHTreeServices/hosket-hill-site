import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// /robots.txt: every page may be crawled, search and AI crawlers alike; the quote form's
// endpoint (/api/) is left out. Points crawlers at the sitemap. The summary for AI
// assistants is /llms.txt. Preview and localhost addresses are kept out of search results
// by the X-Robots-Tag header in next.config.ts, not here.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
