import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { site, whatsappUrl } from "@/data/site";
import { QuoteForm } from "@/components/contact/QuoteForm";
import { steps } from "@/components/home/HowItWorks";
import { ArrowUpRight, Facebook, Instagram, Phone, WhatsApp } from "@/components/Icons";
import { BtnLabel } from "@/components/BtnLabel";

// Contact page (built 7 Nov 2026, reworked 8 Nov). Two rounded cards: contact rows on
// a dark green card on the left, the quote form on the right (visible without scrolling on
// desktop), then the three "what happens next" steps underneath. On phones the contact
// card comes first, so the call button is the first thing people reach.
// The form posts to /api/quote; email delivery (src/lib/deliver-quote.ts) is not wired up yet.

export const metadata: Metadata = pageMetadata({
  title: "Contact us for a free tree surgery quote",
  description:
    "Call, WhatsApp or send the form for a free, no-obligation quote. Based in Carlisle, covering Cumbria, the Lake District and the North West. 24/7 call-outs.",
  path: "/contact",
});

const options = [
  {
    label: "Call",
    value: site.phone,
    note: "Including 24/7 emergency call‑outs", // DRAFT (non-breaking hyphen)
    href: `tel:${site.phoneTel}`,
    external: false,
  },
  {
    label: "WhatsApp",
    value: "Chat with us", // DRAFT (no names outside the About page)
    note: "Send photos of the job straight from your phone", // DRAFT
    href: whatsappUrl(),
    external: true,
  },
  {
    label: "Email",
    value: site.email,
    note: "For plans, site details and longer enquiries", // DRAFT
    href: `mailto:${site.email}`,
    external: false,
  },
];

const socials = [
  { label: "Instagram", href: site.social.instagram, Icon: Instagram },
  { label: "Facebook", href: site.social.facebook, Icon: Facebook },
];

export default function ContactPage() {
  return (
    <section className="section">
      {/* Two rounded cards side by side: dark green contact card on the left, the cream form
          card on the right, stretched to the same height (rounded corners
          are fine on the contact cards). */}
      <div className="container grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-6">
        <div className="flex flex-col rounded-[1.25rem] bg-forest-800 p-6 text-cream sm:p-10 xl:p-12">
          <p className="dot-label text-cream/80">Contact</p>
          <h1 className="h-section mt-4 !text-[clamp(2.25rem,3vw,2.75rem)] text-cream">
            {/* "Free" dropped from the heading */}
            Tree surgery quotes across {site.region} and the North West
          </h1>
          <p className="lede mt-5 max-w-[34rem] text-cream/80">
            {/* DRAFT */}
            Call, WhatsApp or send the form. Tell us about the job and we&apos;ll get back to you to arrange a visit or
            a written quote.
          </p>

          {/* Contact rows between hairlines (the earlier minimalist design, on the green card):
              small label, the detail in bold with a note under it, a round arrow on the right.
              On hover an amber line draws along the row and the arrow fills amber. */}
          <ul className="mt-9 border-t border-cream/15">
            {options.map((o) => (
              <li key={o.label} className="border-b border-cream/15">
                <a
                  href={o.href}
                  {...(o.external ? { target: "_blank", rel: "noopener" } : {})}
                  className="group relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 py-5 sm:grid-cols-[5.25rem_minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,1fr)_auto] xl:grid-cols-[5.25rem_minmax(0,1fr)_auto]"
                >
                  {/* Label above the value on phones and on small laptops (where the card is narrow);
                      in its own column on tablets and wide screens. */}
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-cream/55">
                    {o.label}
                  </span>
                  <span className="col-start-1 row-start-2 mt-1 min-w-0 sm:col-start-2 sm:row-start-1 sm:mt-0 lg:col-start-1 lg:row-start-2 lg:mt-1 xl:col-start-2 xl:row-start-1 xl:mt-0">
                    <span
                      className={`block break-words font-display font-bold leading-tight tracking-[-0.015em] ${
                        o.label === "Email"
                          ? "text-[clamp(0.8125rem,3.8vw,1rem)] sm:text-[1.1875rem]"
                          : "text-[1.375rem]"
                      }`}
                    >
                      {/* The email may wrap, but only after the @ */}
                      {o.label === "Email" ? (
                        <>
                          {o.value.split("@")[0]}@<wbr />
                          {o.value.split("@")[1]}
                        </>
                      ) : o.label === "WhatsApp" ? (
                        // WhatsApp logo before the text
                        <span className="inline-flex items-center gap-2.5">
                          <WhatsApp className="h-[1.125rem] w-[1.125rem] shrink-0 text-whatsapp" />
                          {o.value}
                        </span>
                      ) : (
                        o.value
                      )}
                    </span>
                    <span className="mt-1 block text-sm text-cream/65">{o.note}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="col-start-2 row-span-2 row-start-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cream/25 text-cream transition-colors group-hover:border-amber group-hover:bg-amber group-hover:text-ink sm:col-start-3 sm:row-span-1 lg:col-start-2 lg:row-span-2 xl:col-start-3 xl:row-span-1"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-amber transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* Emergency strip */}
          <div className="mt-8 flex flex-col gap-4 rounded-[0.875rem] border border-amber/45 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <p>
              {/* DRAFT */}
              <span className="block font-display text-lg font-bold">Tree down or dangerous?</span>
              <span className="text-sm text-cream/75">Don&apos;t wait for a form. Call any time, day or night.</span>
            </p>
            <a
              href={`tel:${site.phoneTel}`}
              className="btn btn-amber shrink-0 self-start !px-5 !py-2.5 !text-base sm:self-auto"
            >
              <BtnLabel>
                <Phone /> Call now
              </BtnLabel>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t border-cream/10 pt-6 lg:mt-auto">
            <p className="max-w-[22rem] text-sm text-cream/70">
              <span className="font-display font-semibold text-cream">Based in {site.base}.</span> Covering{" "}
              {site.region}, the Lake District and the North West.
            </p>
            <ul className="flex gap-3" aria-label="Social media">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${site.shortName} on ${label}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream transition-colors hover:border-amber hover:bg-amber hover:text-ink"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative rounded-[1.25rem] bg-cream-2 p-6 sm:p-10 xl:p-12">
          <div id="quote" className="absolute -top-28" aria-hidden="true" />
          <QuoteForm />
        </div>
      </div>

      {/* What happens next: the homepage's three steps, compact */}
      <div className="container mt-20 lg:mt-28">
        <div>
          <p className="dot-label text-forest-700">What happens next</p>
        </div>
        <ol className="mt-6 grid gap-8 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="group relative border-t-2 border-forest-800 pt-5">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -top-0.5 h-0.5 origin-left scale-x-0 bg-amber transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-x-100 motion-reduce:transition-none"
              />
              <p className="flex items-baseline gap-3">
                <span
                  aria-hidden="true"
                  className="font-display text-sm font-semibold text-forest-800/40 transition-colors group-hover:text-amber-deep"
                >
                  0{i + 1}
                </span>
                <span className="h-card text-xl text-forest-800">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </span>
              </p>
              <p className="mt-2 max-w-sm text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
