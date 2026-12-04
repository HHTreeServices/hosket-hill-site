import Link from "next/link";
import { site } from "@/data/site";
import type { ReactNode } from "react";
import { ChevronRight, Star } from "../Icons";
import { BtnLabel } from "../BtnLabel";
import { LoopVideo } from "../LoopVideo";
import { ArtImage } from "../ArtImage";

const trust: { key: string; content: ReactNode }[] = [
  {
    key: "rating",
    content: (
      <>
        {site.googleRating}
        {/* Star in the text colour, sitting on the cap height */}
        <Star className="-mt-px h-3 w-3 sm:h-3.5 sm:w-3.5" />
        <span className="sr-only">stars,</span> rated on Google
      </>
    ),
  },
  { key: "experience", content: `${site.experience[0].toUpperCase()}${site.experience.slice(1)} of experience` },
  { key: "customers", content: `${site.customers} happy customers` },
  { key: "emergency", content: "24/7 emergency call-outs" },
];

// Full-viewport video under a transparent header, copy sitting
// just below centre, everything loading in with a short stagger (see .hero-in).
// Phones: the clip sits in a square frame under the header and the copy
// goes below it on the green, so the text never covers the machines.
export function Hero() {
  return (
    <section className="relative isolate -mt-[72px] flex flex-col overflow-hidden bg-forest-900 text-cream md:min-h-[100svh] md:justify-end lg:-mt-[84px]">
      <div className="relative aspect-square w-full md:absolute md:inset-0 md:aspect-auto">
        {/* Poster: the clip's first frame, so the page paints at once and the video takes over
            without a jump. Phones get the square cut's own poster. */}
        <ArtImage
          src="/images/video/hero-1920-v2-poster.jpg"
          phoneSrc="/images/video/hero-phone-sq-poster.jpg"
          alt="Aerial view of our Unimog and tractor with trailer driving along an autumn track between fields"
          position="50% 100%"
          priority
        />
        {/* Anchored to the bottom: on screens wider than the clip, the top is cropped rather
            than both ends, which lifts the machines clear of the heading. */}
        <LoopVideo
          src="/videos/hero-1920-v2.mp4"
          av1Src="/videos/hero-1920-v3-av1.mp4"
          phoneSrc="/videos/hero-phone-sq.mp4"
          position="50% 100%"
        />
        {/* 40% (was 55%) with the brighter grade; the bottom gradient keeps the
            text readable. Phones only need the header legible, so a light tint and a short top fade. */}
        <div aria-hidden="true" className="absolute inset-0 bg-forest-900/15 md:bg-forest-900/40" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(to_bottom,rgba(11,36,28,0.6),rgba(11,36,28,0))] md:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 hidden h-2/3 bg-[linear-gradient(to_top,rgba(11,36,28,0.75),rgba(11,36,28,0))] md:block"
        />
      </div>

      <div className="container-wide relative flex flex-1 flex-col justify-end pb-6 pt-7 md:pb-7 md:pt-32">
        {/* Header watches this: once the top of the hero text nears the bar, it turns solid. */}
        <div id="hero-sentinel" aria-hidden="true" className="h-px w-px" />
        <div className="hero-in max-w-[64rem]">
          <h1 className="h-display text-[1.75rem] md:text-[clamp(2.125rem,3.9vw,3.5rem)]" style={{ animationDelay: "100ms" }}>
            Tree surgery and site clearance across {site.region} and the North West
          </h1>
          <p className="lede mt-4 max-w-[38rem] text-cream/85" style={{ animationDelay: "240ms" }}>
            {/* DRAFT. Non-breaking hyphen keeps "crane-assisted" on one line. */}
            Based in {site.base} with our own fleet and crane access. Site clearance, crane‑assisted removals, roadside
            hedges and everyday garden tree work.
          </p>
          {/* CTA pair: filled pill plus a plain text link. */}
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ animationDelay: "360ms" }}>
            <Link href="/contact#quote" className="btn btn-amber">
              <BtnLabel>Get a quote</BtnLabel>
            </Link>
            <Link href="#services" className="link-arrow text-cream transition-colors hover:text-amber sm:text-lg">
              Browse services <ChevronRight />
            </Link>
          </div>
        </div>

        <ul
          className="hero-in mt-8 grid grid-cols-2 gap-x-6 gap-y-1.5 border-t border-cream/20 pt-4 font-display text-sm font-semibold text-cream/85 sm:flex sm:flex-wrap sm:text-[15px]"
          style={{ animationDelay: "480ms" }}
        >
          {trust.map((t) => (
            <li
              key={t.key}
              className="flex items-center sm:border-l sm:border-cream/25 sm:px-6 sm:first:border-l-0 sm:first:pl-0"
            >
              <span className="inline-flex items-center gap-1">{t.content}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
