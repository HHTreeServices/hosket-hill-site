import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { services, type Service, type ServiceDetail } from "@/data/services";
import { residentialHref } from "@/data/site";
import { ServicePage } from "@/components/service/ServicePage";

// Every residential service page. Each one is the shared service template filled from the
// service's `detail` in src/data/services.ts. Services without a detail have no page (404).

// Prerendered from generateStaticParams, so the whole page depends on the slug by design
// (see the note on the commercial route).
export const instant = false;

type Full = Service & { detail: ServiceDetail };
const withDetail = services.filter((s): s is Full => Boolean(s.detail));
const find = (slug: string) => withDetail.find((s) => s.slug === slug);

export function generateStaticParams() {
  return withDetail.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/residential-tree-surgery/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = find(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.detail.metaTitle ?? service.detail.heading,
    description: service.detail.metaDescription,
    path: residentialHref(service.slug),
    image: service.detail.heroImage,
  });
}

export default async function ResidentialServiceRoute({ params }: PageProps<"/residential-tree-surgery/[slug]">) {
  const { slug } = await params;
  const service = find(slug);
  if (!service) notFound();
  return <ServicePage service={service} section="residential" />;
}
