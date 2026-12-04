import Link from "next/link";
import { reviews, type Review } from "@/data/reviews";
import { site } from "@/data/site";
import { SectionHeading } from "../SectionHeading";
import { Star } from "../Icons";
import { ReviewsCarousel } from "./ReviewsCarousel";
import { BtnLabel } from "../BtnLabel";

// Reviews: large square quote cards in a row that
// runs off the right edge, moved by swipe or the arrow buttons. A dark rating card leads.
// Hovering a card draws the amber line along its base.
const card = "rcard relative flex shrink-0 snap-start flex-col overflow-hidden p-7 sm:p-8 lg:min-h-[24rem]";
const width = "w-[86%] xs:w-[22rem] md:w-[26rem] lg:w-[29rem]";

export function ReviewsStrip() {
  return (
    <section className="section overflow-hidden">
      <div className="container">
        <div>
          <SectionHeading
            title="What our customers say"
            intro={
              <>
                {/* DRAFT. Line break after "England," on wider screens. */}
                Customers across {site.region} and the North West,
                <br className="hidden sm:block" /> in their own words, once the job was done.
              </>
            }
            actions={
              <>
                <Link href="/reviews" className="btn btn-forest">
                  <BtnLabel>All reviews</BtnLabel>
                </Link>
                {site.googleProfileUrl ? (
                  <a href={site.googleProfileUrl} target="_blank" rel="noopener" className="btn btn-outline-ink">
                    <BtnLabel>Google</BtnLabel>
                  </a>
                ) : null}
              </>
            }
          />
        </div>
      </div>

      <div className="mt-10 lg:mt-14">
        <ReviewsCarousel label="Customer reviews">
          <li className={`${card} ${width} bg-forest-800 text-cream`}>
            <p className="dot-label text-cream/80">Google rating</p>
            <p className="mt-auto pt-10 font-display text-[5.5rem] font-extrabold leading-none tracking-[-0.05em] sm:text-[7rem]">
              {site.googleRating}
            </p>
            <div className="mt-4 flex gap-1 text-amber" role="img" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5" />
              ))}
            </div>
            <p className="mt-5 border-t border-cream/15 pt-5 text-cream/80">
              Rated on Google, with {site.customers} happy customers and counting.
            </p>
            <span aria-hidden="true" className="rcard-line absolute inset-x-0 bottom-0 h-0.5 bg-amber" />
          </li>

          {reviews.map((r) => (
            <ReviewCard key={r.name} review={r} />
          ))}
        </ReviewsCarousel>
      </div>
    </section>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <li className={`${card} ${width} bg-cream-2`}>
      <figure className="flex flex-1 flex-col">
        <div className="flex gap-0.5 text-amber" role="img" aria-label={`${review.rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4" />
          ))}
        </div>
        <blockquote className="mt-5 text-[1.0625rem] leading-relaxed text-ink lg:text-lg">
          <p>“{review.quote}”</p>
        </blockquote>
        <figcaption className="mt-auto flex items-baseline gap-2 border-t border-ink/10 pt-5">
          <span className="font-display text-lg font-bold tracking-[-0.01em] text-forest-800">{review.name}</span>
          {review.town && <span className="text-sm text-ink-soft">{review.town}</span>}
        </figcaption>
      </figure>
      <span aria-hidden="true" className="rcard-line absolute inset-x-0 bottom-0 h-0.5 bg-amber" />
    </li>
  );
}
