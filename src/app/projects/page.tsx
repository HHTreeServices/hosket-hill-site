import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { projects } from "@/data/projects";
import { paths } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { QuoteCta } from "@/components/home/QuoteCta";
import { ChevronRight } from "@/components/Icons";
import { BtnLabel } from "@/components/BtnLabel";

// Projects index: one grid of equal cards, two across, in the order of
// src/data/projects.ts. Each card carries a small label for the kind of job. Each card opens the job's case study page. Add category tabs
// once there are eight or more jobs.

export const metadata: Metadata = pageMetadata({
  title: "Tree surgery projects across Cumbria",
  description:
    // DRAFT
    "Recent tree work around Carlisle: an avenue of trees shaped, a field edge cleared, a tree felled beside a lane and a garden tree's crown reduced.",
  path: paths.projects,
});

export default function ProjectsPage() {

  return (
    <>
      <PageHero
        label="Our work"
        title="Tree surgery projects across Cumbria and the North West"
        intro={
          <>
            {/* DRAFT */}
            Recent jobs from around Carlisle and Cumbria, each with the site, the method, the kit we used and the result.
          </>
        }
        actions={
          <>
            <Link href="/contact#quote" className="btn btn-amber">
              <BtnLabel>Get a quote</BtnLabel>
            </Link>
            <Link href="#projects" className="link-arrow text-cream transition-colors hover:text-amber sm:text-lg">
              See the work <ChevronRight />
            </Link>
          </>
        }
        // Still from Joe's drone footage
        image={{
          src: "/images/client/field-edge-clearance.jpg",
          alt: "Our digger feeding brash into the chipper behind the Unimog while clearing a field edge",
          position: "50% 50%",
        }}
      />

      <section id="projects" className="section scroll-mt-20">
        <div className="container">
          <div>
            <SectionHeading
              title="Recent projects"
              intro={
                <>
                  {/* DRAFT */}
                  An avenue shaped, a field edge cleared, a tree felled beside a lane and a garden tree reduced.
                </>
              }
            />
          </div>
          <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-16">
            {projects.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} sizes="(min-width: 1312px) 40rem, (min-width: 640px) 50vw, 100vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <QuoteCta />
    </>
  );
}
