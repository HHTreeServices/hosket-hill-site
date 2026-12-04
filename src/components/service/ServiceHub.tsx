import Image from "next/image";
import Link from "next/link";
import type { Hub, HubCard } from "@/data/hubs";
import { machinery } from "@/data/machinery";
import { reviews } from "@/data/reviews";
import { site } from "@/data/site";
import { PageHero } from "../PageHero";
import { SectionHeading } from "../SectionHeading";
import { QuoteSection } from "./QuoteSection";
import { WorkIcon } from "../WorkIcons";
import { ArrowUpRight, ChevronRight } from "../Icons";
import { ReviewQuote } from "../ReviewQuote";
import { BtnLabel } from "../BtnLabel";

// Service hub template (/commercial-tree-surgery and /residential-tree-surgery). A short map
// of the services that links out, kept light because the detail lives on each service
// page. Built from research into hub-and-spoke service pages: one photo-led card per
// service with a one-line scope, a short why-us
// with proof, then the quote form.
//   hero > service cards (first two large) > why us, with the fleet
//   and a review > quote form.
// Square throughout, per the site rules. Content comes from src/data/hubs.ts.

export function ServiceHub({ hub }: { hub: Hub }) {
  const review = hub.why.review ? reviews.find((r) => r.name === hub.why.review) : undefined;
  const fleet = hub.why.fleet ? machinery.filter((m) => m.owned && m.image) : [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: hub.hero.label, item: `${site.url}${hub.path}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        label={hub.hero.label}
        title={hub.hero.heading}
        intro={hub.hero.intro}
        actions={
          <>
            <Link href="#quote" className="btn btn-amber">
              <BtnLabel>Get a quote</BtnLabel>
            </Link>
            <Link href="#services" className="link-arrow text-cream transition-colors hover:text-amber sm:text-lg">
              Browse services <ChevronRight />
            </Link>
          </>
        }
        image={hub.hero.image}
        video={hub.hero.video}
      />

      {/* Service cards: the first two large, the rest three across */}
      <section id="services" className="section scroll-mt-20">
        <div className="container">
          <div>
            <SectionHeading title={hub.services.title} intro={hub.services.intro} />
          </div>
          <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-6">
            {hub.services.cards.map((c, i) => (
              <li
                key={c.href}
                className={`${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${
                  // An odd last card spans the full width on tablets
                  i === hub.services.cards.length - 1 && hub.services.cards.length % 2 === 1 ? "sm:col-span-2" : ""
                }`}
              >
                <ServiceCard card={c} large={i < 2} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why us, with the fleet and a real review. Light band so it does not run into the dark quote section below. */}
      <section className="section">
        <div className="container">
          <div>
            <SectionHeading title={hub.why.title} />
          </div>
          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {hub.why.points.map((p) => (
              <li key={p.title} className="group relative border-t-2 border-forest-800/15 pt-5">
                {/* Hover: an amber line draws along the top rule and the icon turns amber */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -top-0.5 h-0.5 origin-left scale-x-0 bg-amber transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-x-100 motion-reduce:transition-none"
                />
                <WorkIcon
                  name={p.icon ?? "leaf"}
                  className="h-8 w-8 text-forest-700 transition-colors duration-300 group-hover:text-amber-deep"
                />
                <h3 className="mt-4 font-display text-xl font-bold leading-tight text-forest-800">{p.title}</h3>
                <p className="mt-2 text-ink-soft">{p.body}</p>
              </li>
            ))}
          </ul>

          {(fleet.length > 0 || review) && (
            <div className="mt-16 grid gap-12 border-t border-forest-800/15 pt-14 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-center lg:gap-16 lg:pt-16">
              {review && (
                <div>
                  <ReviewQuote review={review} tone="light" />
                </div>
              )}
              {fleet.length > 0 && (
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="dot-label text-forest-800">Our own fleet</p>
                    <Link
                      href="/machinery"
                      className="link-arrow text-sm text-forest-800 transition-colors hover:text-amber-deep"
                    >
                      All machinery <ChevronRight />
                    </Link>
                  </div>
                  <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {fleet.map((m) => (
                      <li key={m.slug}>
                        <Link href={`/machinery#${m.slug}`} className="group block">
                          <div className="img-zoom relative aspect-square overflow-hidden">
                            <Image
                              src={m.image!.src}
                              alt={m.image!.alt}
                              fill
                              sizes="(min-width: 1024px) 12vw, (min-width: 640px) 22vw, 45vw"
                              className="object-cover"
                              style={{ objectPosition: m.image!.position ?? "center" }}
                            />
                          </div>
                          <p className="mt-2.5 font-display text-sm font-semibold text-forest-800 transition-colors group-hover:text-amber-deep">
                            {m.name}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <QuoteSection title={hub.quote.title} intro={hub.quote.intro} jobType={hub.quote.jobType} />
    </>
  );
}

/* Photo-led service card: number, title, one-line scope, and a round arrow. Hover zooms
   the photo, draws an amber line under it and fills the arrow. */
function ServiceCard({ card, large }: { card: HubCard; large: boolean }) {
  return (
    <Link href={card.href} className="group block">
      <div className={`img-zoom relative overflow-hidden ${large ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <Image
          src={card.image.src}
          alt={card.image.alt}
          fill
          sizes={
            large
              ? "(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 100vw"
              : "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          }
          className="object-cover"
          style={{ objectPosition: card.image.position ?? "center" }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-amber transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-x-100 motion-reduce:transition-none"
        />
      </div>
      {/* No icon here: the photo already says what the service is. The
          arrow sits in a row with the title and centres on it. */}
      <div className="mt-5 flex items-center justify-between gap-5">
        <h3
          className={`min-w-0 font-display font-extrabold leading-[1.1] tracking-[-0.025em] text-forest-800 ${
            large ? "text-[clamp(1.5rem,2.2vw,2rem)]" : "text-[1.5rem]"
          }`}
        >
          {card.title}
        </h3>
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-forest-800/20 text-forest-800 transition-colors group-hover:border-amber group-hover:bg-amber group-hover:text-ink"
        >
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px" />
        </span>
      </div>
      <p className="mt-2 max-w-[34rem] text-ink-soft">{card.short}</p>
    </Link>
  );
}
