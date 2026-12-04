import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { machinery, type Machine } from "@/data/machinery";
import { site } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { QuoteCta } from "@/components/home/QuoteCta";
import { ChevronRight } from "@/components/Icons";
import { BtnLabel } from "@/components/BtnLabel";

// Machinery page (built 8 Nov 2026, placeholder content until Joe sends photos and specs).
// Hero: the yard photo of the fleet. Then "Our fleet" and, on a dark band, "Brought in as
// the job needs": both as the same two-up grid of cards (photo on top, then a numbered
// write-up with "used for" points and spec rows), so the page scans quickly.
// Everything reads from src/data/machinery.ts.

export const metadata: Metadata = pageMetadata({
  title: "Our tree surgery machinery and fleet",
  description:
    "Our own Unimog with timber crane, digger, chipper, stump grinder and timber trailer, plus cranes and cherry pickers for larger and more technical jobs.",
  path: "/machinery",
});

const owned = machinery.filter((m) => m.owned);
const hired = machinery.filter((m) => !m.owned);
const pad = (n: number) => String(n).padStart(2, "0");

export default function MachineryPage() {
  return (
    <>
      <PageHero
        label="Machinery"
        title={`Our own tree surgery fleet, based in ${site.base}`}
        intro={
          <>
            {/* DRAFT, adapted from the current About page */}
            The right kit gets every job done quickly and safely, with less disruption to your garden or site.
            Here&apos;s what we run ourselves, and what we bring in for bigger and more technical jobs.
          </>
        }
        actions={
          <>
            <Link href="/contact#quote" className="btn btn-amber">
              <BtnLabel>Get a quote</BtnLabel>
            </Link>
            <Link href="#access" className="link-arrow text-cream transition-colors hover:text-amber sm:text-lg">
              What we bring in <ChevronRight />
            </Link>
          </>
        }
        image={{
          src: "/images/source/fleet-unimog-crane.jpg",
          alt: "The Hosket Hill fleet lined up in the yard: diggers, Unimog with timber crane, chipper and pickup",
          // Phones see a narrow slice: centre it on the Unimog and its crane
          position: "42% 55%",
        }}
      />

      {/* Our fleet */}
      <section className="section">
        <div className="container">
          <div>
            <SectionHeading
              title="Owned and run by us"
              intro={
                <>
                  {/* DRAFT */}
                  Six machines we own and run ourselves, so work starts on time without relying on hired equipment.
                </>
              }
            />
          </div>
          <MachineGrid machines={owned} />
        </div>
      </section>

      {/* Brought in as the job needs */}
      <section id="access" className="section scroll-mt-20 bg-forest-800 text-cream">
        <div className="container">
          <div>
            <SectionHeading
              dark
              title="Brought in for larger jobs"
              intro={
                <>
                  {/* DRAFT */}
                  Some jobs need more reach or more lift. We bring in cranes, cherry pickers and tractor-mounted kit, so
                  the size of the job is never the limit.
                </>
              }
            />
          </div>
          <MachineGrid machines={hired} dark />
        </div>
      </section>

      <QuoteCta />
    </>
  );
}

/* Two-up grid of machine cards, used by both lists so they scan the same way. Each card
   is a subgrid spanning six shared rows (photo, number, name, description, used for,
   specs), so the parts of the two cards in a row line up whatever the text length. */
function MachineGrid({ machines, dark }: { machines: Machine[]; dark?: boolean }) {
  return (
    <ul className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:mt-16 lg:gap-x-12">
      {machines.map((m, i) => (
        <li
          id={m.slug}
          key={m.slug}
          className="row-span-6 grid scroll-mt-28 grid-rows-subgrid content-start pb-14 last:pb-0 sm:[&:nth-last-child(2):nth-child(odd)]:pb-0 lg:pb-20"
        >
          <MachineCard machine={m} index={i} total={machines.length} dark={dark} />
        </li>
      ))}
    </ul>
  );
}

/* The six parts of a card, placed straight into the card's subgrid rows. */
function MachineCard({
  machine: m,
  index,
  total,
  dark,
}: {
  machine: Machine;
  index: number;
  total: number;
  dark?: boolean;
}) {
  // Spec rows still waiting on Joe stay in the data but are hidden from the page, so no
  // placeholder text shows on the live site. A row appears once its
  // value is filled in.
  const specs = (m.specs ?? []).filter((s) => !s.value.startsWith("[PLACEHOLDER"));
  return (
    <>
      <MachinePhoto machine={m} className="aspect-[3/2]" sizes="(min-width: 640px) 45vw, 100vw" />
      <p className={`mt-6 font-display text-sm font-semibold ${dark ? "text-cream/50" : "text-forest-800/45"}`}>
        {pad(index + 1)} <span className={dark ? "text-cream/30" : "text-forest-800/25"}>/ {pad(total)}</span>
      </p>
      <h3
        className={`mt-1 font-display text-[1.75rem] font-extrabold leading-[1.1] tracking-[-0.025em] ${
          dark ? "text-cream" : "text-forest-800"
        }`}
      >
        {m.name}
      </h3>
      <p className={`mt-3 max-w-[34rem] ${dark ? "text-cream/80" : "text-ink/80"}`}>{m.description}</p>
      <UsedFor uses={m.uses} dark={dark} />
      {/* Always render the sixth row, empty when a machine has no specs to show */}
      {specs.length === 0 && <div aria-hidden="true" />}
      {specs.length > 0 && (
        <dl className={`mt-7 max-w-[34rem] border-t ${dark ? "border-cream/15" : "border-ink/10"}`}>
          {specs.map((s) => (
            <div
              key={s.label}
              className={`grid gap-1 border-b py-3 text-sm sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:gap-4 ${
                dark ? "border-cream/15" : "border-ink/10"
              }`}
            >
              <dt
                className={`font-display font-semibold uppercase tracking-[0.1em] ${dark ? "text-cream/55" : "text-ink-soft"}`}
              >
                {s.label}
              </dt>
              <dd className={dark ? "text-cream/70" : "text-ink-soft"}>{s.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </>
  );
}

function MachinePhoto({ machine: m, className, sizes }: { machine: Machine; className: string; sizes: string }) {
  if (!m.image) {
    return <ImagePlaceholder label={m.photoNeeded ?? m.name.toLowerCase()} className={`w-full ${className}`} />;
  }
  return (
    <div className={`img-zoom relative overflow-hidden ${className}`}>
      <Image
        src={m.image.src}
        alt={m.image.alt}
        fill
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: m.image.position ?? "center" }}
      />
    </div>
  );
}

function UsedFor({ uses, dark }: { uses: string[]; dark?: boolean }) {
  return (
    <div className="mt-6">
      <p
        className={`font-display text-xs font-semibold uppercase tracking-[0.12em] ${dark ? "text-cream/55" : "text-ink-soft"}`}
      >
        Used for
      </p>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
        {uses.map((u) => (
          <li
            key={u}
            className={`flex items-center gap-2.5 font-display font-semibold ${dark ? "text-cream" : "text-forest-800"}`}
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
            {u}
          </li>
        ))}
      </ul>
    </div>
  );
}
