import type { MetadataRoute } from "next";
import { commercialServices } from "@/data/commercial-services";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { commercialHref, paths, projectHref, residentialHref, site } from "@/data/site";

// /sitemap.xml, built from the data so new services and projects appear automatically.
// Placeholder projects are left out (their pages are noindex until real content is in).
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${site.url}${path === "/" ? "" : path}`;
  const pages = [
    "/",
    paths.commercial,
    ...commercialServices.filter((s) => s.detail).map((s) => commercialHref(s.slug)),
    paths.residential,
    ...services.filter((s) => s.detail).map((s) => residentialHref(s.slug)),
    paths.projects,
    ...projects.filter((p) => !p.placeholder).map((p) => projectHref(p.slug)),
    "/machinery",
    "/reviews",
    "/about",
    "/contact",
    "/privacy-policy",
  ];
  return pages.map((path) => ({
    url: url(path),
    // A rough guide only: Google mostly ignores these, other crawlers still read them
    priority: path === "/" ? 1 : path === "/privacy-policy" ? 0.3 : 0.8,
  }));
}
