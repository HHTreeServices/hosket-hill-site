// Service hub pages (/commercial-tree-surgery and /residential-tree-surgery). Each hub is the
// shared ServiceHub template (src/components/service/ServiceHub.tsx) filled from one entry
// here: a short map of the services that links out to each service page, a why-us band
// and the quote form. Detail stays on the service pages.
import type { JobType } from "@/lib/quote";
import type { WorkIconName } from "@/components/WorkIcons";
import { commercialServices } from "./commercial-services";
import { services } from "./services";
import { commercialHref, paths, residentialHref } from "./site";

export type HubCard = {
  href: string;
  title: string;
  short: string;
  image: { src: string; alt: string; position?: string };
};

export type Hub = {
  metaTitle: string;
  metaDescription: string;
  path: string;
  hero: {
    label: string;
    heading: string;
    intro: string;
    /** With a video, this is its poster frame. */
    image: { src: string; alt: string; position?: string };
    video?: { src: string; phoneSrc?: string; phonePoster?: string };
  };
  services: { title: string; intro: string; cards: HubCard[] };
  why: {
    title: string;
    points: { title: string; body: string; icon?: WorkIconName }[];
    review?: string;
    /** Show the owned machines with photos, linking to /machinery. */
    fleet?: boolean;
  };
  quote: { title: string; intro?: string; jobType: JobType };
};

// ---------------------------------------------------------------------------
// Commercial hub. DRAFT copy throughout. Card order puts the two biggest commercial
// services first (they get the larger cards); each card uses its service page's hero
// photo so the hub and the page feel like one place.
const cardOrder = ["site-clearance", "crane-assisted-tree-removal", "hedge-cutting", "storm-clearance", "council-tree-work"];

export const commercialHub: Hub = {
  metaTitle: "Commercial tree surgery in Cumbria",
  metaDescription:
    "Site clearance, crane-assisted removals, hedge cutting, storm clearance and council tree work across Cumbria and the North West, with our own fleet.",
  path: paths.commercial,
  hero: {
    label: "Commercial services",
    heading: "Commercial tree work across Cumbria and the North West",
    intro:
      "For developers, farms, estates, councils and businesses. Our own team and fleet, with crane and cherry picker access for larger, more technical work.",
    // Joe's drone clip 0114 since 2 Dec 2026: a big tree felled into a field, plant waiting
    image: {
      src: "/images/video/hub-commercial-1920-poster.jpg",
      alt: "Aerial view of a large tree being felled from a field edge, with our Unimog and chipper waiting in the field",
      position: "43% 50%",
    },
    video: { src: "/videos/hub-commercial-1920.mp4", phoneSrc: "/videos/hub-commercial-phone-sq.mp4", phonePoster: "/images/video/hub-commercial-phone-sq-poster.jpg" },
  },
  services: {
    title: "What we do",
    intro: "Five services, each with its own page covering how the job runs, the kit we use and common questions.",
    cards: cardOrder.map((slug) => {
      const s = commercialServices.find((x) => x.slug === slug)!;
      return {
        href: commercialHref(s.slug),
        title: s.title,
        short: s.short,
        image: s.detail?.heroImage ?? s.image,
      };
    }),
  },
  why: {
    title: "Set up for commercial work",
    points: [
      {
        title: "Our own fleet",
        icon: "truck",
        body: "Unimog with timber crane, digger, chipper, stump grinder and timber trailer, so the right equipment is on site from day one.",
      },
      {
        title: "Specialist kit",
        icon: "crane",
        body: "Cranes, cherry pickers and tractor hedge cutters brought in for bigger and more technical jobs.",
      },
      {
        title: "24/7 call-outs",
        icon: "clock",
        body: "Storm damage and dangerous trees dealt with day or night.",
      },
      {
        title: "Planned properly",
        icon: "clipboard",
        body: "Checks before work starts, written quotes, and invoices that match the job.",
      },
    ],
    review: "John & Heather",
    fleet: true,
  },
  quote: {
    title: "Get a quote for commercial work",
    intro: "Send the form, call or WhatsApp us. We'll arrange a site visit and send a written quote.",
    jobType: "commercial",
  },
};

// ---------------------------------------------------------------------------
// Residential hub. DRAFT copy throughout, drawn from the residential research (8 Nov
// 2026): homeowners most want to know about the quote, permissions, the logs and chip
// and the state of the garden afterwards. Cards use each service page's hero photo once
// the page exists, otherwise the service's homepage photo.
export const residentialHub: Hub = {
  metaTitle: "Residential tree surgery in Carlisle, Cumbria",
  metaDescription:
    "Tree removal, pruning and crown reduction, hedge trimming, stump grinding and emergency tree work for homes and gardens across Carlisle and Cumbria.",
  path: paths.residential,
  hero: {
    label: "Residential services",
    heading: "Tree surgery for homes and gardens in Cumbria",
    intro:
      "Tree removal, pruning, hedges and stumps for homeowners across Carlisle, Cumbria and the Lake District. Free written quotes, and the garden left tidy.",
    // Joe's drone clip 0112 since 2 Dec 2026: the climber taking a tree down beside houses
    image: {
      src: "/images/video/hub-residential-1920-poster.jpg",
      alt: "Aerial view of one of our climbers cutting down a tree beside a row of houses",
      position: "50% 50%",
    },
    video: { src: "/videos/hub-residential-1920.mp4", phoneSrc: "/videos/hub-residential-phone-sq.mp4", phonePoster: "/images/video/hub-residential-phone-sq-poster.jpg" },
  },
  services: {
    title: "What we do",
    intro: "Five services for homes and gardens, each with its own page covering how the job runs and common questions.",
    cards: services.map((s) => ({
      href: residentialHref(s.slug),
      title: s.title,
      short: s.short,
      image: s.detail?.heroImage ?? s.image,
    })),
  },
  why: {
    title: "What you can expect",
    points: [
      {
        title: "Free written quotes",
        icon: "document",
        body: "A clear price in writing, with what happens to the logs, chip and stump set out.",
      },
      {
        title: "Checks before we start",
        icon: "clipboard",
        body: "Protected trees, conservation areas and nesting birds checked before any work is booked.",
      },
      {
        title: "Honest advice",
        icon: "chat",
        body: "If a lighter prune would solve the problem, we'll say so.",
      },
      {
        title: "Left tidy",
        icon: "broom",
        body: "Branches chipped on site, and the garden cleared and tidied before we leave.",
      },
    ],
    review: "Alison",
    fleet: true,
  },
  quote: {
    title: "Get a quote for your garden",
    intro: "Send a few photos on WhatsApp, or use the form. We'll arrange a visit and send a free written quote.",
    jobType: "residential",
  },
};
