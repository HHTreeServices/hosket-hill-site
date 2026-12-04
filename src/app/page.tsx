import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { SplitCards } from "@/components/home/SplitCards";
import { CommercialFleet } from "@/components/home/CommercialFleet";
import { ResidentialBand } from "@/components/home/ResidentialBand";
import { Projects } from "@/components/home/Projects";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ReviewsStrip } from "@/components/home/ReviewsStrip";
import { QuoteCta } from "@/components/home/QuoteCta";

export const metadata: Metadata = pageMetadata({
  // DRAFT: search term first, brand second (3 Dec 2026)
  title: "Tree surgeons in Carlisle and Cumbria | Hosket Hill",
  absoluteTitle: true,
  description:
    "Commercial and residential tree surgery across Cumbria and the Lake District: site clearance, crane removals, hedges, pruning and 24/7 emergency call-outs.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <SplitCards />
      <CommercialFleet />
      <ResidentialBand />
      <Projects />
      <HowItWorks />
      <ReviewsStrip />
      <QuoteCta />
    </>
  );
}
