import { paths } from "@/data/site";
import { SectionHeading } from "../SectionHeading";
import { SplitVideoCard, type SplitCardData } from "./SplitVideoCard";

const cards: SplitCardData[] = [
  {
    href: paths.commercial,
    title: "Commercial",
    // DRAFT
    line: "For councils, estates, farms and developers. Site clearance, roadside hedges, crane-assisted removals and storm work.",
    video: "/videos/commercial-1280-v2.mp4",
    phoneVideo: "/videos/commercial-tile-phone.mp4",
    phonePoster: "/images/video/commercial-tile-phone-poster.jpg",
    poster: {
      src: "/images/video/commercial-1280-v2-poster.jpg",
      alt: "From above: our digger feeding brash into the chipper behind the Unimog on a field edge",
    },
    // Machines sit upper left of the frame: keep them in view as the tile narrows
    focus: "34% 40%",
  },
  {
    href: paths.residential,
    title: "Residential",
    // DRAFT
    line: "For homes and gardens. Tree removal, pruning, hedge trimming and stump grinding, with everything cleared away.",
    video: "/videos/residential-1280-v3.mp4",
    phoneVideo: "/videos/residential-tile-phone.mp4",
    phonePoster: "/images/video/residential-tile-phone-poster.jpg",
    poster: {
      src: "/images/video/residential-1280-v3-poster.jpg",
      alt: "Aerial view of a climber working up a tall tree beside houses on a residential street",
    },
    focus: "52% 50%",
  },
];

// Service split: heading, then two video tiles with the title top-left.
// With a mouse, the tile under the pointer widens to about two thirds of the row and its
// clip plays, while the other narrows (see .split-row in globals.css). Stacked on phones,
// where each clip plays as its tile scrolls into view. The commercial
// phone cut is turned round so the machines sit below the title (straight-down drone shot).
export function SplitCards() {
  return (
    <section id="services" className="section scroll-mt-[72px] lg:scroll-mt-[84px]">
      <div className="container">
        <div className="mb-12 lg:mb-16">
          <SectionHeading
            title={
              /* Says plainly what the two cards below are */
              "Commercial and residential tree surgery"
            }
            intro={
              <>
                {/* DRAFT */}
                Experienced crews with specialist equipment, ready for work of any scale, from a single garden tree to a
                full site clearance.
              </>
            }
          />
        </div>

        <div className="split-row flex flex-col gap-5 md:flex-row md:gap-6">
          {cards.map((card) => (
            <div key={card.href} className="split-cell min-w-0 md:flex-1">
              <SplitVideoCard card={card} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
