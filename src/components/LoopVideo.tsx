"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play } from "./Icons";

/**
 * Looping muted clip over its poster: the homepage and hub heroes, and the project pages
 *. Fills its positioned parent. The poster frame is a next/image under
 * it, so the page paints straight away; the clip fades in once it is actually playing.
 * Phones get their own cut. A sharper AV1 cut can go first for browsers that play it, with
 * the H.264 clip as the fallback.
 *
 * Starts as soon as possible (phone heroes sat on the still for 2 to 3
 * seconds). The <video> is in the server HTML with autoplay, so the phone starts fetching
 * it while the page is still loading rather than after React starts up. It goes in as raw
 * HTML because React leaves the muted attribute out of server HTML, and browsers only
 * autoplay muted clips. Each source only matches without reduced motion, so those
 * visitors never download it; data saving stops it once the page is running.
 *
 * The clip pauses while off screen. A small round button pauses it, since it runs for more
 * than five seconds (WCAG 2.2.2). Heroes keep it top right under the header; other places
 * pass their own position.
 */
const heroButton = "right-4 top-[88px] lg:right-6 lg:top-[104px]";
const motionOK = "(prefers-reduced-motion: no-preference)";

function readAllowed() {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  return !saveData && window.matchMedia(motionOK).matches;
}
function subscribe(onChange: () => void) {
  const mq = window.matchMedia(motionOK);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function LoopVideo({
  src,
  phoneSrc,
  av1Src,
  position,
  buttonPosition = heroButton,
}: {
  src: string;
  phoneSrc?: string;
  /** Optional AV1 cut of `src`, tried before it (sharper at the same file size) */
  av1Src?: string;
  /** CSS object-position, for screens whose shape crops the clip (default: centre) */
  position?: string;
  /** Tailwind position classes for the pause button (default: top right of a hero) */
  buttonPosition?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const allowed = useSyncExternalStore(subscribe, readAllowed, () => false);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  // Raw HTML so `muted` reaches the browser before React runs (see above)
  const html =
    `<video class="hero-video absolute inset-0 h-full w-full object-cover"${position ? ` style="object-position:${esc(position)}"` : ""} muted loop playsinline autoplay preload="auto" aria-hidden="true">` +
    (phoneSrc
      ? `<source src="${esc(phoneSrc)}" type="video/mp4" media="(max-width: 767px) and ${motionOK}">`
      : "") +
    (av1Src
      ? `<source src="${esc(av1Src)}" type='video/mp4; codecs="av01.0.08M.08"' media="${motionOK}">`
      : "") +
    `<source src="${esc(src)}" type="video/mp4" media="${motionOK}"></video>`;

  // Fade in once playing (also if it started before React was running), track play state
  useEffect(() => {
    const v = wrap.current?.querySelector("video");
    if (!v) return;
    const onPlaying = () => {
      v.setAttribute("data-ready", "");
      setPlaying(true);
    };
    const onPause = () => setPlaying(false);
    v.addEventListener("playing", onPlaying);
    v.addEventListener("pause", onPause);
    const raf = requestAnimationFrame(() => {
      if (!v.paused && v.readyState >= 2) onPlaying();
    });
    return () => {
      cancelAnimationFrame(raf);
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("pause", onPause);
    };
  }, []);

  // Stop it for reduced motion (browsers that ignore media on <source>) and data saving
  useEffect(() => {
    const v = wrap.current?.querySelector("video");
    // Reads the live value: during hydration `allowed` is briefly the server's false
    if (!v || readAllowed()) return;
    v.pause();
    v.removeAttribute("autoplay");
  }, [allowed]);

  // Pause while off screen, unless the visitor paused it themselves
  useEffect(() => {
    const v = wrap.current?.querySelector("video");
    if (!v || !allowed) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [allowed, userPaused]);

  const toggle = () => {
    const v = wrap.current?.querySelector("video");
    if (!v) return;
    if (v.paused) {
      setUserPaused(false);
      v.play().catch(() => {});
    } else {
      setUserPaused(true);
      v.pause();
    }
  };

  return (
    <>
      <div ref={wrap} className="absolute inset-0" dangerouslySetInnerHTML={{ __html: html }} />
      {allowed && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className={`absolute ${buttonPosition} z-10 flex h-9 w-9 items-center justify-center rounded-full border border-cream/40 bg-forest-900/60 text-cream/90 transition-colors hover:border-cream/60 hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber`}
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
      )}
    </>
  );
}
