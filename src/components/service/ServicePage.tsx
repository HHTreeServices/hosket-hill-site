import Image from "next/image";
import Link from "next/link";
import { commercialServices } from "@/data/commercial-services";
import { services as residentialServices } from "@/data/services";
import type { ServiceDetail } from "@/data/service-detail";
import { machinery } from "@/data/machinery";
import { reviews } from "@/data/reviews";
import { commercialHref, paths, residentialHref, site, whatsappUrl } from "@/data/site";
import type { JobType } from "@/lib/quote";
import { PageHero } from "../PageHero";
import { SectionHeading } from "../SectionHeading";
import { BeforeAfter } from "../BeforeAfter";
import { ImagePlaceholder } from "../ImagePlaceholder";
import { QuoteSection } from "./QuoteSection";
import { WorkIcon } from "../WorkIcons";
import { ArrowRight, ChevronRight, Phone, WhatsApp } from "../Icons";
import { ReviewQuote } from "../ReviewQuote";
import { BtnLabel } from "../BtnLabel";

// Service page template for both sections.
// Every service page is this component plus its `detail` data in
// src/data/commercial-services.ts or src/data/services.ts. Sections, top to bottom:
//   hero (breadcrumb, H1 with service and area) > trust strip > what we clear and who
//   it's for (commercial) > why Hosket Hill (dark band, with a real review) > how it runs (numbered
//   steps beside a pinned photo) > kit on the job (links to /machinery) > FAQ > other
//   services in the same section > quote form, with its heading pinned beside the form.
// Square throughout, per the site rules. Section headings use SectionHeading.

const pad = (n: number) => String(n).padStart(2, "0");

type ServiceSection = JobType; // "commercial" | "residential"

const sections = {
  commercial: {
    name: "Commercial",
    label: "Commercial services",
    path: paths.commercial,
    href: commercialHref,
    list: commercialServices,
    trust: "Own fleet and crane access",
  },
  residential: {
    name: "Residential",
    label: "Residential services",
    path: paths.residential,
    href: residentialHref,
    list: residentialServices,
    trust: `${site.customers} happy customers`,
  },
} as const;

type PageService = { slug: string; title: string; detail: ServiceDetail };

export function ServicePage({ service, section }: { service: PageService; section: ServiceSection }) {
  const d = service.detail;
  const sec = sections[section];
  const url = `${site.url}${sec.href(service.slug)}`;
  const review = d.why.review ? reviews.find((r) => r.name === d.why.review) : undefined;
  const others = sec.list.filter((s) => s.slug !== service.slug);
  // Pin the includes heading only when the list beside it is clearly longer.
  // Rough list height at desktop: about 82px a titled row plus 26px a line of body
  // text (about 86 characters a line), 58px a short row. Checked against the measured pages:
  // pruning, hedges, emergency and stumps pin (stumps added by); tree
  // removal and the commercial lists don't.
  const listHeight = d.includes.items.reduce(
    (n, item) => n + (typeof item === "string" ? 58 : 82 + 26 * Math.ceil(item.body.length / 86)),
    0,
  );
  const pinIncludes = listHeight > 550;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      serviceType: service.title,
      description: d.intro,
      image: `${site.url}${d.heroImage.src}`,
      provider: { "@id": `${site.url}/#business` },
      areaServed: [site.region, "North West England"],
      url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        {
          "@type": "ListItem",
          position: 2,
          name: sec.name,
          item: `${site.url}${sec.path}`,
        },
        { "@type": "ListItem", position: 3, name: service.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: d.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        crumbs={[{ label: sec.name, href: sec.path }, { label: service.title }]}
        label={sec.label}
        title={d.heading}
        intro={d.intro}
        actions={
          <>
            {d.urgent ? (
              <a href={`tel:${site.phoneTel}`} className="btn btn-amber">
                <BtnLabel>
                  <Phone /> Call {site.phone}
                </BtnLabel>
              </a>
            ) : (
              <Link href="#quote" className="btn btn-amber">
                <BtnLabel>Get a quote</BtnLabel>
              </Link>
            )}
            <Link href="#process" className="link-arrow text-cream transition-colors hover:text-amber sm:text-lg">
              How it works <ChevronRight />
            </Link>
          </>
        }
        image={d.heroImage}
      />

      <TrustStrip second={sec.trust} />

      {/* What we clear, and who it's for. The heading column stays pinned beside a long list (pinIncludes) */}
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start lg:gap-20">
          <div className={pinIncludes ? "lg:sticky lg:top-28" : undefined}>
            <SectionHeading title={d.includes.title} intro={d.includes.intro} />
            {d.includes.forWho && (
              <>
                <p className="mt-9 font-display text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
                  {d.includes.forWhoLabel ?? "Who it's for"}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {d.includes.forWho.map((w) => (
                    <li
                      key={w}
                      className="border border-ink/15 px-3.5 py-2 font-display text-sm font-semibold text-forest-800"
                    >
                      {w}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <div>
            <ul className="border-t border-ink/10">
              {/* Hover on every row: an amber line along the bottom rule and the number turns amber, as on the steps below */}
              {d.includes.items.map((item, i) =>
                typeof item === "string" ? (
                  <li key={item} className="group relative flex items-baseline gap-5 border-b border-ink/10 py-4">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-amber transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-x-100 motion-reduce:transition-none"
                    />
                    <span className="w-6 shrink-0 font-display text-sm font-semibold text-forest-800/40 transition-colors duration-300 group-hover:text-amber-deep">
                      {pad(i + 1)}
                    </span>
                    <span className="font-display text-lg font-semibold leading-snug text-forest-800">{item}</span>
                  </li>
                ) : (
                  // A title and a sentence, numbered like the short rows
                  <li key={item.title} className="group relative flex items-baseline gap-5 border-b border-ink/10 py-6">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-amber transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-x-100 motion-reduce:transition-none"
                    />
                    <span className="w-6 shrink-0 font-display text-sm font-semibold text-forest-800/40 transition-colors duration-300 group-hover:text-amber-deep">
                      {pad(i + 1)}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold leading-tight text-forest-800">{item.title}</h3>
                      <p className="mt-2 max-w-[36rem] text-ink-soft">{item.body}</p>
                    </div>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </section>

      {/* Why Hosket Hill */}
      <section className="section bg-forest-800 text-cream">
        <div className="container">
          <div>
            <SectionHeading dark title={d.why.title} />
          </div>
          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {d.why.points.map((p) => (
              <li key={p.title} className="group relative border-t-2 border-cream/20 pt-5">
                {/* Hover: an amber line draws along the top rule and the title turns amber */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -top-0.5 h-0.5 origin-left scale-x-0 bg-amber transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-x-100 motion-reduce:transition-none"
                />
                <WorkIcon name={p.icon ?? "leaf"} className="h-8 w-8 text-amber" />
                <h3 className="mt-4 font-display text-xl font-bold leading-tight transition-colors duration-300 group-hover:text-amber">
                  {p.title}
                </h3>
                <p className="mt-2 text-cream/75">{p.body}</p>
              </li>
            ))}
          </ul>
          {review && (
            <div className="mt-14 lg:mt-16">
              <ReviewQuote review={review} tone="dark" className="max-w-[52rem]" />
            </div>
          )}
        </div>
      </section>

      {/* How it runs: pinned photo beside numbered steps */}
      {/* Not pinned: the two columns are the same height, so the photo
          grows to fill beside a long list of steps and the steps spread out beside a tall
          heading, whatever each page holds. */}
      <section id="process" className="section scroll-mt-20">
        <div className="container grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div className="lg:flex lg:flex-col">
            <SectionHeading title={d.process.title} intro={d.process.intro} />
            <div className="img-zoom relative mt-10 hidden min-h-[20rem] flex-1 overflow-hidden lg:block">
              <Image
                src={d.process.image.src}
                alt={d.process.image.alt}
                fill
                sizes="45vw"
                className="object-cover"
                style={{ objectPosition: d.process.image.position ?? "center" }}
              />
            </div>
          </div>
          <ol className="border-t border-ink/10 lg:flex lg:flex-col">
            {d.process.steps.map((s, i) => (
              <li
                key={s.title}
                className="group relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 border-b border-ink/10 py-7 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:py-8 lg:flex-1 lg:content-center"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-amber transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-x-100 motion-reduce:transition-none"
                />
                <span
                  aria-hidden="true"
                  className="font-display text-3xl font-bold leading-none text-forest-800/25 transition-colors duration-300 group-hover:text-amber sm:text-4xl"
                >
                  {pad(i + 1)}
                </span>
                <div>
                  <h3 className="h-card text-2xl text-forest-800">
                    <span className="sr-only">Step {i + 1}: </span>
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-md text-ink-soft">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Before and after, where we have photos of a real job */}
      {d.beforeAfter && (
        <section className="section">
          <div className="container grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-20">
            <SectionHeading title={d.beforeAfter.title} intro={d.beforeAfter.intro} />
            <BeforeAfter
              pair={d.beforeAfter.pair}
              sizes={d.beforeAfter.pair.mode === "slider" ? "(min-width: 1024px) 34rem, 100vw" : "(min-width: 1024px) 23vw, 50vw"}
              className={d.beforeAfter.pair.mode === "slider" ? "mx-auto w-full max-w-[34rem]" : "w-full"}
            />
          </div>
        </section>
      )}

      {/* Kit on the job */}
      <section className="section">
        <div className="container">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <SectionHeading title="The machines we use" intro={d.kitIntro} />
            </div>
            <div className="shrink-0">
              <Link href="/machinery" className="btn btn-outline-ink">
                <BtnLabel>See all our machinery</BtnLabel>
              </Link>
            </div>
          </div>
          {/* Four machines sit four across; otherwise three per row */}
          <ul
            className={`mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-14 ${d.kit.length === 4 ? "lg:grid-cols-4" : d.kit.length === 3 ? "md:grid-cols-3" : "lg:grid-cols-3"}`}
          >
            {d.kit.map((k) => {
              const m = machinery.find((x) => x.slug === k.slug);
              if (!m) return null;
              return (
                <li key={k.slug}>
                  <Link href={`/machinery#${m.slug}`} className="group block">
                    {m.image ? (
                      <div className="img-zoom relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={m.image.src}
                          alt={m.image.alt}
                          fill
                          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                          className="object-cover"
                          style={{
                            objectPosition: m.image.position ?? "center",
                          }}
                        />
                      </div>
                    ) : (
                      <ImagePlaceholder label={m.photoNeeded ?? m.name.toLowerCase()} className="aspect-[4/3] w-full" />
                    )}
                    <p className="mt-5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
                      {m.owned ? "Our fleet" : "Brought in"}
                    </p>
                    {/* Arrow sits after the last word, even when the name wraps */}
                    <h3 className="mt-1.5 font-display text-[1.375rem] font-bold leading-tight text-forest-800">
                      {m.name}
                      <ArrowRight className="ml-2 inline-block h-4 w-4 -translate-y-px align-middle transition-transform duration-300 group-hover:translate-x-1 group-hover:text-amber-deep" />
                    </h3>
                    <p className="mt-1.5 text-ink-soft">{k.role}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:items-start lg:gap-20">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              title="Common questions"
              intro={
                <>
                  Have a question that isn&apos;t covered here?
                  <br />
                  Get in touch and we&apos;ll answer it.
                </>
              }
              actions={
                d.urgent ? (
                  // A lone call button became WhatsApp; the phone number
                  // is still in the hero and the quote section below.
                  <a href={whatsappUrl()} target="_blank" rel="noopener" className="btn btn-amber">
                    <BtnLabel>
                      <WhatsApp /> Message us on WhatsApp
                    </BtnLabel>
                  </a>
                ) : (
                  <Link href="#quote" className="btn btn-amber">
                    <BtnLabel>Get a free quote</BtnLabel>
                  </Link>
                )
              }
            />
          </div>
          <div>
            <div className="border-t border-ink/15">
              {d.faqs.map((f) => (
                <details key={f.q} className="group border-b border-ink/15">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-bold text-forest-800 sm:text-xl [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-forest-800/20 transition-colors group-open:border-amber group-open:bg-amber"
                    >
                      <span className="absolute h-0.5 w-3.5 bg-forest-800" />
                      <span className="absolute h-3.5 w-0.5 bg-forest-800 transition-transform duration-300 group-open:scale-y-0" />
                    </span>
                  </summary>
                  <p className="max-w-[44rem] pb-6 pr-14 text-ink-soft">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Other services in the same section */}
      <section className="border-t border-ink/10 py-14 lg:py-16">
        <div className="container">
          <p className="dot-label text-forest-700">Other {sec.name.toLowerCase()} services</p>
          <ul className="mt-6 grid border-t border-ink/10 sm:grid-cols-2 sm:gap-x-10">
            {others.map((s) => (
              <li key={s.slug} className="border-b border-ink/10">
                <Link
                  href={sec.href(s.slug)}
                  className="group flex items-center justify-between gap-4 py-4 font-display text-lg font-semibold text-forest-800 transition-colors hover:text-forest-600"
                >
                  {s.title}
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-amber-deep" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <QuoteSection
        title={d.quoteTitle ?? `Get a quote for ${service.title.toLowerCase()}`}
        intro={d.quoteIntro}
        jobType={section}
      />
    </>
  );
}

/* Small trust strip under the hero, same facts as the homepage hero line. */
function TrustStrip({ second }: { second: string }) {
  const items = [
    `${site.experience[0].toUpperCase()}${site.experience.slice(1)} of experience`,
    second,
    `${site.googleRating} rated on Google`,
    "24/7 emergency call‑outs",
  ];
  return (
    <div className="border-b border-ink/10">
      {/* Sentence case with thin dividers rather than uppercase and amber dots */}
      <ul className="container grid grid-cols-2 gap-x-6 gap-y-2 py-5 font-display text-sm font-semibold text-forest-800 sm:flex sm:flex-wrap sm:gap-y-2 sm:text-[15px]">
        {items.map((t) => (
          <li key={t} className="sm:border-l sm:border-ink/15 sm:px-6 sm:first:border-l-0 sm:first:pl-0">
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
