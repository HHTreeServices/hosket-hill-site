import type { Metadata, Viewport } from "next";
import { Archivo, Barlow } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { commercialServices } from "@/data/commercial-services";
import { services } from "@/data/services";
import { commercialHref, paths, residentialHref, site } from "@/data/site";
import { defaultShareImage } from "@/lib/seo";

const display = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const body = Barlow({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

// Site-wide defaults. Each page sets its own title, description, canonical URL and share
// image through pageMetadata() in src/lib/seo.ts. Favicons come from the icon files in
// this folder (favicon.ico, icon.png, apple-icon.png) and manifest.ts.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Tree surgeons in Carlisle`,
    // Short brand suffix keeps page titles within Google's ~60 characters
    template: `%s | ${site.shortName}`,
  },
  description:
    "Commercial and residential tree surgery across Cumbria and the Lake District, from a Carlisle firm with its own fleet. 24/7 emergency call-outs.",
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  formatDetection: { telephone: true, email: true, address: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_GB",
    images: [defaultShareImage],
  },
  twitter: { card: "summary_large_image", images: [defaultShareImage.url] },
};

export const viewport: Viewport = {
  themeColor: "#0b241c",
};

// Site-wide structured data, one linked graph on every page:
// - Organization: the company behind the site (legal name, Companies House number,
//   registered office, logo and profiles).
// - LocalBusiness: the tree surgery business customers find locally, linked to the
//   Organization, with its areas, hours and service list. Service pages point their
//   `provider` at its @id.
// - WebSite: the site itself, published by the Organization.
// No star rating here: Google ignores reviews a business marks up about itself.
const ids = {
  organization: `${site.url}/#organization`,
  business: `${site.url}/#business`,
  website: `${site.url}/#website`,
};
const logo = {
  "@type": "ImageObject",
  url: `${site.url}/icons/logo-512.png`,
  width: 512,
  height: 512,
};
const companiesHouseUrl = `https://find-and-update.company-information.service.gov.uk/company/${site.company.number}`;
const profiles = [site.social.facebook, site.social.instagram, site.googleMapsUrl];

const organization = {
  "@type": "Organization",
  "@id": ids.organization,
  name: site.name,
  alternateName: site.shortName,
  legalName: site.company.legalName,
  url: site.url,
  logo,
  image: logo,
  email: site.email,
  telephone: site.phoneTel,
  founder: { "@type": "Person", name: site.founder, jobTitle: "Founder and lead arborist" },
  identifier: { "@type": "PropertyValue", propertyID: "Companies House number", value: site.company.number },
  address: {
    "@type": "PostalAddress",
    streetAddress: site.company.officeAddress.street,
    addressLocality: site.company.officeAddress.town,
    addressRegion: site.company.officeAddress.county,
    postalCode: site.company.officeAddress.postcode,
    addressCountry: "GB",
  },
  sameAs: [...profiles, companiesHouseUrl],
};

const localBusiness = {
  "@type": "LocalBusiness",
  "@id": ids.business,
  name: site.name,
  url: site.url,
  parentOrganization: { "@id": ids.organization },
  telephone: site.phoneTel,
  email: site.email,
  founder: { "@type": "Person", name: site.founder },
  image: `${site.url}/images/source/fleet-unimog-crane.jpg`,
  logo,
  priceRange: "££",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Carlisle",
    addressRegion: "Cumbria",
    addressCountry: "GB",
  },
  description:
    "Commercial and residential tree surgery: site clearance, crane-assisted removals, hedge cutting, pruning, stump grinding and 24/7 emergency call-outs.",
  areaServed: [
    ...site.areas.map((a) => ({ "@type": "Place", name: a })),
    { "@type": "AdministrativeArea", name: "Cumbria" },
    ...site.northernAreas.map((a) => ({ "@type": "AdministrativeArea", name: a })),
  ],
  sameAs: profiles,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  // Every service page, grouped as on the site
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Tree surgery services",
    itemListElement: [
      { name: "Commercial tree surgery", path: paths.commercial, list: commercialServices.map((s) => ({ name: s.title, path: commercialHref(s.slug) })) },
      { name: "Residential tree surgery", path: paths.residential, list: services.map((s) => ({ name: s.title, path: residentialHref(s.slug) })) },
    ].map((group) => ({
      "@type": "OfferCatalog",
      name: group.name,
      url: `${site.url}${group.path}`,
      itemListElement: group.list.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: `${site.url}${s.path}` },
      })),
    })),
  },
};

const website = {
  "@type": "WebSite",
  "@id": ids.website,
  name: site.name,
  url: site.url,
  inLanguage: "en-GB",
  publisher: { "@id": ids.organization },
};

const structuredData = { "@context": "https://schema.org", "@graph": [organization, localBusiness, website] };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior: Next turns smooth scrolling off while it changes page, so a
    // new page opens at the very top instead of stopping short under the fixed header.
    <html lang="en-GB" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        {/* Header is fixed; heroes pull themselves up under it with a negative margin. */}
        <main id="main" tabIndex={-1} className="flex-1 pt-[72px] lg:pt-[84px]">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
