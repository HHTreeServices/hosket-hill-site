import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, type Project } from "@/data/projects";
import { commercialServices } from "@/data/commercial-services";
import { services } from "@/data/services";
import { machinery } from "@/data/machinery";
import { reviews } from "@/data/reviews";
import { commercialHref, paths, projectHref, residentialHref, site } from "@/data/site";
import { SectionHeading } from "@/components/SectionHeading";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { BeforeAfter } from "@/components/BeforeAfter";
import { LoopVideo } from "@/components/LoopVideo";
import { QuoteSection } from "@/components/service/QuoteSection";
import { ChevronRight } from "@/components/Icons";
import { ReviewQuote } from "@/components/ReviewQuote";

// Project case study page: a plain header with the key facts beside the
// title, the job's photos or clip at their own shape, the job
// in three short parts, then other projects as cards and the quote form. Every part
// renders from data, so a new project is one entry in src/data/projects.ts. Placeholder
// projects are kept out of search results until a real write-up replaces them.

// Prerendered from generateStaticParams, so the page depends on the slug by design.
export const instant = false;

const find = (slug: string) => projects.find((p) => p.slug === slug);

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = find(slug);
  if (!project) return {};
  // Placeholder pages stay out of Google until Joe's write-up and photos are in
  return pageMetadata({
    title: project.placeholder ? "Project" : project.title,
    description: project.placeholder ? undefined : project.summary,
    path: projectHref(project.slug),
    image: project.image,
    noindex: project.placeholder,
  });
}

function serviceFor(p: Project) {
  const list = p.service.section === "commercial" ? commercialServices : services;
  const s = list.find((x) => x.slug === p.service.slug);
  if (!s) return undefined;
  const href = p.service.section === "commercial" ? commercialHref(s.slug) : residentialHref(s.slug);
  return { title: s.title, href };
}

function Photo({
  photo,
  label,
  className,
  sizes,
}: {
  photo?: Project["image"];
  label: string;
  className: string;
  sizes: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-cream-3 ${className}`}>
      {photo ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          className="object-cover"
          style={{ objectPosition: photo.position ?? "center" }}
        />
      ) : (
        <ImagePlaceholder label={label} className="absolute inset-0" />
      )}
    </div>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = find(slug);
  if (!project) notFound();

  const service = serviceFor(project);
  const kit = project.kit.map((k) => machinery.find((m) => m.slug === k)).filter((m) => m !== undefined);
  const review = project.review ? reviews.find((r) => r.name === project.review) : undefined;
  const parts = [
    { title: "The job", text: project.sections?.job },
    { title: "How we did it", text: project.sections?.approach },
  ].filter((s) => s.text);
  const result = project.sections?.result;
  // Related: same category first, then the rest, up to three
  const others = projects.filter((p) => p.slug !== project.slug);
  const related = [
    ...others.filter((p) => p.category === project.category),
    ...others.filter((p) => p.category !== project.category),
  ].slice(0, 3);

  const pair =
    project.before && project.after
      ? { before: project.before, after: project.after, mode: project.compare ?? ("pair" as const) }
      : undefined;
  // The pair leads the page unless a wide clip took the top slot
  const pairBelow = Boolean(pair) && project.video?.shape === "wide";
  const noMedia = !pair && !project.video && !project.image;
  const gallery = project.gallery ?? [];

  const facts: { label: string; value: ReactNode }[] = [
    ...(project.town ? [{ label: "Location", value: project.town }] : []),
    { label: "Client", value: project.clientType },
    {
      label: "Service",
      value: service ? (
        <Link
          href={service.href}
          className="underline decoration-1 underline-offset-4 transition-colors hover:text-forest-600 hover:decoration-amber"
        >
          {service.title}
        </Link>
      ) : (
        project.category
      ),
    },
    {
      label: "Kit used",
      value:
        kit.length > 0 ? (
          <span className="flex flex-wrap gap-x-3 gap-y-1">
            {kit.map((m) => (
              <Link
                key={m.slug}
                href={`/machinery#${m.slug}`}
                className="underline decoration-1 underline-offset-4 transition-colors hover:text-forest-600 hover:decoration-amber"
              >
                {m.name}
              </Link>
            ))}
          </span>
        ) : (
          "[PLACEHOLDER: kit used]"
        ),
    },
    ...(project.year ? [{ label: "Year", value: project.year }] : []),
    ...(project.duration ? [{ label: "Time on site", value: project.duration }] : []),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${site.url}${paths.projects}` },
      { "@type": "ListItem", position: 3, name: project.title, item: `${site.url}${projectHref(project.slug)}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Title, summary and the key facts beside it */}
      <section className="section !pb-12 lg:!pb-16">
        <div className="container">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href={paths.projects} className="transition-colors hover:text-forest-800">
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-forest-800">{project.category}</li>
            </ol>
          </nav>
          <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
            <div>
              <SectionHeading
                as="h1"
                label={project.category}
                title={project.title}
                intro={project.summary}
              />
            </div>
            <div>
              <dl className="border-t border-ink/15">
                {facts.map((f) => (
                  <div
                    key={f.label}
                    className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4 border-b border-ink/15 py-3.5"
                  >
                    <dt className="pt-0.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
                      {f.label}
                    </dt>
                    <dd className="font-display font-semibold text-forest-800">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* The job's photos or clip, each at its own shape so nothing is cropped.
          A tall phone clip sits beside the before and after, all three at 9:16; a wide clip runs
          the full width at 16:9; otherwise the before and after lead at the 3:4 of Joe's phone
          photos. With none of those, the main photo (or a grey placeholder) shows instead. */}
      <div className="container">
        {project.video?.shape === "tall" ? (
          <div className="grid gap-3 sm:gap-4 sm:grid-cols-3">
            <div className="relative aspect-[9/16] overflow-hidden bg-forest-900">
              <Image src={project.video.poster} alt={project.image?.alt ?? ""} fill sizes="(min-width: 1312px) 27rem, (min-width: 640px) 33vw, 100vw" className="object-cover" />
              <LoopVideo src={project.video.src} phoneSrc={project.video.phoneSrc} buttonPosition="bottom-4 right-4" />
            </div>
            {pair && (
              <BeforeAfter
                pair={pair}
                sizes="(min-width: 1312px) 27rem, (min-width: 640px) 33vw, 50vw"
                aspect="aspect-[9/16]"
                className="sm:col-span-2"
              />
            )}
          </div>
        ) : project.video ? (
          <div className="relative aspect-video overflow-hidden bg-forest-900">
            <Image src={project.video.poster} alt={project.image?.alt ?? ""} fill sizes="(min-width: 1312px) 82rem, 100vw" className="object-cover" />
            <LoopVideo src={project.video.src} phoneSrc={project.video.phoneSrc} buttonPosition="bottom-4 right-4" />
          </div>
        ) : pair ? (
          <BeforeAfter pair={pair} sizes="(min-width: 1312px) 41rem, 50vw" aspect="aspect-[3/4]" />
        ) : (
          <Photo
            photo={project.image}
            label="main project photo"
            className="aspect-[4/3] sm:aspect-video"
            sizes="(min-width: 1312px) 82rem, 100vw"
          />
        )}
      </div>

      {/* The job and how we did it side by side, then the result pulled out large in a tan
          panel as the payoff (option C) */}
      {(parts.length > 0 || result) && (
        <section className="section">
          <div className="container">
            {parts.length > 0 && (
              <div className="grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
                {parts.map((s) => (
                  <div key={s.title} className="border-t border-ink/15 pt-6 lg:pt-7">
                    <h2 className="font-display text-[1.625rem] font-extrabold leading-tight tracking-[-0.02em] text-forest-800">
                      {s.title}
                    </h2>
                    <p className="lede mt-3 max-w-[36rem] text-ink/80">{s.text}</p>
                  </div>
                ))}
              </div>
            )}
            {result && (
              <div
                className={`grid gap-3 border-l-4 border-amber bg-cream-2 px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-16 lg:px-16 lg:py-14 ${parts.length > 0 ? "mt-10 lg:mt-14" : ""}`}
              >
                <h2 className="font-display text-[1.625rem] font-extrabold leading-tight tracking-[-0.02em] text-forest-800">
                  The result
                </h2>
                <p className="font-display text-[clamp(1.375rem,2.3vw,2.125rem)] font-bold leading-[1.3] tracking-[-0.02em] text-forest-800 [text-wrap:pretty]">
                  {result}
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Before and after, when the top of the page showed a wide clip instead (at 3:4), and any
          extra photos (16:9 drone stills). Grey placeholders only on a project with no media yet. */}
      {(pairBelow || noMedia || gallery.length > 0) && (
        <section className="pb-16 lg:pb-24">
          {pairBelow && pair ? (
            <div className="container">
              <BeforeAfter pair={pair} sizes="(min-width: 1312px) 41rem, 50vw" aspect="aspect-[3/4]" />
            </div>
          ) : noMedia ? (
            <div className="container grid gap-6 sm:grid-cols-2">
              {(["Before", "After"] as const).map((label) => (
                <figure key={label}>
                  <Photo
                    label={`${label.toLowerCase()} photo`}
                    className="aspect-[4/3]"
                    sizes="(min-width: 640px) 45vw, 100vw"
                  />
                  <figcaption className="mt-3 dot-label text-forest-700">{label}</figcaption>
                </figure>
              ))}
            </div>
          ) : null}
          {gallery.length > 0 && (
            <div className={`container grid gap-3 sm:grid-cols-2 sm:gap-4 ${pairBelow || noMedia ? "mt-4" : ""}`}>
              {gallery.map((g) => (
                <Photo
                  key={g.src}
                  photo={g}
                  label="project photo"
                  className="aspect-video"
                  sizes="(min-width: 1312px) 41rem, (min-width: 640px) 50vw, 100vw"
                />
              ))}
            </div>
          )}
        </section>
      )}

      {review && (
        <section className="bg-forest-800 py-16 text-cream lg:py-24">
          <div className="container">
            <ReviewQuote review={review} tone="dark" className="max-w-[52rem]" />
          </div>
        </section>
      )}

      {/* More projects, as the same cards as the index */}
      {related.length > 0 && (
        <section className="section border-t border-ink/10">
          <div className="container">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading title="Other projects" />
              <div className="flex flex-wrap gap-x-8 gap-y-3">
                {service && (
                  <Link
                    href={service.href}
                    className="link-arrow text-forest-800 transition-colors hover:text-forest-600"
                  >
                    {service.title} <ChevronRight />
                  </Link>
                )}
                <Link
                  href={paths.projects}
                  className="link-arrow text-forest-800 transition-colors hover:text-forest-600"
                >
                  All projects <ChevronRight />
                </Link>
              </div>
            </div>
            <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
              {related.map((p, i) => (
                // In the two-column tablet grid a third card would sit alone on its row
                <li key={p.slug} className={i === 2 ? "sm:max-lg:hidden" : undefined}>
                  <ProjectCard project={p} sizes="(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 100vw" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <QuoteSection
        title="Got a similar job?"
        intro="Send the form, call or WhatsApp us with a few photos. We'll arrange a visit and send a free written quote."
        jobType={project.commercial ? "commercial" : "residential"}
      />
    </>
  );
}
