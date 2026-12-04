"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site, type NavLink } from "@/data/site";
import { ChevronDown, Close, Menu, Phone } from "./Icons";
import { BtnLabel } from "./BtnLabel";

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(href + "/");

// Fixed header. Over a hero (a page that renders #hero-sentinel) it starts
// transparent and turns into the solid green bar just before it reaches the hero's
// text: the sentinel sits at the top of the hero copy.
// Pages without a hero get the solid bar from the start. Until the script has checked
// (`solid` is null), CSS decides from whether the page has a hero (.header-auto in
// globals.css), so hero pages don't flash the green bar while loading.
export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState<boolean | null>(null);
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  // Close the drawer on navigation (state adjusted during render, per React docs).
  // Links to the page already open don't navigate, so the drawer links close it too.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // While the drawer is open: lock the page scroll, and Escape closes it
  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const sentinel = document.getElementById("hero-sentinel");
    if (!sentinel) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSolid(true);
      return;
    }
    // The observed area starts a little below the header (84px bar + 32px), so the bar
    // is already solid by the time the hero text slides up behind it. The sentinel is
    // "above" when its top is in the upper half of the viewport, not below the fold.
    const io = new IntersectionObserver(
      ([entry]) => setSolid(!entry.isIntersecting && entry.boundingClientRect.top < window.innerHeight / 2),
      { rootMargin: "-116px 0px 0px 0px", threshold: 0 },
    );
    io.observe(sentinel);
    return () => io.disconnect();
  }, [pathname]);

  const bar = open || solid;
  const navText =
    "font-display text-[15px] font-semibold uppercase tracking-[0.04em] transition-colors hover:text-amber";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-cream transition-[background-color,box-shadow] duration-300 ${bar === null ? "header-auto" : bar ? "header-solid" : "bg-transparent"}`}
      data-solid={bar ?? undefined}
    >
      <div className="container-wide flex h-[72px] items-center justify-between gap-6 lg:h-[84px]">
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${site.name} home`}>
          <Image
            src="/images/source/logo-wordmark.png"
            alt={site.name}
            width={2053}
            height={722}
            priority
            className="h-11 w-auto lg:h-[52px]"
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {nav.map((item) =>
              "children" in item ? (
                <li key={item.label}>
                  <Dropdown label={item.label} links={item.children} pathname={pathname} navText={navText} />
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`${navText} ${isActive(pathname, item.href) ? "text-amber" : "text-cream/90"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${site.phoneTel}`}
            className="hidden items-center gap-2 whitespace-nowrap font-display text-[15px] font-semibold tracking-wide text-cream transition-colors hover:text-amber md:inline-flex lg:hidden xl:inline-flex"
          >
            <Phone className="h-4 w-4" />
            {site.phone}
          </a>
          <Link href="/contact#quote" className="btn btn-amber !px-5 !py-2 !text-base">
            <BtnLabel>Get a quote</BtnLabel>
          </Link>
          <button
            ref={toggle}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-cream transition-colors hover:bg-forest-700 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer. inert while closed, so its links are out of the tab order. */}
      <div
        id="mobile-nav"
        className={`fixed inset-x-0 bottom-0 top-[72px] z-30 overflow-y-auto bg-forest-800 transition-opacity lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        inert={!open}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) close();
        }}
      >
        <div className="container-wide flex min-h-full flex-col pb-8 pt-4">
          <ul className="divide-y divide-cream/10">
            {nav.map((item) =>
              "children" in item ? (
                <li key={item.label} className="py-4">
                  <p className="dot-label text-cream/60">{item.label}</p>
                  <ul className="mt-2 border-l border-cream/15 pl-4">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block py-2">
                          <span className="block font-display text-2xl font-semibold text-cream">{c.label}</span>
                          {c.blurb && <span className="block text-sm text-cream/60">{c.blurb}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between py-4 font-display text-2xl font-semibold text-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          <div className="mt-auto flex flex-col gap-3 pt-8">
            <a href={`tel:${site.phoneTel}`} className="btn btn-cream">
              <BtnLabel>
                <Phone /> Call {site.phone}
              </BtnLabel>
            </a>
            <Link href="/contact#quote" className="btn btn-amber">
              <BtnLabel>Get a quote</BtnLabel>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

// Desktop dropdown. Opens on hover, and on click or keyboard for touch screens
// and keyboard users. Closes on mouse leave (after a short grace period), Escape,
// clicking elsewhere, tabbing out, or navigating.
function Dropdown({
  label,
  links,
  pathname,
  navText,
}: {
  label: string;
  links: NavLink[];
  pathname: string;
  navText: string;
}) {
  const [show, setShow] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const active = links.some((l) => isActive(pathname, l.href));

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setShow(false);
  }

  const openNow = () => {
    if (timer.current) clearTimeout(timer.current);
    setShow(true);
  };
  const closeSoon = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setShow(false), 140);
  };

  useEffect(() => {
    if (!show) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setShow(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShow(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [show]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  return (
    <div
      ref={wrap}
      className="relative"
      // Hover is for mice only: a tap would open it here and the click would shut it again
      onPointerEnter={(e) => e.pointerType === "mouse" && openNow()}
      onPointerLeave={(e) => e.pointerType === "mouse" && closeSoon()}
      onBlur={(e) => {
        if (!wrap.current?.contains(e.relatedTarget as Node)) setShow(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={show}
        aria-controls="services-menu"
        onClick={() => setShow((v) => !v)}
        className={`${navText} inline-flex items-center gap-1 ${active || show ? "text-amber" : "text-cream/90"}`}
      >
        {label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${show ? "rotate-180" : ""}`} />
      </button>

      {/* pt-4 is an invisible bridge so the pointer can cross the gap without closing it */}
      <div
        id="services-menu"
        className={`absolute left-1/2 top-full w-80 -translate-x-1/2 pt-4 transition-[opacity,transform,visibility] duration-200 ${show ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}
      >
        <ul className="border border-cream/10 bg-forest-800 p-2 shadow-[0_18px_40px_rgba(11,36,28,0.35)]">
          {links.map((l) => {
            const here = isActive(pathname, l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={here ? "page" : undefined}
                  className="group block px-4 py-3 transition-colors hover:bg-forest-700 focus-visible:bg-forest-700"
                >
                  <span
                    className={`block font-display text-[17px] font-semibold ${here ? "text-amber" : "text-cream group-hover:text-amber"}`}
                  >
                    {l.label}
                  </span>
                  {l.blurb && <span className="mt-0.5 block text-sm leading-snug text-cream/65">{l.blurb}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
