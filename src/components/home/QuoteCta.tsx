import Image from "next/image";
import Link from "next/link";
import { site, whatsappUrl } from "@/data/site";
import { Phone, WhatsApp } from "../Icons";
import { BtnLabel } from "../BtnLabel";

export function QuoteCta() {
  return (
    // Full-width photo band (kept full width when the rest of the
    // homepage moved to one cream background).
    <section className="relative isolate overflow-hidden bg-forest-900 text-cream">
      <Image
        src="/images/source/hedge-farm-track.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[50%_60%]"
      />
      {/* Tint eased from 80% so the hedge and track show through. Phones
          keep 70%: there the bright sky sits behind the text, and 60% left it under 4.5:1. */}
      <div aria-hidden="true" className="absolute inset-0 bg-forest-900/70 sm:bg-forest-900/60" />
      <div className="container relative py-20 lg:py-28">
        <div className="max-w-3xl">
          <h2 className="h-section text-cream">
            {/* */}
            From one tree to a full clearance, get in touch
          </h2>
          <p className="lede mt-5 max-w-xl text-cream/90">
            Call, message or send the form for a free, no-obligation quote. We cover {site.base}, {site.region}, the
            Lake District and the North West.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`tel:${site.phoneTel}`} className="btn btn-cream">
              <BtnLabel>
                <Phone /> {site.phone}
              </BtnLabel>
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noopener" className="btn btn-outline-cream">
              <BtnLabel>
                <WhatsApp /> WhatsApp
              </BtnLabel>
            </a>
            <Link href="/contact#quote" className="btn btn-amber">
              <BtnLabel>Request a quote</BtnLabel>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
