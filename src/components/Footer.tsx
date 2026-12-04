import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { commercialServices } from "@/data/commercial-services";
import { services } from "@/data/services";
import { commercialHref, paths, residentialHref, site, whatsappUrl } from "@/data/site";
import { Year } from "./Year";
import { Facebook, Instagram, WhatsApp } from "./Icons";

const socials = [
  { label: "Instagram", href: site.social.instagram, Icon: Instagram },
  { label: "Facebook", href: site.social.facebook, Icon: Facebook },
];

const contact = [
  { label: "Call", value: site.phone, href: `tel:${site.phoneTel}`, external: false },
  // Same wording as the contact page, with WhatsApp's own logo in its green
  { label: "WhatsApp", value: "Chat with us", href: whatsappUrl(), external: true, logo: true },
  { label: "Email", value: site.email, href: `mailto:${site.email}`, external: false },
];

const company = [
  { label: "Projects", href: paths.projects },
  { label: "Machinery", href: "/machinery" },
  { label: "Reviews", href: "/reviews" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Three tiers, all square: brand and contact beside the link columns, then the areas
// we cover, then the legal line (copyright, company name and number, registered office).
export function Footer() {
  const { company: co } = site;
  return (
    <footer className="bg-forest-900 text-cream">
      {/* Wide screens: brand and contact in a column beside the links. Tablet and small
          laptop: brand left and contact right across the top, links below (keeps the
          email address on one line). Phones: everything stacked. */}
      <div className="container grid gap-12 py-14 lg:py-16 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] xl:gap-16">
        <div className="max-w-md md:grid md:max-w-none md:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] md:gap-x-12 xl:block xl:max-w-md">
          <div>
            <Image
              src="/images/source/logo-wordmark.png"
              alt={site.name}
              width={2053}
              height={722}
              className="h-14 w-auto"
            />
            <p className="mt-6 text-cream/75">
              Tree surgeons based in {site.base}, working across {site.region} and the Lake District. Commercial and
              residential, with our own fleet.
            </p>
          </div>

          <div>
            {/* Contact rows between hairlines: small label, then the detail itself */}
            <ul className="mt-7 border-t border-cream/10 md:mt-0 xl:mt-7">
              {contact.map((c) => (
                <li key={c.label} className="border-b border-cream/10">
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener" } : {})}
                    className="group flex items-center gap-4 py-3"
                  >
                    <span className="w-[4.75rem] shrink-0 font-display text-xs font-semibold uppercase tracking-[0.12em] text-cream/50 sm:w-20">
                      {c.label}
                    </span>
                    <span className="flex min-w-0 items-center gap-2 break-words font-display text-base font-semibold transition-colors group-hover:text-amber sm:text-lg">
                      {"logo" in c && c.logo && <WhatsApp className="h-5 w-5 shrink-0 text-whatsapp" />}
                      {c.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Phones: Commercial full width, Residential and Company side by side */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-[1.35fr_1fr_0.75fr] lg:gap-x-10">
          <FooterCol
            className="col-span-2 sm:col-span-1"
            title="Commercial"
            links={[
              { label: "All commercial work", href: paths.commercial },
              ...commercialServices.map((s) => ({ label: s.title, href: commercialHref(s.slug) })),
            ]}
          >
            {/* Social buttons under the Commercial links */}
            <ul className="mt-8 flex gap-3" aria-label="Social media">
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
          </FooterCol>
          <FooterCol
            title="Residential"
            links={[
              { label: "All residential services", href: paths.residential },
              ...services.map((s) => ({ label: s.title, href: residentialHref(s.slug) })),
            ]}
          />
          <FooterCol title="Company" links={company} />
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:gap-8">
          <p className="dot-label shrink-0 text-cream/80">Areas we cover</p>
          {/* Same two groups as the About page's "Where we work" */}
          <div className="space-y-1 text-cream/65">
            <p>
              <span className="font-semibold text-cream/85">{site.region} and the Lake District:</span>{" "}
              {listJoin(site.areas)}.
            </p>
            <p>
              <span className="font-semibold text-cream/85">Further afield:</span>{" "}
              {listJoin(site.northernAreas)}.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10">
        {/* Classic legal line, left-aligned so it stays clear of the WhatsApp button */}
        <div className="container flex flex-col gap-3 py-6 text-sm text-cream/50 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
          <div className="space-y-1">
            <p>
              <span className="text-cream/75">
                © <Year /> {site.name}.
              </span>{" "}
              A trading name of {co.legalName}, registered in {co.registeredIn},{" "}
              <span className="whitespace-nowrap">company no. {co.number}.</span>
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-1">
              <p>Registered office: {co.office}.</p>
              <Link
                href="/privacy-policy"
                className="-my-2 inline-block py-2 text-cream/75 underline decoration-cream/30 underline-offset-4 transition-colors hover:text-amber hover:decoration-amber"
              >
                Privacy policy
              </Link>
            </div>
            {/* [PLACEHOLDER: credentials and insurance line once confirmed] */}
          </div>
          {/* Agency credit, bottom right and fainter still. The right padding keeps
              it clear of the floating WhatsApp button until the gutter is wide enough. */}
          <a
            href="https://www.wearekestrel.com"
            target="_blank"
            rel="noopener"
            className="-my-2 shrink-0 self-end whitespace-nowrap py-2 text-cream/25 transition-colors hover:text-cream/60 max-md:pr-[4.5rem] md:max-[1415px]:pr-16"
          >
            Website by Kestrel
          </a>
        </div>
      </div>
    </footer>
  );
}

// "a, b and c", with the first letter capitalised ("the Lake District" starts a list item).
function listJoin(items: readonly string[]) {
  const cap = items.map((s, i) => (i === 0 ? s[0].toUpperCase() + s.slice(1) : s));
  return cap.length > 1 ? `${cap.slice(0, -1).join(", ")} and ${cap[cap.length - 1]}` : cap.join("");
}

function FooterCol({
  title,
  links,
  className = "",
  children,
}: {
  title: string;
  links: { label: string; href: string }[];
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={className}>
      <h2 className="dot-label text-cream">{title}</h2>
      <ul className="mt-5 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-cream/80 transition-colors hover:text-amber">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}
