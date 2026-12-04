import type { Review } from "@/data/reviews";
import { Stars } from "./Stars";

/**
 * One customer review as a pull quote with an amber rule: stars, the quote, then the name
 * and town. Used by the service pages and project pages (on the dark green band) and the
 * hub pages (on the light background).
 */
export function ReviewQuote({ review, tone, className = "" }: { review: Review; tone: "dark" | "light"; className?: string }) {
  const dark = tone === "dark";
  return (
    <figure className={`border-l-2 border-amber pl-6 sm:pl-8 ${className}`}>
      <Stars rating={review.rating} />
      <blockquote
        className={`mt-4 font-display font-semibold leading-[1.35] tracking-[-0.015em] ${dark ? "text-[clamp(1.25rem,2vw,1.625rem)]" : "text-[clamp(1.25rem,1.9vw,1.5rem)] text-forest-800"}`}
      >
        <p>“{review.quote}”</p>
      </blockquote>
      <figcaption className={`mt-4 ${dark ? "text-cream/70" : "text-ink-soft"}`}>
        <span className={`font-display font-bold ${dark ? "text-cream" : "text-forest-800"}`}>{review.name}</span>
        {review.town ? `, ${review.town}` : ""}
      </figcaption>
    </figure>
  );
}
