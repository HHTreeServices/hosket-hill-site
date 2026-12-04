export const site = {
  name: "Hosket Hill Tree Services",
  shortName: "Hosket Hill",
  url: "https://www.hoskethilltreeservices.com",
  founder: "Joe Sunderland",
  base: "Carlisle",
  phone: "07512 476 453",
  phoneTel: "+447512476453",
  whatsapp: "447512476453",
  email: "info@hoskethilltreeservices.com",
  // From the current site. Google rating is in the brief; profile link not supplied.
  experience: "over a decade",
  customers: "200+",
  googleRating: "5.0",
  googleProfileUrl: "", // [PLACEHOLDER: Google Business Profile link]
  // The Google Business Profile, from its Google Maps link. Used only in
  // the schema's sameAs; googleProfileUrl stays empty so no visible Google button shows
  // (the profile link isn't needed on the site).
  googleMapsUrl: "https://maps.google.com/?cid=14627201812553463054",
  social: {
    facebook: "https://www.facebook.com/p/Hosket-Hill-Tree-Services-100076399770155/",
    instagram: "https://www.instagram.com/hoskethilltreeservices/",
  },
  areas: [
    "Carlisle",
    "Penrith",
    "Keswick",
    "Cockermouth",
    "Wigton",
    "Ambleside",
    "the Lake District",
    "Eden Valley",
    "Appleby",
  ],
  region: "Cumbria",
  // Counties further afield, shown as "Further afield"
  // (site wording says "the North West" since 8 Nov 2026). Joe to confirm how far
  // he will travel. Used by the About page and the footer.
  northernAreas: [
    "Northumberland",
    "Tyne and Wear",
    "County Durham",
    "Lancashire",
    "North Yorkshire",
    "West Yorkshire",
  ],
  // Companies House, checked 7 Nov 2026: director Joseph Edward Sunderland, incorporated
  // 28 May 2026. Confirm with Joe that the business now trades through this company.
  company: {
    legalName: "Hosket Hill Arb Ltd",
    number: "17247833",
    registeredIn: "England and Wales",
    office: "Unit 4 Cooper Way, Carlisle, Cumbria CA3 0JG", // non-breaking space keeps the postcode together
    // The same registered office, split up for the Organization schema
    officeAddress: { street: "Unit 4 Cooper Way", town: "Carlisle", county: "Cumbria", postcode: "CA3 0JG" },
  },
} as const;

// Section paths. Keyword-led URLs: every service page sits under its
// section, e.g. /residential-tree-surgery/tree-removal.
export const paths = {
  commercial: "/commercial-tree-surgery",
  residential: "/residential-tree-surgery",
  projects: "/projects",
} as const;
export const commercialHref = (slug: string) => `${paths.commercial}/${slug}`;
export const residentialHref = (slug: string) => `${paths.residential}/${slug}`;
export const projectHref = (slug: string) => `${paths.projects}/${slug}`;

export type NavLink = { label: string; href: string; blurb?: string };
export type NavItem = NavLink | { label: string; children: NavLink[] };

// "Services" opens a dropdown on desktop and a sub-list in the mobile menu.
export const nav: NavItem[] = [
  {
    label: "Services",
    children: [
      { label: "Commercial", href: paths.commercial, blurb: "Councils, estates, farms and developers" },
      { label: "Residential", href: paths.residential, blurb: "Homes and gardens" },
    ],
  },
  { label: "Projects", href: paths.projects },
  { label: "Machinery", href: "/machinery" },
  { label: "Reviews", href: "/reviews" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Opens a WhatsApp chat with an empty message box (no prefilled text).
// Pass a message only where a specific prompt is wanted.
export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
