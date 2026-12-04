import type { Metadata } from "next";
import Link from "next/link";
import { paths, site } from "@/data/site";
import { SectionHeading } from "@/components/SectionHeading";
import { BtnLabel } from "@/components/BtnLabel";
import { ArrowRight } from "@/components/Icons";

// Branded 404. Old links from the Wix site mostly redirect (next.config.ts); anything else
// lands here with a way back into each part of the site. Next marks this page noindex.
export const metadata: Metadata = {
  title: "Page not found",
};

const links = [
  { label: "Commercial tree surgery", href: paths.commercial },
  { label: "Residential tree surgery", href: paths.residential },
  { label: "Projects", href: paths.projects },
  { label: "Machinery", href: "/machinery" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact us", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="section">
      <div className="container grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-20">
        <SectionHeading
          as="h1"
          label="Page not found"
          title="We can't find that page"
          intro={
            <>
              {/* DRAFT */}
              It may have moved when the site was rebuilt. Try one of the links here, or call us on{" "}
              <a href={`tel:${site.phoneTel}`} className="font-semibold text-forest-800 underline underline-offset-4">
                {site.phone}
              </a>
              .
            </>
          }
          actions={
            <>
              <Link href="/" className="btn btn-forest">
                <BtnLabel>Back to the homepage</BtnLabel>
              </Link>
              <Link href="/contact#quote" className="btn btn-outline-ink">
                <BtnLabel>Get a quote</BtnLabel>
              </Link>
            </>
          }
        />
        <nav aria-label="Main sections">
          <ul className="border-t border-ink/15">
            {links.map((l) => (
              <li key={l.href} className="border-b border-ink/15">
                <Link
                  href={l.href}
                  className="group relative flex items-center justify-between gap-4 py-5 font-display text-xl font-bold text-forest-800"
                >
                  {l.label}
                  <ArrowRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-amber-deep" />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-amber transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
