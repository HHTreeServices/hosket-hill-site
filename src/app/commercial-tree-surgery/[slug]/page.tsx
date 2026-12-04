import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { commercialServices, type CommercialService, type ServiceDetail } from "@/data/commercial-services";
import { commercialHref } from "@/data/site";
import { ServicePage } from "@/components/service/ServicePage";

// Every commercial service page. Each one is the shared template filled from the
// service's `detail` in src/data/commercial-services.ts; adding a service page means
// adding its detail there. Services without a detail fall through to a 404.

// Every page here is prerendered from generateStaticParams, so the whole page depends on
// the slug by design. Opt out of instant-navigation validation rather than wrapping the
// entire page in a Suspense fallback (Next 16 "instant-shell-url-data").
export const instant = false;

type Full = CommercialService & { detail: ServiceDetail };
const withDetail = commercialServices.filter((s): s is Full => Boolean(s.detail));
const find = (slug: string) => withDetail.find((s) => s.slug === slug);

export function generateStaticParams() {
  return withDetail.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/commercial-tree-surgery/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = find(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.detail.metaTitle ?? service.detail.heading,
    description: service.detail.metaDescription,
    path: commercialHref(service.slug),
    image: service.detail.heroImage,
  });
}

export default async function CommercialServiceRoute({ params }: PageProps<"/commercial-tree-surgery/[slug]">) {
  const { slug } = await params;
  const service = find(slug);
  if (!service) notFound();
  return <ServicePage service={service} section="commercial" />;
}
