import { site, whatsappUrl } from "@/data/site";
import type { JobType } from "@/lib/quote";
import { SectionHeading } from "../SectionHeading";
import { QuoteForm } from "../contact/QuoteForm";
import { Phone, WhatsApp } from "../Icons";
import { BtnLabel } from "../BtnLabel";

// Closing quote section shared by the service pages and the service hubs: a dark band
// with the heading, phone and WhatsApp pinned beside the quote form while it scrolls
//. Anchor: #quote.
export function QuoteSection({
  title,
  intro = "Send the form, call or WhatsApp us. We'll arrange a site visit and send a free written quote.",
  jobType,
}: {
  title: string;
  intro?: string;
  jobType: JobType;
}) {
  return (
    <section id="quote" className="scroll-mt-20 bg-forest-800 text-cream">
      <div className="container grid gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start lg:gap-16 lg:py-24">
        <div className="lg:sticky lg:top-28">
          <SectionHeading dark title={title} intro={intro} />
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
          </div>
        </div>
        <div className="bg-cream-2 p-6 text-ink sm:p-10">
          <QuoteForm defaultJobType={jobType} />
        </div>
      </div>
    </section>
  );
}
