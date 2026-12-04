import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { LoopVideo } from "./LoopVideo";
import { ArtImage } from "./ArtImage";

type Props = {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  actions?: ReactNode;
  /** `phonePosition` frames the square phone crop when it needs a different focus. */
  image: { src: string; alt: string; position?: string; phonePosition?: string };
  /** Optional looping clip over the photo, which is then its poster frame (hubs, 2 Dec 2026). */
  video?: { src: string; phoneSrc?: string; phonePoster?: string };
  /** Optional breadcrumb trail shown above the label, e.g. Commercial / Site clearance. */
  crumbs?: { label: string; href?: string }[];
};

// Inner-page hero: the homepage hero's layout at a shorter height. Full-bleed
// photo under the transparent header, copy bottom-left, short staggered load-in.
// Renders #hero-sentinel so the header stays transparent until the hero scrolls past.
// Phones: the photo or clip sits in a square frame under the header and
// the copy goes below it on the green, so the text never covers the subject.
export function PageHero({ label, title, intro, actions, image, video, crumbs }: Props) {
  const pos = image.position ?? "center";
  return (
    <section className="relative isolate -mt-[72px] flex flex-col overflow-hidden bg-forest-900 text-cream md:min-h-[78svh] md:justify-end lg:-mt-[84px] lg:min-h-[86svh]">
      <div className="relative aspect-square w-full md:absolute md:inset-0 md:aspect-auto">
        {video?.phonePoster ? (
          <ArtImage src={image.src} phoneSrc={video.phonePoster} alt={image.alt} position={pos} priority />
        ) : (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover [object-position:var(--pos-phone)] md:[object-position:var(--pos)]"
          style={{ "--pos": pos, "--pos-phone": image.phonePosition ?? pos } as CSSProperties}
        />
        )}
        {video && <LoopVideo src={video.src} phoneSrc={video.phoneSrc} />}
        {/* Lighter tint over video, as on the homepage (40%). Phones only need
            the header legible over the photo, so a light tint and a short fade at the top. */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-forest-900/15 ${video ? "md:bg-forest-900/40" : "md:bg-forest-900/50"}`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(to_bottom,rgba(11,36,28,0.6),rgba(11,36,28,0))] md:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 hidden h-3/4 bg-[linear-gradient(to_top,rgba(11,36,28,0.85),rgba(11,36,28,0))] md:block"
        />
      </div>

      <div className="container-wide relative pb-10 pt-7 md:pb-14 md:pt-32">
        {/* Header watches this: once the top of the hero text nears the bar, it turns solid. */}
        <div id="hero-sentinel" aria-hidden="true" className="h-px w-px" />
        <div className="hero-in max-w-[60rem]">
          {crumbs && (
            <nav aria-label="Breadcrumb" style={{ animationDelay: "40ms" }}>
              <ol className="mb-5 flex flex-wrap items-center gap-2 text-sm text-cream/70">
                {crumbs.map((c, i) => (
                  <li key={c.label} className="flex items-center gap-2">
                    {i > 0 && <span aria-hidden="true">/</span>}
                    {c.href ? (
                      <Link
                        href={c.href}
                        className="underline-offset-4 transition-colors hover:text-amber hover:underline"
                      >
                        {c.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="text-cream">
                        {c.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <p className="dot-label text-cream/85" style={{ animationDelay: "60ms" }}>
            {label}
          </p>
          <h1 className="h-display mt-3 text-[1.875rem] md:mt-4 md:text-[clamp(2.25rem,4.3vw,3.875rem)]" style={{ animationDelay: "140ms" }}>
            {title}
          </h1>
          {intro && (
            <p className="lede mt-4 max-w-[38rem] text-cream/85" style={{ animationDelay: "260ms" }}>
              {intro}
            </p>
          )}
          {actions && (
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ animationDelay: "380ms" }}>
              {actions}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
