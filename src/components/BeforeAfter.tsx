"use client";

import Image from "next/image";
import { useState } from "react";

export type BeforeAfterPhoto = { src: string; alt: string; position?: string };
export type BeforeAfterPair = {
  before: BeforeAfterPhoto;
  after: BeforeAfterPhoto;
  /** "slider" only for pairs shot from the same spot; otherwise two panels side by side. */
  mode: "slider" | "pair";
};

const tag =
  "pointer-events-none absolute bottom-0 bg-forest-900/85 px-3 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.1em] text-cream";

/**
 * Before and after photos. Square-cornered, with the same small
 * captions as the homepage fleet photos. The slider is a native range input laid over
 * the photos, so it works by drag, tap, touch and arrow keys, and reads out its value.
 */
export function BeforeAfter({
  pair,
  sizes,
  className = "",
  aspect = "aspect-[4/5]",
}: {
  pair: BeforeAfterPair;
  sizes: string;
  className?: string;
  /** Panel shape. Default 4:5, which suits the upright phone photos. */
  aspect?: string;
}) {
  if (pair.mode === "pair") {
    return (
      <div className={`grid grid-cols-2 gap-3 sm:gap-4 ${className}`}>
        {(
          [
            ["Before", pair.before],
            ["After", pair.after],
          ] as const
        ).map(([label, p]) => (
          <figure key={label} className={`relative ${aspect} overflow-hidden bg-forest-900`}>
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes={sizes}
              className="object-cover"
              style={{ objectPosition: p.position ?? "center" }}
            />
            <figcaption className={`${tag} left-0`}>{label}</figcaption>
          </figure>
        ))}
      </div>
    );
  }
  return <Slider pair={pair} sizes={sizes} className={`${aspect} ${className}`} />;
}

function Slider({ pair, sizes, className }: { pair: BeforeAfterPair; sizes: string; className: string }) {
  const [pos, setPos] = useState(50);
  return (
    <figure className={`ba-slider relative select-none overflow-hidden bg-forest-900 ${className}`}>
      <Image
        src={pair.after.src}
        alt={pair.after.alt}
        fill
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: pair.after.position ?? "center" }}
      />
      {/* Before sits on top, clipped to the left of the handle */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image
          src={pair.before.src}
          alt={pair.before.alt}
          fill
          sizes={sizes}
          className="object-cover"
          style={{ objectPosition: pair.before.position ?? "center" }}
        />
      </div>
      <span className={`${tag} left-0`}>Before</span>
      <span className={`${tag} right-0`}>After</span>

      {/* Divider and handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-cream"
        style={{ left: `${pos}%` }}
      >
        <span className="ba-handle absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-forest-800">
          <svg viewBox="0 0 20 12" className="h-3 w-5" fill="currentColor">
            <path d="M0 6 5 1v10L0 6Zm20 0-5 5V1l5 5Z" />
          </svg>
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Drag to compare before and after"
        aria-valuetext={`${pos}% before`}
        className="ba-range absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </figure>
  );
}
