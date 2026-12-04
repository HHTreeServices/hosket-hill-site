import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { reviews } from "@/data/reviews";
import { site, whatsappUrl } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { QuoteCta } from "@/components/home/QuoteCta";
import { Phone, WhatsApp } from "@/components/Icons";
import { BtnLabel } from "@/components/BtnLabel";
import { WorkIcon, type WorkIconName } from "@/components/WorkIcons";

// About page. Copy is adapted from
// the current /about-us page (intro, Joe's "Hello" bio, machinery paragraph) and the
// "Our Green Ethos" coming-soon tagline. New copy is marked DRAFT.
// Joe's bio leaves out his "over 8 years" so it can't clash with the
// business's "over a decade".

export const metadata: Metadata = pageMetadata({
  title: "About us: tree surgeons in Carlisle",
  description:
    "Meet Joe Sunderland and the Hosket Hill team: Carlisle tree surgeons with over a decade of experience and our own fleet, working across Cumbria.",
  path: "/about",
});

// DRAFT: built from the current site's own words ("safety and precision", "care and
// respect for the natural surroundings", "minimal disruption") and what reviews praise.
const principles: { title: string; body: string; icon: WorkIconName }[] = [
  {
    title: "Safety first",
    icon: "helmet",
    body: "Every job is planned around the people, property and traffic nearby. Big trees come down in controlled sections, by rope, crane or cherry picker.",
  },
  {
    title: "Care for what stays",
    icon: "leaf",
    body: "Great care is taken not to damage the trees, plants, lawns and buildings around the work.",
  },
  {
    title: "Left tidy",
    icon: "broom",
    body: "Brash is chipped, timber is taken away and the area is cleared before we leave.",
  },
  {
    title: "Straight answers",
    icon: "chat",
    body: "Honest advice on what a tree actually needs, and a written quote before any work starts.",
  },
];

const ralph = reviews.find((r) => r.name === "Ralph");

// DRAFT green ethos points. Joe to confirm each one.
const ethos = [
  {
    title: "Keep what can be kept",
    body: "If a tree can stay safely with pruning or a reduction, we'll say so rather than take it down.",
  },
  {
    title: "Nothing wasted",
    body: "Brash goes through our chipper on site and the chip is reused as mulch. Timber goes on as logs and firewood.",
  },
  {
    title: "Replant where we can",
    body: "When a tree has to come down, we can advise on replanting with a species that suits the spot.",
  },
  {
    title: "Room for wildlife",
    body: "We check for nesting birds before work starts and, where it's safe, leave log piles for insects and small animals.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About us"
        title={`${site.base} tree surgeons, led by ${site.founder}`}
        intro={
          <>
            {/* DRAFT, from the current About intro */}
            Over a decade of tree surgery for homes, farms, estates and councils across {site.region}, the Lake District
            and the North West.
          </>
        }
        actions={
          <Link href="/contact#quote" className="btn btn-amber">
            <BtnLabel>Get a quote</BtnLabel>
          </Link>
        }
        // Still from Joe's drone footage, so the About page no longer shares
        // the emergency page's climber photo
        image={{
          src: "/images/client/lake-district-aerial.jpg",
          alt: "Aerial view over trees and a lane with our vans on a job, looking across fields to a lake and the fells",
          position: "50% 60%",
        }}
      />

      <MeetJoe />
      <HowWeWork />
      <GreenEthos />
      <WhereWeWork />
      <QuoteCta />
    </>
  );
}

/* Meet Joe: portrait beside his bio in his own voice, with a customer's words about him. */
function MeetJoe() {
  return (
    <section id="joe" className="section scroll-mt-20">
      <div className="container grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-20">
        <div className="relative">
          <div className="img-zoom relative aspect-[4/5] overflow-hidden">
            {/* [PLACEHOLDER: confirm this is Joe, or swap for a photo of him] */}
            <Image
              src="/images/source/climber-sunset.jpg"
              alt="Hosket Hill climber dismantling a tree stem at sunset"
              fill
              sizes="(min-width: 1024px) 40vw, 92vw"
              className="object-cover object-[40%_center]"
            />
          </div>
          {/* Square name plate on the photo's bottom edge */}
          <div className="absolute bottom-0 left-0 bg-forest-800 px-5 py-4 text-cream">
            <p className="font-display text-lg font-bold leading-tight">{site.founder}</p>
            <p className="mt-0.5 text-sm text-cream/75">Founder and lead arborist</p>
          </div>
        </div>

        <div>
          <SectionHeading title="Hi, I'm Joe" />
          {/* Adapted from Joe's "Hello" bio on the current About page; first person kept */}
          <div className="lede mt-6 max-w-[38rem] space-y-4 text-ink/80">
            <p>
              I&apos;m the founder and lead arborist at {site.name}. I started the business to offer tree surgery
              that&apos;s professional and reliable, with a real focus on safety and precision.
            </p>
            <p>
              Every job is important to me, from one garden tree to a full site clearance. I care about sustainability
              and the environment, so trees are managed with care and respect for everything around them.
            </p>
            <p>
              Whether it&apos;s a removal, pruning or just advice on what a tree needs, I&apos;m dedicated to giving
              every client a high standard of work.
            </p>
          </div>

          {ralph && (
            <figure className="mt-9 max-w-[38rem] border-l-2 border-amber pl-5">
              <blockquote className="font-display text-xl font-semibold leading-snug tracking-[-0.01em] text-forest-800">
                {/* Excerpt of Ralph's review, verbatim */}
                “Nothing was too much trouble, arrived on time and got stuck in straight away.”
              </blockquote>
              <figcaption className="mt-2 text-sm text-ink-soft">
                {ralph.name}, {ralph.town}
              </figcaption>
            </figure>
          )}

          <div className="mt-9 flex flex-wrap gap-3">
            <a href={`tel:${site.phoneTel}`} className="btn btn-forest">
              <BtnLabel>
                <Phone /> Call Joe
              </BtnLabel>
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noopener" className="btn btn-outline-ink">
              <BtnLabel>
                <WhatsApp /> WhatsApp
              </BtnLabel>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* How we work: crew photo pinned beside four numbered principles. */
function HowWeWork() {
  return (
    <section className="section">
      <div className="container">
        <div>
          <SectionHeading
            title="What you can expect from us"
            intro={
              <>
                {/* DRAFT */}
                The same standards on every job, whether it&apos;s a hedge trim or a crane-assisted removal over a
                house.
              </>
            }
          />
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <div className="img-zoom relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src="/images/gbp/fleet-on-site-dusk.jpg"
                alt="Our Unimog, digger and chipper on a job at dusk"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
                style={{ objectPosition: "50% 70%" }}
              />
            </div>
          </div>

          <ul className="border-t border-ink/10">
            {principles.map((p) => (
              <li
                key={p.title}
                className="group relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 border-b border-ink/10 py-7 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:py-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-amber transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-x-100 motion-reduce:transition-none"
                />
                {/* Icon, not a number: these aren't steps */}
                <WorkIcon
                  name={p.icon}
                  className="h-8 w-8 text-forest-700 transition-colors duration-300 group-hover:text-amber-deep sm:h-9 sm:w-9"
                />
                <div>
                  <h3 className="h-card text-2xl text-forest-800">{p.title}</h3>
                  <p className="mt-2 max-w-md text-ink-soft">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* Green ethos: the photo sits in the page margins at the same 4:3 size and column split as
   the photo in the section above (it was full-bleed), the site's own
   tagline beside it. */
function GreenEthos() {
  return (
    <section className="section">
      <div className="container grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-16">
        <div className="img-zoom relative aspect-[4/3] w-full overflow-hidden lg:sticky lg:top-28">
          <Image
            src="/images/source/oak-field.jpg"
            alt="A mature oak standing alone in a grass field"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
            style={{ objectPosition: "50% 40%" }}
          />
        </div>
        <div className="max-w-[34rem]">
          <SectionHeading
            title="Our approach to sustainability"
            intro={
              <>
                {/* DRAFT, from Joe's bio */}
                Sustainability is part of why Joe started {site.shortName}. We look after the trees that stay as
                carefully as we take down the ones that can&apos;t.
              </>
            }
          />
          {/* DRAFT, modelled on what other UK tree surgeons commit to (retain, recycle,
              replant, habitat). Joe to confirm each point. */}
          <ul className="mt-8 border-t border-ink/10">
            {ethos.map((e) => (
              <li key={e.title} className="border-b border-ink/10 py-4">
                <p className="flex items-center gap-3 font-display text-lg font-bold text-forest-800">
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                  {e.title}
                </p>
                <p className="mt-1 pl-[1.125rem] text-ink-soft">{e.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* Where we work: heading and a "get in touch" nudge on the left; on the right, the
   Cumbria towns from the current site, then the counties further afield (wording
   switched to "North West" on 8 Nov 2026, with the wider list kept as "Further afield"). */
function WhereWeWork() {
  return (
    <section className="section">
      <div className="container grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-20">
        <div>
          <SectionHeading
            title={`Based in ${site.base}, working across the North West`}
            intro={
              <>
                {/* DRAFT */}
                Most of our work is in {site.region} and the Lake District, but we travel across the North West and
                further afield for the right job. Wherever you are, get in touch and we&apos;ll do our best to help.
              </>
            }
            actions={
              <Link href="/contact" className="btn btn-forest">
                <BtnLabel>Get in touch</BtnLabel>
              </Link>
            }
          />
        </div>

        <div className="space-y-10">
          <AreaGroup title={`${site.region} and the Lake District`} areas={site.areas} />
          <AreaGroup title="Further afield" areas={site.northernAreas} />
        </div>
      </div>
    </section>
  );
}

function AreaGroup({ title, areas }: { title: string; areas: readonly string[] }) {
  return (
    <div>
      <h3 className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">{title}</h3>
      {/* Hairline rows; the column gap keeps each column's rules separate */}
      <ul className="mt-3 grid grid-cols-2 gap-x-6 border-t border-ink/10 sm:grid-cols-3">
        {areas.map((a) => (
          <li
            key={a}
            className="flex items-center gap-3 border-b border-ink/10 py-3.5 font-display text-[1.0625rem] font-semibold text-forest-800 sm:text-lg"
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
            {a[0].toUpperCase() + a.slice(1)}
          </li>
        ))}
      </ul>
    </div>
  );
}
