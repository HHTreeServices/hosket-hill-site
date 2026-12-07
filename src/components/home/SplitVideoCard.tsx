"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Pause, Play } from "../Icons";
import { ArtImage } from "../ArtImage";

export type SplitCardData = {
  href: string;
  title: string;
  line: string;
  video: string;
  /** Smaller upright cut for phones, under 640px, with its first frame as phonePoster */
  phoneVideo?: string;
  phonePoster?: string;
  poster: { src: string; alt: string };
  /** Where the action sits in the frame, kept in view as the tile narrows */
  focus: string;
};

type Mode = "off" | "hover" | "scroll";
const queries = ["(prefers-reduced-motion: reduce)", "(hover: hover)"];

function readMode(): Mode {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  if (saveData || window.matchMedia(queries[0]).matches) return "off";
  return window.matchMedia(queries[1]).matches ? "hover" : "scroll";
}

function subscribe(onChange: () => void) {
  const lists = queries.map((q) => window.matchMedia(q));
  lists.forEach((l) => l.addEventListener("change", onChange));
  return () => lists.forEach((l) => l.removeEventListener("change", onChange));
}

/**
 * One of the two homepage tiles. With a mouse, clips
 * play only on hover or keyboard focus: the hovered tile widens (see
 * .split-row in globals.css) and plays, the other narrows and pauses. So that hover or
 * scrolling starts the clip at once, it downloads in the background as the section nears
 * the screen. Touch screens have no hover, so there each clip plays while its tile
 * is at least half on screen and pauses once it scrolls away, with a small pause button
 * (WCAG 2.2.2); phones get a smaller upright cut. Reduced motion and data saving keep the
 * poster still, and never download the clip.
 */
export function SplitVideoCard({ card }: { card: SplitCardData }) {
  const ref = useRef<HTMLVideoElement>(null);
  const mode = useSyncExternalStore(subscribe, readMode, () => "off" as Mode);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  // Fetch the clip before the tile reaches the screen, so hover (mouse) or scrolling (touch)
  // starts it at once. Waiting until the tile was half on screen left phones on the still
  // frame for several seconds, often until they had scrolled past.
  useEffect(() => {
    const v = ref.current;
    if (!v || mode === "off") return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        v.preload = "auto";
        v.load();
        io.disconnect();
      },
      { rootMargin: mode === "hover" ? "600px 0px" : "100% 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [mode]);

  // Touch: play while the tile is mostly on screen
  useEffect(() => {
    const v = ref.current;
    if (!v || mode !== "scroll") return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !userPaused) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [mode, userPaused]);

  function play() {
    if (mode === "hover") ref.current?.play().catch(() => {});
  }
  function pause() {
    if (mode === "hover") ref.current?.pause();
  }
  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      setUserPaused(false);
      v.play().catch(() => {});
    } else {
      setUserPaused(true);
      v.pause();
    }
  }

  return (
    <div className="relative">
      <Link
        href={card.href}
        onMouseEnter={play}
        onMouseLeave={pause}
        onFocus={play}
        onBlur={pause}
        className="split-card group relative block h-[400px] overflow-hidden bg-forest-900 text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber sm:h-[440px] lg:h-[480px]"
      >
        {/* On phones the poster is the phone cut's own first frame, so the clip takes over without a jump */}
        <ArtImage
          src={card.poster.src}
          phoneSrc={card.phonePoster ?? card.poster.src}
          media="(max-width: 639px)"
          alt={card.poster.alt}
          sizes="(min-width: 768px) 70vw, 100vw"
          position={card.focus}
        />
        <video
          ref={ref}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="split-video absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: card.focus }}
          onPlaying={(e) => {
            e.currentTarget.setAttribute("data-ready", "");
            setPlaying(true);
          }}
          onPause={() => setPlaying(false)}
        >
          {card.phoneVideo && <source src={card.phoneVideo} type="video/mp4" media="(max-width: 639px)" />}
          <source src={card.video} type="video/mp4" />
        </video>
        {/* Darker at the top, where the title sits */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(11,36,28,0.78)_0%,rgba(11,36,28,0.3)_45%,rgba(11,36,28,0.1)_100%)]"
        />
        <div aria-hidden="true" className="split-shade absolute inset-0 bg-forest-900/25 opacity-0" />

        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-6 p-6 sm:p-8">
          <div className="min-w-0">
            <h3 className="font-display text-[2.25rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[2.5rem]">
              {card.title}
            </h3>
            <div className="split-line">
              <div>
                {/* Fixed measure where tiles widen (globals.css), so the line doesn't rewrap while the tile changes width */}
                <p className="split-text max-w-sm pt-3 text-cream/90 sm:text-[17px]">{card.line}</p>
              </div>
            </div>
          </div>
          <span className="split-arrow flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber text-ink">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
      </Link>
      {/* Outside the link, since a button can't sit inside one. Bottom left, clear of the title,
          the arrow and the floating WhatsApp button. */}
      {mode === "scroll" && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? `Pause ${card.title.toLowerCase()} video` : `Play ${card.title.toLowerCase()} video`}
          className="absolute bottom-4 left-4 flex h-9 w-9 items-center justify-center rounded-full border border-cream/40 bg-forest-900/60 text-cream/90 transition-colors hover:border-cream/60 hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
      )}
    </div>
  );
}
