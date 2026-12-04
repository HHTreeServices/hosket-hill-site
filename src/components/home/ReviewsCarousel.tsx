"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight } from "../Icons";

// Review slider. The track is a native horizontal scroller with snap points,
// so touch swipe, trackpads and keyboard all work without a library. The arrows jump
// card by card, and a thin bar shows how far through the reviews you are.
export function ReviewsCarousel({ label, children }: { label: string; children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [state, setState] = useState({ thumb: 0.4, progress: 0, atStart: true, atEnd: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setState({
      thumb: Math.min(1, el.clientWidth / el.scrollWidth),
      progress: max > 0 ? el.scrollLeft / max : 0,
      atStart: el.scrollLeft <= 2,
      atEnd: el.scrollLeft >= max - 2,
    });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [measure]);

  // Scroll to the next or previous card's snap point.
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    // Each card's snap point in the track's scroll coordinates. The left padding equals
    // the scroll padding (both set in .reviews-track) and resolves to plain pixels.
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    const left = el.getBoundingClientRect().left;
    const now = el.scrollLeft;
    const stops = [...el.children].map((c) => Math.round(now + c.getBoundingClientRect().left - left - pad));
    const target = dir === 1 ? stops.find((s) => s > now + 4) : [...stops].reverse().find((s) => s < now - 4);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: target ?? (dir === 1 ? el.scrollWidth : 0), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      {/* Controls sit above the cards */}
      <div className="container mb-6 flex items-center gap-6 lg:mb-8">
        {/* Progress: thumb width shows how much is in view, its position how far along */}
        <div aria-hidden="true" className="relative h-0.5 flex-1 bg-ink/10">
          <div
            className="absolute inset-y-0 left-0 bg-forest-800 transition-transform duration-150 ease-out"
            style={{
              width: `${state.thumb * 100}%`,
              transform: `translateX(${(state.progress * (1 - state.thumb) * 100) / state.thumb}%)`,
            }}
          />
        </div>
        <div className="flex gap-2.5">
          <ArrowButton label="Previous reviews" disabled={state.atStart} onClick={() => go(-1)} flip />
          <ArrowButton label="Next reviews" disabled={state.atEnd} onClick={() => go(1)} />
        </div>
      </div>

      <ul
        ref={track}
        tabIndex={0}
        aria-label={label}
        className="reviews-track no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 outline-none focus-visible:ring-2 focus-visible:ring-amber sm:gap-5"
      >
        {children}
      </ul>
    </>
  );
}

function ArrowButton({
  label,
  disabled,
  onClick,
  flip,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  flip?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-forest-800/25 text-forest-800 transition-colors hover:border-amber hover:bg-amber hover:text-ink disabled:pointer-events-none disabled:opacity-35"
    >
      <ArrowRight className={`h-4 w-4 ${flip ? "rotate-180" : ""}`} />
    </button>
  );
}
