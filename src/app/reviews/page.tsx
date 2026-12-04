import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { reviews, type Review } from "@/data/reviews";
import { site } from "@/data/site";
import { QuoteCta } from "@/components/home/QuoteCta";
import { Star } from "@/components/Icons";
import { BtnLabel } from "@/components/BtnLabel";

// Reviews page (built 8 Nov 2026). All nine testimonials from the old site, each with the
// photo it had there. Layout: heading beside a dark Google rating card, one featured review
// (Ralph's "10/10") as a wide split, then the rest as side-by-side cards (photo left, review
// right) in a two-up grid, so rows line up and the upright phone photos crop naturally. A review without a photo gets a dark
// quote card instead of a grey block.

export const metadata: Metadata = pageMetadata({
  title: "Reviews from our customers in Cumbria",
  description: `Read what customers say about ${site.name}: ${site.googleRating} on Google and ${site.customers} happy customers across Cumbria and the North West.`,
  path: "/reviews",
});

const [featured, ...rest] = reviews;

export default function ReviewsPage() {
  return (
    <>
      <section className="section">
        <div className="container">
          {/* Heading and rating */}
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
            <div>
              <p className="dot-label text-forest-700">Reviews</p>
              <h1 className="h-section mt-4 text-forest-800">
                Reviews from customers across {site.region} and the North West
              </h1>
              <p className="lede mt-5 max-w-[36rem] text-ink/80">
                {/* DRAFT */}
                In their own words, with photos from the jobs.
              </p>
            </div>

            <div className="flex items-center gap-7 bg-forest-800 p-7 text-cream sm:p-9">
              <p className="font-display text-[4.5rem] font-extrabold leading-none tracking-[-0.05em] sm:text-[5.5rem]">
                {site.googleRating}
              </p>
              <div className="border-l border-cream/15 pl-7">
                <div className="flex gap-1 text-amber" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-5 w-5" />
                  ))}
                </div>
                <p className="mt-3 font-display text-lg font-bold leading-tight">Rated on Google</p>
                <p className="mt-1 text-cream/75">{site.customers} happy customers and counting</p>
              </div>
            </div>
          </div>

          {/* Featured review */}
          <div className="mt-14 grid overflow-hidden bg-cream-2 lg:mt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            {featured.image && (
              <div className="img-zoom relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[32rem]">
                <Image
                  src={featured.image.src}
                  alt={featured.image.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
            <figure className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
              <p className="dot-label text-forest-700">Featured review</p>
              <Stars className="mt-6" size="h-5 w-5" />
              <blockquote className="mt-5 font-display text-[clamp(1.25rem,2vw,1.75rem)] font-semibold leading-[1.35] tracking-[-0.015em] text-forest-800">
                <p>“{featured.quote}”</p>
              </blockquote>
              <Attribution review={featured} className="mt-8" />
            </figure>
          </div>

          {/* The rest: two-up grid of side-by-side cards (photo left, review right), so every
              row lines up and the upright phone photos crop naturally. */}
          <ul className="mt-5 grid gap-5 xl:grid-cols-2">
            {rest.map((r) => (
              <li key={r.name} className="flex">
                {r.image ? <PhotoCard review={r} /> : <QuoteCard review={r} />}
              </li>
            ))}
          </ul>

          <div className="mt-14 flex flex-col items-start gap-5 border-t border-ink/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-ink-soft">
              {/* DRAFT */}
              Worked with us? We&apos;d love to hear how it went.
            </p>
            <Link href="/contact" className="btn btn-outline-ink">
              <BtnLabel>Get in touch</BtnLabel>
            </Link>
          </div>
        </div>
      </section>

      <QuoteCta />
    </>
  );
}

function PhotoCard({ review }: { review: Review }) {
  const img = review.image!;
  return (
    <figure className="rcard img-zoom relative grid w-full overflow-hidden bg-cream-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-auto sm:min-h-[21rem]">
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes="(min-width: 1280px) 20vw, (min-width: 640px) 40vw, 100vw"
          className="object-cover"
          style={{ objectPosition: img.position ?? "center" }}
        />
      </div>
      <div className="flex flex-col p-6 sm:p-7">
        <Stars size="h-4 w-4" />
        <blockquote className="mb-6 mt-4 text-[1.0625rem] leading-relaxed text-ink">
          <p>“{review.quote}”</p>
        </blockquote>
        <Attribution review={review} className="mt-auto" />
      </div>
      <span aria-hidden="true" className="rcard-line absolute inset-x-0 bottom-0 h-0.5 bg-amber" />
    </figure>
  );
}

// For a review with no photo: dark card led by a large amber quote mark.
function QuoteCard({ review }: { review: Review }) {
  return (
    <figure className="rcard relative flex w-full flex-col overflow-hidden bg-forest-800 p-7 text-cream sm:p-9">
      <p aria-hidden="true" className="font-display text-[5rem] font-extrabold leading-[0.7] text-amber">
        “
      </p>
      <Stars className="mt-5" size="h-4 w-4" />
      <blockquote className="mb-7 mt-4 font-display text-xl font-semibold leading-snug tracking-[-0.01em] sm:text-[1.375rem]">
        <p>{review.quote}</p>
      </blockquote>
      <Attribution review={review} className="mt-auto" dark />
      <span aria-hidden="true" className="rcard-line absolute inset-x-0 bottom-0 h-0.5 bg-amber" />
    </figure>
  );
}

function Stars({ className = "", size }: { className?: string; size: string }) {
  return (
    <div className={`flex gap-0.5 text-amber ${className}`} role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={size} />
      ))}
    </div>
  );
}

function Attribution({ review, className = "", dark }: { review: Review; className?: string; dark?: boolean }) {
  return (
    <figcaption
      className={`flex items-baseline gap-2 border-t pt-4 ${dark ? "border-cream/15" : "border-ink/10"} ${className}`}
    >
      <span className={`font-display text-lg font-bold tracking-[-0.01em] ${dark ? "text-cream" : "text-forest-800"}`}>
        {review.name}
      </span>
      {review.town && <span className={`text-sm ${dark ? "text-cream/65" : "text-ink-soft"}`}>{review.town}</span>}
    </figcaption>
  );
}
