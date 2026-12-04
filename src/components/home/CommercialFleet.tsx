import Image from "next/image";
import Link from "next/link";
import { commercialServices } from "@/data/commercial-services";
import { machinery } from "@/data/machinery";
import { commercialHref, paths } from "@/data/site";
import { SectionHeading } from "../SectionHeading";
import { ArrowRight } from "../Icons";
import { BtnLabel } from "../BtnLabel";

// Unimog is a brand name and keeps its capital.
const owned = machinery.filter((m) => m.owned).map((m) => (m.slug === "unimog" ? m.name : m.name.toLowerCase()));

const strip = [
  {
    src: "/images/gbp/unimog-chipper-stubble.jpg",
    alt: "Our branded Unimog with a chipper, and the digger on its trailer, on a stubble field",
    // Portrait photo in a wide frame: centre on the machines, not the stubble below them
    position: "50% 44%",
    caption: "Own fleet",
    wide: true,
  },
  {
    src: "/images/source/cherry-picker.jpg",
    alt: "Cherry picker reaching into tall poplars",
    // Upright photo: keep the basket and operator in frame, not the boom's base
    position: "50% 30%",
    caption: "Cherry picker access",
    wide: false,
  },
  {
    src: "/images/source/stump-grinder.jpg",
    alt: "Stump grinder working through a stump",
    caption: "Stump grinder",
    wide: false,
  },
];

export function CommercialFleet() {
  return (
    // Same cream as every homepage section below the hero
    <section className="section">
      {/* Two columns from the top: header and service list on the left; the photo block
          starts level with the label and stays pinned beside the list while it scrolls. */}
      <div className="container grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-16">
        <div>
          <div>
            <SectionHeading
              title="Set up for large and commercial jobs"
              intro={
                <>
                  {/* DRAFT */}
                  Councils, estates, farms and developers need a contractor who can turn up with the right kit, work
                  safely around the public, and leave the site clear. That is what we are built for.
                </>
              }
              actions={
                <>
                  <Link href={paths.commercial} className="btn btn-forest">
                    <BtnLabel>Commercial services</BtnLabel>
                  </Link>
                  <Link href="/machinery" className="btn btn-outline-ink">
                    <BtnLabel>Our machinery</BtnLabel>
                  </Link>
                </>
              }
            />
          </div>

          <div className="mt-12 lg:mt-14">
            {/* Hover reveal (see .svc-* in globals.css): title sits centred in a fixed-height
                row; on hover the description opens below it and rises through a mask, so the
                title glides up. An amber line draws under the row and the other rows dim. */}
            <ul className="svc-list border-t border-ink/10">
              {commercialServices.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={commercialHref(s.slug)}
                    className="svc-row relative flex items-center justify-between gap-6 border-b border-ink/10 py-6"
                  >
                    <span className="min-w-0">
                      <span className="svc-title h-card block text-xl text-forest-800 sm:text-2xl">{s.title}</span>
                      <span className="svc-desc">
                        <span className="svc-desc-mask">
                          <span className="svc-desc-text block max-w-md pt-2 text-ink-soft">{s.short}</span>
                        </span>
                      </span>
                    </span>
                    <ArrowRight className="svc-arrow h-5 w-5 shrink-0 text-forest-800" />
                    <span aria-hidden="true" className="svc-line absolute -bottom-px left-0 h-0.5 w-full bg-amber" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sticky sits just below the fixed site header (84px). On shorter desktop screens the
            photos shrink in height so the whole block, captions and fleet lines included,
            fits in the window while it is pinned; on tall screens they
            keep their 2:1 and 4:3 shapes. 15rem = header offset, gap, fleet lines and a margin. */}
        <div className="lg:sticky lg:top-28">
          <Link href="/machinery" className="group block" aria-label="See our machinery">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {strip.map((img) => (
                <figure
                  key={img.src}
                  className={`img-zoom relative w-full overflow-hidden ${
                    img.wide
                      ? "col-span-2 aspect-[2/1] lg:max-h-[calc((100svh-15rem)*0.56)]"
                      : "aspect-[4/3] lg:max-h-[calc((100svh-15rem)*0.44)]"
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: img.position ?? "center" }}
                  />
                  <figcaption className="absolute bottom-0 left-0 bg-forest-900/85 px-3 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.1em] text-cream">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Link>
          <p className="mt-5 text-ink-soft">
            <strong className="font-semibold text-ink">Own fleet:</strong> {owned.join(", ")}.
          </p>
          <p className="mt-1 text-ink-soft">
            <strong className="font-semibold text-ink">Access to</strong> cranes, cherry pickers, tractors and
            tractor-mounted hedge cutters.
          </p>
        </div>
      </div>
    </section>
  );
}
