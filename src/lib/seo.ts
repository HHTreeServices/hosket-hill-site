import type { Metadata } from "next";
import { site } from "@/data/site";

// One place to build a page's search and social metadata: title, description, canonical
// URL, Open Graph and Twitter cards, and an optional noindex. Titles get the site template
// (" | Hosket Hill") from the root layout; keep the page part under about 46 characters so
// the whole title stays within Google's ~60, and descriptions under 160 characters.

type Image = { src: string; alt: string };

// Shared preview image for pages without a photo of their own (2:1, the fleet in the yard).
export const defaultShareImage = {
  url: "/images/source/fleet-unimog-crane.jpg",
  width: 2400,
  height: 1200,
  alt: "The Hosket Hill fleet in the yard: Unimog with timber crane, digger and chipper",
};

export function pageMetadata({
  title,
  description,
  path,
  image,
  noindex = false,
  absoluteTitle = false,
}: {
  title: string;
  description?: string;
  path: string;
  /** Page photo for link previews; falls back to the fleet photo. */
  image?: Image;
  /** Keep the page out of search results (placeholder pages). */
  noindex?: boolean;
  /** Use the title as-is, without the site name template (homepage). */
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.shortName}`;
  const images = image ? [{ url: image.src, alt: image.alt }] : [defaultShareImage];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_GB",
      title: fullTitle,
      description,
      url: path,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: images.map((i) => i.url),
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
