import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";
import { paths, residentialHref } from "@/data/site";
import { SectionHeading } from "../SectionHeading";
import { BtnLabel } from "../BtnLabel";

export function ResidentialBand() {
  return (
    // The page's one strong break: the card
    // photos start on the beige and run down into a deep green band, which carries on to
    // the end of the section. Cards are tan panels.
    <section className="section relative isolate overflow-hidden">
      <div className="container">
        <div>
          <SectionHeading
            title="Tree work for homes and gardens"
            intro={
              <>
                {/* DRAFT */}
                The same crew and kit, scaled down for the garden. Clear advice, a written quote, and the garden left
                tidy when we finish.
              </>
            }
            actions={
              <>
                <Link href={paths.residential} className="btn btn-forest">
                  <BtnLabel>All residential services</BtnLabel>
                </Link>
                <Link href="/contact#quote" className="btn btn-outline-ink">
                  <BtnLabel>Get a quote</BtnLabel>
                </Link>
              </>
            }
          />
        </div>

        <div className="relative mt-12 [container-type:inline-size] lg:mt-16">
          {/* Green band: full width, from just past halfway down the card photos to the
              bottom of the section. Its top is worked out from the card width at each
              layout (photos are 4:3; the band starts 55% of the way down them). */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[32cqw] -z-10 w-screen -translate-x-1/2 bg-forest-800 -bottom-[clamp(4rem,8vw,7.5rem)] xs:top-[24.75cqw] sm:top-[calc(20.6cqw-0.2rem)] lg:top-[calc(8.25cqw-0.33rem)]"
          />
          <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 md:grid-cols-3 lg:grid-cols-5">
            {services.map((s) => (
              <li key={s.slug} className="w-[78%] shrink-0 snap-start xs:w-[60%] sm:w-auto">
                {/* Hover: photo zoom, panel deepens, amber line draws along the bottom (.rcard-* in globals.css).
                  The whole card is the link, so no repeated "Learn more". */}
                <Link
                  href={residentialHref(s.slug)}
                  className="rcard img-zoom relative flex h-full flex-col overflow-hidden bg-cream-2 transition-colors hover:bg-cream-3"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={s.image.src}
                      alt={s.image.alt}
                      fill
                      sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 80vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    {/* Title box holds two lines on desktop and sits titles on its bottom line,
                      so every title, and the text under it, lines up across the row. */}
                    <h3 className="h-card flex text-[1.375rem] text-forest-800 lg:min-h-[2.16em] lg:items-end">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-snug text-ink-soft">{s.short}</p>
                  </div>
                  <span aria-hidden="true" className="rcard-line absolute inset-x-0 bottom-0 h-0.5 bg-amber" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
