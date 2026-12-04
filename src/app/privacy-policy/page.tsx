import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import type { ReactNode } from "react";
import Link from "next/link";
import { site } from "@/data/site";
import { SectionHeading } from "@/components/SectionHeading";

// DRAFT throughout. Written for how this site actually works: hosted on Vercel, no cookies or analytics,
// enquiries by form, phone, email or WhatsApp. Joe to confirm the retention periods.
// The form provider is not named. Update the date
// below whenever this changes.
const lastUpdated = "3 December 2026";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy",
  description: `How ${site.name} collects, uses and protects your personal information.`,
  path: "/privacy-policy",
});

const co = site.company;
const email = (
  <a href={`mailto:${site.email}`} className="break-words">
    {site.email}
  </a>
);

const sections: { id: string; title: string; body: ReactNode }[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          {site.name} is a trading name of {co.legalName}, a company registered in {co.registeredIn} (company no.{" "}
          {co.number}). Our registered office is {co.office}.
        </p>
        <p>
          We are the data controller for the personal information you give us through this website, by phone, by email
          or on WhatsApp. If you have any questions about this policy, email us at {email}.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "What information we collect",
    body: (
      <>
        <p>When you get in touch or ask for a quote, we may collect:</p>
        <ul>
          <li>your name, phone number and email address</li>
          <li>your postcode or the address of the site or property</li>
          <li>details of the work you need, and any photos you send us</li>
          <li>anything else you choose to tell us about the job</li>
        </ul>
        <p>
          When you visit the website, our hosting provider automatically records basic technical information such as
          your IP address, browser and device type, and the pages you request. This is used to keep the site running and
          secure.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use your information",
    body: (
      <>
        <p>We use your information to:</p>
        <ul>
          <li>reply to your enquiry, arrange a site visit and send you a written quote</li>
          <li>carry out the work, keep you updated and send invoices</li>
          <li>keep business, accounting and tax records</li>
          <li>keep the website working and secure</li>
        </ul>
        <p>
          Under UK data protection law (the UK GDPR), we rely on our legitimate interest in responding to enquiries and
          running our business. Once you ask us to do a job, we also rely on the need to perform our contract with you.
          Some records we keep because the law requires it.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <>
        <p>
          This website does not use cookies for analytics, advertising or tracking, so there is nothing to accept or
          decline.
        </p>
        <p>
          The site links to our Facebook and Instagram pages and to WhatsApp. If you follow those links, those services
          may set their own cookies under their own privacy policies.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share your information with",
    body: (
      <>
        <p>We never sell your personal information. We only share it where we need to, with:</p>
        <ul>
          <li>Vercel, which hosts this website</li>
          {/* DRAFT (Turnstile added to the quote form) */}
          <li>Cloudflare, whose Turnstile service checks that enquiries sent through our form come from a person, not a spam bot</li>
          <li>WhatsApp (Meta), if you choose to message us there</li>
          <li>our accountants and HMRC, for accounting and tax</li>
          <li>subcontractors, only where they are needed to carry out work you have asked us to do</li>
        </ul>
        <p>We will not share your information with anyone else unless you agree to it or the law requires it.</p>
      </>
    ),
  },
  {
    id: "how-long",
    title: "How long we keep your information",
    body: (
      <>
        <ul>
          <li>
            If you make an enquiry but we do not go on to work together, we keep your details for up to 24 months from
            when we last spoke.
          </li>
          <li>
            If you become a customer, we keep your details for as long as we work together, then for six years after the
            end of the financial year, as required for tax and accounting.
          </li>
        </ul>
        <p>After that, we delete your information securely.</p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>You have the right to:</p>
        <ul>
          <li>ask for a copy of the information we hold about you</li>
          <li>ask us to correct anything that is wrong</li>
          <li>ask us to delete your information, unless we have to keep it by law</li>
          <li>object to, or ask us to limit, how we use your information</li>
        </ul>
        <p>
          To make a request, email {email}. We will reply within one month. If you are unhappy with how we have handled
          your information, you can complain to the Information Commissioner&apos;s Office (ICO) at{" "}
          <a href="https://ico.org.uk" target="_blank" rel="noopener">
            ico.org.uk
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Keeping your information safe",
    body: (
      <p>
        We take sensible steps to protect your information from loss, misuse or unauthorised access. No method of
        sending information over the internet is completely secure, but we do our best to protect anything you send us.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>Our services are not aimed at children, and we do not knowingly collect information from anyone under 16.</p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy from time to time, for example if we change how the website works. The date at the top
        of the page shows when it was last changed.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <p>
        For anything to do with your personal information, email {email} or call{" "}
        <a href={`tel:${site.phoneTel}`}>{site.phone}</a>.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          as="h1"
          label="Legal"
          title="Privacy policy"
          intro={`How ${site.name} collects, uses and looks after your personal information.`}
        />
        <p className="mt-5 text-sm text-ink-soft">Last updated {lastUpdated}</p>

        <div className="mt-12 grid gap-12 border-t border-ink/10 pt-12 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:items-start lg:gap-16">
          {/* Contents: stays pinned beside the policy on desktop */}
          <nav aria-label="On this page" className="lg:sticky lg:top-28">
            <p className="dot-label text-forest-700">On this page</p>
            <ol className="mt-4 space-y-0.5">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="group flex items-baseline gap-3 py-1.5 text-ink-soft transition-colors hover:text-forest-800"
                  >
                    <span className="w-6 shrink-0 font-display text-sm font-semibold text-forest-800/35 transition-colors group-hover:text-amber-deep">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="legal max-w-[44rem]">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <h2>
                  <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                {s.body}
              </section>
            ))}
            <p className="!mt-14 border-t border-ink/10 pt-6 text-sm">
              <Link href="/">Back to the homepage</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
