// Projects. The current Wix site has no project write-ups (its gallery pages are
// unedited template text), so these four are placeholders until Joe sends real jobs
// with photos. Each project has its own case study page at /projects/<slug>
//. To add a real project, add an entry: give it a slug that names
// the job and town (e.g. "site-clearance-penrith"), the fields below, at least one
// photo, and drop `placeholder` so the page can be indexed by search engines.
// The kind of job, shown as the small label on cards and the case study page. There is no
// commercial or residential tag: often we can't tell from the photos.
export type ProjectCategory = "Tree shaping" | "Crown reduction" | "Tree removal" | "Site clearance" | "Hedge work";

type Photo = { src: string; alt: string; position?: string };

export type Project = {
  slug: string;
  title: string;
  /** Nearest town or area. Leave out when unknown: the Location row and card line then hide. */
  town?: string;
  clientType: string;
  category: ProjectCategory;
  /** Only pre-selects the job type on the quote form; not shown anywhere. */
  commercial?: boolean;
  /** Two or three lines: shown on the index row's page and as the case study's lead. */
  summary: string;
  /** The service page this job belongs to (section and slug). */
  service: { section: "commercial" | "residential"; slug: string };
  /** Machines used, as slugs from machinery.ts (linked on the case study page). */
  kit: string[];
  year?: string;
  duration?: string;
  /** Main photo (and the card photo). With a video it is the card photo only. Leave out until a
   *  real one is supplied: a grey placeholder shows instead. */
  image?: Photo;
  /** A clip at the top of the case study. "wide" (16:9) runs the full width; "tall" (an upright
   *  phone clip) sits beside the before and after photos, all three at 9:16. */
  video?: { src: string; phoneSrc?: string; poster: string; shape: "wide" | "tall" };
  before?: Photo;
  after?: Photo;
  /** "slider" only when before and after were shot from the same spot. Default: side by side. */
  compare?: "slider" | "pair";
  gallery?: Photo[];
  /** Case study sections. Each one only shows when it has text. */
  sections?: { job?: string; approach?: string; result?: string };
  /** A customer review from reviews.ts (by name), only if it's about this job. */
  review?: string;
  /** Still a placeholder: the case study page is kept out of search results. */
  placeholder?: boolean;
};

const blank = {
  clientType: "[PLACEHOLDER: client type]",
  summary: "[PLACEHOLDER: two or three lines on the job: what needed doing, where, and the result]",
  kit: [] as string[],
  year: "[PLACEHOLDER: year]",
  sections: {
    job: "[PLACEHOLDER: the job. What the client needed and why, the site and any constraints]",
    approach: "[PLACEHOLDER: how we did it. The method, the kit, permissions and how long it took]",
    result: "[PLACEHOLDER: the result. What was left on site, and anything the client said]",
  },
  placeholder: true,
};

// Four jobs picked from Joe's photos and clips. DRAFT: the write-ups are
// inferred from what the photos and clips show. Places and years come from the files' own
// location and date data (rounded to the nearest town); client types are inferred from the
// setting. All of it is for Joe to confirm.
export const projects: Project[] = [
  {
    ...blank,
    slug: "avenue-tree-shaping",
    title: "Shaping an avenue of trees east of Carlisle",
    town: "East of Carlisle",
    clientType: "Private property",
    year: "2026",
    kit: ["cherry-picker", "pickup"],
    summary:
      "The trees along a private drive had grown full and shapeless. We clipped each one back into a neat cone, so the avenue reads as one matched row.",
    sections: {
      job: "The trees lining the drive had each grown out into a heavy, rounded crown. Some were bigger than others, and the avenue had lost the clean, even look it was planted for.",
      approach:
        "We worked along the row one tree at a time from a spider lift, taking each crown back to the same cone and checking it against its neighbours as we went. A groundworker followed on, clearing the clippings off the lawn and the drive.",
      result: "A crisp, even avenue, each tree matching the next, with the lawn and drive left clear.",
    },
    placeholder: false,
    category: "Tree shaping",
    service: { section: "residential", slug: "tree-pruning-and-crown-reduction" },
    // Joe's clips IMG_4052 (pan along the drive) and IMG_4055 (the finished row)
    image: { src: "/images/client/avenue-after.jpg", alt: "A row of trees along a driveway, freshly clipped into neat cone shapes", position: "50% 28%" },
    video: {
      src: "/videos/project-avenue.mp4",
      poster: "/images/video/project-avenue-poster.jpg",
      shape: "tall",
    },
    before: { src: "/images/client/avenue-before.jpg", alt: "The avenue of trees along the drive before shaping, full and rounded", position: "50% 55%" },
    after: { src: "/images/client/avenue-after.jpg", alt: "The same avenue after shaping, each tree clipped into a neat cone", position: "50% 55%" },
  },
  {
    ...blank,
    slug: "field-edge-clearance",
    title: "Clearing an overgrown field edge",
    clientType: "Farm",
    year: "2026",
    kit: ["digger", "chipper", "unimog"],
    summary:
      "Trees and scrub had spread out from a field boundary. We felled them, fed them whole into the chipper with the digger and left a clean, open field edge.",
    sections: {
      job: "The strip between the field and the old hedge line had filled with self-seeded trees and scrub. It was creeping into the field and shading out the grass along the edge.",
      approach:
        "We felled the growth and let the digger do the lifting: it picked up each tree whole and fed it straight into the chipper, which blew the chip into the back of the Unimog. Nothing was dragged across the field by hand, and the three machines worked their way along the edge together.",
      result: "A clear, open field edge with no brash piles left behind. Everything we cut left site as chip.",
    },
    placeholder: false,
    category: "Site clearance",
    commercial: true,
    service: { section: "commercial", slug: "site-clearance" },
    // Joe's drone clip 0013, with stills from clips 0004 and 0007 of the same field edge
    image: { src: "/images/client/field-edge-chipper.jpg", alt: "From above: a felled tree being fed into the chipper behind our Unimog on a field edge", position: "62% 45%" },
    video: {
      src: "/videos/project-field-edge-1920.mp4",
      phoneSrc: "/videos/project-field-edge-960.mp4",
      poster: "/images/video/project-field-edge-poster.jpg",
      shape: "wide",
    },
    gallery: [
      { src: "/images/client/field-edge-clearance.jpg", alt: "Our digger feeding brash into the chipper behind the Unimog along the field edge", position: "50% 50%" },
      { src: "/images/video/commercial-1280-v2-poster.jpg", alt: "From above: the digger and chipper working behind the Unimog", position: "40% 40%" },
    ],
  },
  {
    ...blank,
    slug: "lane-side-tree-felling",
    title: "Felling a tree beside a lane near Brampton",
    town: "Near Brampton",
    clientType: "Rural property",
    year: "2026",
    // Inferred from IMG_3880: the Unimog with a chipper on the lane, and a digger arm in shot
    kit: ["unimog", "chipper", "digger"],
    summary:
      "A tall, ivy-covered tree stood on the edge of a narrow lane, beside a stone barn. We took it down in sections, chipped the brash and left the verge tidy.",
    sections: {
      job: "The tree grew on the verge of a single-track lane, a few metres from a stone barn. Heavy ivy ran up the trunk and through the crown, adding weight and hiding the wood underneath.",
      approach:
        "With the barn on one side and the lane on the other, there was no room to drop the tree whole. We took the crown down in sections first, then brought the main stem down in a controlled fell. Brash went straight through the chipper and the digger moved the heavy timber, so the lane was cleared as we went and never blocked for long.",
      result: "The lane is open, the barn is clear of overhanging branches, and the stump is cut low in a tidy verge.",
    },
    placeholder: false,
    category: "Tree removal",
    service: { section: "residential", slug: "tree-removal" },
    // Joe's photos IMG_3880 and IMG_3902 (taken from different spots, so side by side). The
    // before and after lead the page at their full 3:4; `image` is the card photo only.
    image: { src: "/images/client/lane-tree-before.jpg", alt: "A tall, ivy-covered tree beside a narrow lane and a stone barn", position: "50% 72%" },
    before: { src: "/images/client/lane-tree-before.jpg", alt: "A tall, ivy-covered tree beside a narrow lane and a stone barn, before felling", position: "50% 40%" },
    after: { src: "/images/client/lane-tree-after.jpg", alt: "The same lane after the tree was felled, with the stump cut low and the verge cleared", position: "35% 60%" },
  },
  {
    ...blank,
    slug: "garden-crown-reduction",
    title: "Reducing a garden tree's crown near Carlisle",
    town: "Near Carlisle",
    clientType: "Homeowner",
    year: "2026",
    duration: "One day",
    kit: ["chipper"],
    summary:
      "A big garden tree had spread wide over the lawn and patio. We reduced the whole crown evenly, keeping its natural rounded shape, in a single day.",
    sections: {
      job: "The tree had outgrown the garden. Its crown spread out over the lawn and the patio seating, and shaded much of the garden.",
      approach:
        "We reduced the crown all the way round, cutting back to healthy side branches so the tree keeps a natural shape rather than looking chopped. Branches went through the chipper as we worked, and the whole job was finished in a day.",
      result: "A smaller, balanced tree that keeps its rounded shape and lets more light onto the lawn and patio.",
    },
    placeholder: false,
    category: "Crown reduction",
    service: { section: "residential", slug: "tree-pruning-and-crown-reduction" },
    // Joe's photos IMG_4834 and IMG_4838
    image: { src: "/images/client/crown-reduction-after.jpg", alt: "A garden tree after a crown reduction, smaller and rounder, above a lawn", position: "50% 38%" },
    before: { src: "/images/client/crown-reduction-before.jpg", alt: "A large, full garden tree beside a lawn and patio before its crown reduction", position: "50% 45%" },
    after: { src: "/images/client/crown-reduction-after.jpg", alt: "The same garden tree after a crown reduction, smaller and rounder", position: "50% 45%" },
  },
];
