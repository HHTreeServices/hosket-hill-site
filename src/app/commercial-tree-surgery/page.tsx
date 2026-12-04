import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { commercialHub } from "@/data/hubs";
import { ServiceHub } from "@/components/service/ServiceHub";

// Commercial hub: the shared hub template filled from commercialHub in src/data/hubs.ts.
export const metadata: Metadata = pageMetadata({
  title: commercialHub.metaTitle,
  description: commercialHub.metaDescription,
  path: commercialHub.path,
  image: commercialHub.hero.image,
});

export default function CommercialHubPage() {
  return <ServiceHub hub={commercialHub} />;
}
