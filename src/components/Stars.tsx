import { Star } from "./Icons";

/** A star rating. role="img" so screen readers read the label rather than skip it. */
export function Stars({
  rating = 5,
  size = "h-4 w-4",
  className = "gap-0.5",
}: {
  rating?: number;
  /** Tailwind size classes for each star */
  size?: string;
  /** Gap and spacing classes for the row */
  className?: string;
}) {
  return (
    <div role="img" aria-label={`${rating} out of 5 stars`} className={`flex text-amber ${className}`}>
      {Array.from({ length: rating }).map((_, i) => (
        <Star key={i} className={size} />
      ))}
    </div>
  );
}
