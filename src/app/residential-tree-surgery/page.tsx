import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { residentialHub } from "@/data/hubs";
import { ServiceHub } from "@/components/service/ServiceHub";

// Residential hub: the shared hub template filled from residentialHub in src/data/hubs.ts.
export const metadata: Metadata = pageMetadata({
  title: residentialHub.metaTitle,
  description: residentialHub.metaDescription,
  path: residentialHub.path,
  image: residentialHub.hero.image,
});

export default function ResidentialHubPage() {
  return <ServiceHub hub={residentialHub} />;
}
