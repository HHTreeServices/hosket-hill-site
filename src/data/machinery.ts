// Machinery. The list is from the current site's About page ("Our fleet includes a
// Unimog, pickup, chipper, timber trailer, digger and access to cranes, cherry pickers,
// tractors and tractor-mounted hedge cutters"). Descriptions are DRAFT, written from what
// the photos show and how other UK tree surgeons describe the same kit.
// Makes, models and specs are placeholders until Joe sends
// them. A machine without a photo shows a grey placeholder block.
// To add a machine, add one entry here; the machinery page and the homepage fleet line
// both read from this list.

export type Machine = {
  slug: string;
  name: string;
  owned: boolean;
  description: string;
  uses: string[];
  /** Label and value rows under the description. Values are placeholders until supplied. */
  specs?: { label: string; value: string }[];
  image?: { src: string; alt: string; position?: string };
  /** What the grey placeholder block asks for when there is no photo yet. */
  photoNeeded?: string;
};

export const machinery: Machine[] = [
  // Our own fleet
  {
    slug: "unimog",
    name: "Unimog",
    owned: true,
    description:
      "A Mercedes-Benz Unimog with a timber crane. It reaches places a normal truck can't, across fields, tracks and soft ground, and the crane loads heavy rounds and brash straight on board.", // DRAFT
    uses: ["Lifting and loading timber", "Rough or soft ground", "Taking timber and brash off site"], // DRAFT
    specs: [
      { label: "Make and model", value: "[PLACEHOLDER: model and year]" },
      { label: "Crane", value: "[PLACEHOLDER: reach and lift capacity]" },
    ],
    // Its own photo, so the card no longer repeats the machinery page's header
    image: {
      src: "/images/gbp/unimog-chipper-garden.jpg",
      alt: "Our branded Unimog towing the red chipper on a job beside overgrown garden ground",
      position: "60% 62%",
    },
  },
  {
    slug: "pickup",
    name: "Pickup",
    owned: true,
    description:
      "Our everyday workhorse. It gets the crew, climbing kit and saws to site, tows the chipper or trailer on smaller garden jobs, and is first out on emergency call‑outs.", // DRAFT (non-breaking hyphen)
    uses: ["Crew and kit to site", "Towing the chipper or trailer", "Quick call-outs"], // DRAFT
    specs: [
      { label: "Make and model", value: "[PLACEHOLDER: make and model]" },
      { label: "Towing", value: "[PLACEHOLDER: towing capacity]" },
    ],
    // Still from Joe's clip IMG_4365, denoised
    image: {
      src: "/images/client/pickup-trailer-field.jpg",
      alt: "Our blue pickup in a stubble field, hitched to the plant trailer with the digger on board",
      position: "40% 55%",
    },
  },
  {
    slug: "chipper",
    name: "Chipper",
    owned: true,
    description:
      "Turns branches and brash into wood chip on site, so a whole tree's worth of branches leaves as one load. Quicker and tidier, with far fewer trips across your garden.", // DRAFT
    uses: ["Clearing brash as we work", "Garden and roadside jobs", "Chip for mulch"], // DRAFT
    specs: [
      { label: "Make and model", value: "[PLACEHOLDER: make and model]" },
      { label: "Capacity", value: "[PLACEHOLDER: largest branch it takes]" },
    ],
    image: {
      src: "/images/reviews/gordon.jpg",
      alt: "Our red chipper on a roadside job, with a climber in hi-vis feeding branches in",
      position: "70% 55%",
    },
  },
  {
    slug: "timber-trailer",
    name: "Timber trailer",
    owned: true,
    description:
      "Takes cut timber off site in one load behind the Unimog or pickup. Any you'd like to keep for firewood can be left behind.", // DRAFT
    uses: ["Taking timber off site", "Moving heavy rounds", "Fewer trips on and off site"], // DRAFT
    specs: [
      { label: "Make and model", value: "[PLACEHOLDER: make and model]" },
      { label: "Payload", value: "[PLACEHOLDER: payload]" },
    ],
    image: {
      src: "/images/client/unimog-timber-trailer.jpg",
      alt: "Our timber trailer loaded with heavy rounds behind the Unimog, under a large bare tree",
      position: "45% 62%",
    },
  },
  {
    slug: "digger",
    name: "Digger",
    owned: true,
    description:
      "A tracked digger with a timber grab. It grubs out stumps and roots, moves rounds too heavy to lift by hand, and levels the ground once a site has been cleared.", // DRAFT
    uses: ["Stump and root removal", "Moving and stacking heavy timber", "Site clearance and levelling"], // DRAFT
    specs: [
      { label: "Make and model", value: "[PLACEHOLDER: make and model]" },
      { label: "Size", value: "[PLACEHOLDER: weight class]" },
    ],
    image: {
      src: "/images/reviews/alan.jpg",
      alt: "Our tracked digger with a grab moving felled timber across a cleared field",
      position: "50% 50%",
    },
  },
  {
    slug: "stump-grinder",
    name: "Stump grinder",
    owned: true,
    description:
      "Grinds a stump down below ground level, along with its main surface roots. Once the hole is filled with topsoil, the ground can be turfed, planted or built on, and the stump won't grow back.", // DRAFT
    uses: ["Stumps left after felling", "Ground for lawn, planting or paving", "Surface roots in lawns"], // DRAFT
    specs: [
      { label: "Make and model", value: "[PLACEHOLDER: make and model, and confirm it is owned not hired]" },
      { label: "Access", value: "[PLACEHOLDER: narrowest gap it fits through]" },
    ],
    image: {
      src: "/images/source/stump-grinder.jpg",
      alt: "Stump grinder chewing through a stump, chips flying",
      position: "50% 55%",
    },
  },

  // Brought in as the job needs
  {
    slug: "crane",
    name: "Crane",
    owned: false,
    description:
      "For trees too big, too dangerous or too close to buildings to take down by rope. We cut the tree into sections and the crane lifts each one clear over roofs, walls and gardens, which is faster and safer on a tight site.", // DRAFT
    uses: ["Removals over houses and roads", "Dead or dangerous trees", "Sites with no room to drop"], // DRAFT
    image: {
      src: "/images/source/crane-lift.jpg",
      alt: "A crane lifting a cut section of tree clear of a house roof",
    },
  },
  {
    slug: "cherry-picker",
    name: "Cherry picker",
    owned: false,
    description:
      "A mobile elevated work platform (MEWP) that lifts the operator up into the canopy. Ideal for tall trees, roadside work and trees that aren't safe to climb.", // DRAFT
    uses: ["Tall trees and poplar rows", "Roadside and street trees", "Trees too weak to climb"], // DRAFT
    image: {
      src: "/images/source/cherry-picker.jpg",
      alt: "Cherry picker raised into a row of tall poplars",
      position: "50% 30%",
    },
  },
  {
    slug: "tractor",
    name: "Tractor",
    owned: false,
    description:
      "For farm and estate work: hauling timber across fields, moving brash and running attachments such as hedge cutters.", // DRAFT
    uses: ["Farm and estate jobs", "Hauling timber across fields"], // DRAFT
    image: {
      src: "/images/client/tractor-low-loader.jpg",
      alt: "A tractor pulling a low-loader with our tracked digger on board, at sunrise",
      position: "50% 40%",
    },
  },
  {
    slug: "hedge-cutter",
    name: "Tractor-mounted hedge cutter",
    owned: false,
    description:
      "A cutting head on a long reach arm, mounted on a tractor. It trims long runs of farm and roadside hedge quickly and evenly from the field edge or verge.", // DRAFT
    uses: ["Farm boundaries", "Roadside hedges and verges", "Yearly hedge cutting"], // DRAFT
    // Stand-in until a photo of the hedge cutter itself arrives: the tractor card's photo
    // (IMG_4816) again, framed the same
    image: {
      src: "/images/client/tractor-low-loader.jpg",
      alt: "A green tractor on a yard road at sunrise, with a low-loader hitched behind",
      position: "50% 40%",
    },
  },
];
