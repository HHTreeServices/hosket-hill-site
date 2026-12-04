// Commercial services. Structure follows the brief's sitemap; one-liners are DRAFT
// copy and need Joe's detail.
// A service with `detail` gets its full page from the shared service template
// (src/components/service/ServicePage.tsx).
import type { ServiceDetail } from "./service-detail";
export type { ServiceDetail };
export type CommercialService = {
  slug: string;
  title: string;
  short: string;
  image: { src: string; alt: string; position?: string };
  detail?: ServiceDetail;
};

// DRAFT throughout. Researched from other site clearance pages (Beechwood Trees, Jack
// Cotterill Tree Services, Timmins Tree Surgery, Arborscape) and guidance on nesting
// birds (Arboricultural Association, Wildlife and Countryside Act 1981), then written
// in our own words for Hosket Hill's kit and area.
const siteClearance: ServiceDetail = {
  heading: "Site clearance in Cumbria and the North West",
  metaDescription:
    "Site clearance for developers, farms, estates and councils across Cumbria and the North West. Trees, scrub and stumps cleared and the ground left ready.",
  intro:
    "Development plots, paddocks and overgrown land cleared of trees, scrub and stumps, with the timber taken away and the ground left ready for the next stage.",
  heroImage: {
    src: "/images/reviews/alan.jpg",
    alt: "Our tracked digger moving felled timber across a field we have cleared",
    position: "55% 38%",
  },
  includes: {
    title: "What we clear",
    intro: "Everything between you and a clear, workable site, done by one team with our own kit.",
    items: [
      "Trees felled or taken down in sections",
      "Scrub, brambles and overgrown vegetation",
      "Hedges and boundary growth removed or cut back",
      "Stumps ground out or dug out with roots",
      "Brash chipped on site as we go",
      "Timber cut, loaded and taken away",
      "Ground levelled and left ready for groundworks",
    ],
    forWho: ["Developers and housebuilders", "Farms and estates", "Councils and housing", "Landowners"],
  },
  why: {
    title: "Why choose us for site clearance",
    points: [
      {
        title: "Our own fleet",
        icon: "truck",
        body: "Unimog, digger, chipper and stump grinder all on one site, so there's no waiting on hired kit.",
      },
      {
        title: "Crane access",
        icon: "crane",
        body: "Big, dead or awkward trees near buildings and roads come out safely in sections.",
      },
      {
        title: "Checks done first",
        icon: "clipboard",
        body: "Tree protection and nesting birds checked before any work starts.",
      },
      {
        title: "Left clear",
        icon: "broom",
        body: "Chip and timber go with us, and the ground is left ready for your groundworks.",
      },
    ],
    review: "Alan",
  },
  process: {
    title: "How a clearance runs",
    intro: "One team runs the job, from the site visit to handing the ground back.",
    steps: [
      {
        title: "Site visit",
        body: "We walk the site with you to see what's coming out, the access and anything that needs to stay.",
      },
      {
        title: "Checks and a written quote",
        body: "We check for Tree Preservation Orders, conservation areas and nesting birds, then send a written quote with the method and timings.",
      },
      {
        title: "Clearance",
        body: "Trees are felled or taken down in sections, with a crane where they're too close to buildings, and brash is chipped as we go.",
      },
      {
        title: "Stumps and ground",
        body: "Stumps are ground out or dug out with the roots, and the ground is levelled.",
      },
      {
        title: "Site handed back",
        body: "Timber and chip are taken away and the site is left clear, ready for your groundworks.",
      },
    ],
    image: {
      src: "/images/gbp/unimog-digger-field.jpg",
      alt: "Our branded Unimog and tracked digger on a cleared field",
      position: "50% 62%",
    },
  },
  // DRAFT. Joe's photos, taken from slightly different spots, so shown side by side (2 Dec 2026)
  beforeAfter: {
    title: "Site clearance before and after",
    intro: "Tall conifers felled beside a house, then the ground cleared, the brash chipped and the site left ready to use.",
    pair: {
      mode: "pair",
      before: { src: "/images/client/clearance-house-before.jpg", alt: "Our crew felling tall conifers beside a house, with the digger and chipper on site", position: "40% 60%" },
      after: { src: "/images/client/clearance-house-after.jpg", alt: "The same ground cleared and level, with the digger, chipper and van ready to leave", position: "50% 62%" },
    },
  },
  kitIntro: "Most of the equipment is our own. The crane is brought in when a tree is too close to a building or road.",
  kit: [
    { slug: "unimog", role: "Loads timber with its crane and gets across soft ground" },
    { slug: "digger", role: "Digs out stumps and roots and levels the ground" },
    { slug: "chipper", role: "Chips the brash on site as we go" },
    { slug: "stump-grinder", role: "Grinds stumps out below ground level" },
    { slug: "timber-trailer", role: "Takes the timber off site" },
    { slug: "crane", role: "Lifts out trees too close to buildings or roads" },
  ],
  faqs: [
    {
      q: "Do I need permission to clear a site?",
      a: "Not usually, but trees covered by a Tree Preservation Order or in a conservation area need the council's consent first. Felling a large amount of timber can also need a felling licence, unless the work has full planning permission. We check this before quoting and can help with the paperwork.",
    },
    {
      q: "Can you clear a site in the nesting season?",
      a: "Yes, with care. Nests in use are protected by law, so we check for them before starting and work around any we find. On larger sites your ecologist may need to check first. Clearing between September and February avoids the problem.",
    },
    {
      q: "What happens to the timber and chip?",
      a: "We take it away. Brash is chipped on site and timber is loaded and removed. If you'd like to keep any timber, tell us and we'll leave it on site.",
    },
    {
      q: "Do you take out stumps and roots?",
      a: "Yes. Stumps are either ground out below ground level or dug out with the roots, depending on what's going on the site next.",
    },
    {
      q: "How long does a clearance take?",
      a: "It depends on the size of the site, the access and how much is coming out. We'll give you a timescale with the written quote.",
    },
    {
      q: "Do you work outside Cumbria?",
      a: "Yes. We're based in Carlisle and work across Cumbria and the North West. If your site is further afield, it's still worth getting in touch: tell us where it is and we'll let you know if we can help.",
    },
  ],
};

// DRAFT throughout. Researched 8 Nov 2026 from ten hedge cutting contractors' pages (incl.
// Charlesworth Woodyard, Vertex Grounds, Max Reynolds, Ross Webster), the Management of
// Hedgerows (England) Regulations 2024 (SI 2024/680), gov.uk and RPA guidance, Highways Act
// 1980 s154, Cumberland Council's highway leaflet and Hedgelink's management cycle. The
// tractor and hedge cutter are brought in, so the copy never calls them ours.
const hedgeCutting: ServiceDetail = {
  heading: "Commercial and roadside hedge cutting in Cumbria",
  // Shorter for search results: the full heading runs past 60 characters with the suffix
  metaTitle: "Commercial and roadside hedge cutting, Cumbria",
  metaDescription:
    "Farm, estate and roadside hedge cutting across Cumbria and the North West. Flail and saw head cutting, the closed season followed, and roads left clear.",
  intro:
    "Farm, estate and roadside hedges cut with tractor-mounted flails and saw heads, with the road signed while we work and left clear when we go.",
  heroImage: {
    src: "/images/gbp/roadside-hedge-cut.jpg",
    alt: "A roadside hedge freshly cut back along a country lane",
    position: "50% 62%",
  },
  includes: {
    title: "What we cut",
    intro: "Annual trimming, long-overgrown hedges and the hedgerow trees growing through them.",
    items: [
      "Field and boundary hedges trimmed with a reach-arm flail",
      "Overgrown hedges cut back with a circular saw head",
      "Overhang cut back from roads, footpaths and accesses",
      "Sightlines and visibility splays opened up",
      "Hedgerow trees over the road made safe",
      "Cuttings cleared from the road, verge and grips",
      "Work to answer a council hedge notice",
    ],
    forWho: ["Farms and estates", "Councils and highways", "Landowners", "Developers"],
  },
  why: {
    title: "Why choose us for hedge cutting",
    points: [
      {
        title: "Rules followed",
        icon: "clipboard",
        body: "Farm hedges are cut from September to February. Outside that, we only cut what an exemption allows, such as overhang on a road.",
      },
      {
        title: "Right head for the hedge",
        icon: "blade",
        body: "A flail for recent growth, and a saw head for thick wood that's been left for years.",
      },
      {
        title: "Roads signed and cleared",
        icon: "cone",
        body: "Signs on each approach while we work, and cuttings cleared off the road before we leave.",
      },
      {
        title: "Trees in the hedge too",
        icon: "tree",
        body: "Hedgerow trees over the road are dealt with by the same team, with crane or cherry picker access.",
      },
    ],
    review: "Irvine & Pam",
  },
  process: {
    title: "How a hedge cutting job runs",
    intro: "Roadside work is planned around the cutting season and the traffic.",
    steps: [
      {
        title: "Survey or photos",
        body: "Send us the lengths and a few photos, or we come and look. We check access, height and when the hedge was last cut.",
      },
      {
        title: "Dates and checks",
        body: "We check the work against the hedge cutting rules and look for nesting birds before anything is cut.",
      },
      {
        title: "Road signed",
        body: "On roadside work, signs go out on each approach and we work with the flow of traffic, to the highway authority's requirements.",
      },
      {
        title: "Cut",
        body: "Flail or saw head, depending on the hedge. On hedges we cut regularly, the cut is raised a little each time so the hedge stays thick at the base.",
      },
      {
        title: "Cleared up",
        body: "Cuttings are cleared from the road, footway and grips, and brash from saw work is chipped or taken away.",
      },
    ],
    image: {
      src: "/images/source/hedge-farm-track.jpg",
      alt: "A long roadside farm hedge after cutting, beside a country lane",
    },
  },
  kitIntro: "The tractor and hedge cutter are brought in for the job. The chipper and pickup are our own.",
  kit: [
    { slug: "hedge-cutter", role: "Flail or saw head on a reach arm for long runs of hedge" },
    { slug: "tractor", role: "Carries the cutter along field edges and verges" },
    { slug: "chipper", role: "Chips the brash from overgrown hedges" },
    { slug: "pickup", role: "Crew, signs and hand tools to each stretch" },
  ],
  faqs: [
    {
      q: "When can farm hedges be cut?",
      a: "In England, hedges on or next to farmland can't be cut from 1 March to 31 August. September to the end of February is fine. In the closed period, only work an exemption allows can go ahead, such as cutting overhang that blocks a road or a driver's view.",
    },
    {
      q: "Do the rules apply to the contractor too?",
      a: "Yes. They cover whoever does the cutting, not just the landowner, which is why we check the date and the reason before we start.",
    },
    {
      q: "The council has sent a notice. How quickly can you come?",
      a: "A notice to cut back overhanging growth usually gives 14 days. Send us a copy and we'll get the work booked in.",
    },
    {
      q: "Flail or saw head?",
      a: "A flail suits growth from the last year or two. A saw head cuts thicker, older wood cleanly and is the better choice for a hedge that's been left for years.",
    },
    {
      q: "How often should hedges be cut?",
      a: "Every two or three years suits most hedges better than every year. Raising the cut a little each time stops the hedge going gappy at the base.",
    },
    {
      q: "Do you work outside Cumbria?",
      a: "Yes. We cover Cumbria and the North West. If your hedges are further afield, get in touch anyway and we'll let you know if we can help.",
    },
  ],
  quoteTitle: "Get a quote for hedge cutting",
};

// DRAFT throughout. Researched 8 Nov 2026 from nine crane removal pages (incl. Roots &
// Shoots, Dragon Wood, TreeXpert, Pittman), LOLER 1998 regs 8 and 9, HSE tree work and
// power line guidance, CPA CIG 2308 (crane hire v contract lift), Arboricultural
// Association Safety Guide 4, gov.uk TPO guidance and Cumberland Council's TTRO guidance.
// Whether Hosket Hill uses crane hire or a contract lift is not confirmed, so the copy
// only says lifts are planned in writing.
const craneRemoval: ServiceDetail = {
  heading: "Large and crane-assisted tree removal in Cumbria",
  // Shorter for search results: the full heading runs past 60 characters with the suffix
  metaTitle: "Crane-assisted tree removal in Cumbria",
  metaDescription:
    "Large, dead or awkward trees taken down in sections with crane access across Cumbria and the North West. Every lift planned in writing, timber cleared after.",
  intro:
    "Big, dead or awkward trees taken down in sections and lifted clear of roofs, roads and gardens, with every lift planned before the crane arrives.",
  heroImage: {
    src: "/images/reviews/anita.jpg",
    alt: "A crane lifting our climber up to the crown of a large tree",
    // Phones see a narrow slice: keep the climber on the crane line and the tree (2 Dec 2026)
    position: "72% 40%",
  },
  includes: {
    title: "When a crane is the answer",
    intro:
      "Most trees come down by climbing and rope. A crane earns its place when there's no room to lower sections, or the tree isn't safe to climb.",
    items: [
      "Trees over roofs, roads, walls and conservatories",
      "Dead, decayed or storm-damaged trees unsafe to climb",
      "Gardens with no room to drop or lower sections",
      "Sections lifted out over the house to the road or drive",
      "Timber lifted out of enclosed gardens and yards",
      "Help with tree consents and road closures",
      "Brash chipped, timber removed and the stump ground out",
    ],
    forWho: ["Councils and housing providers", "Estates and farms", "Developers", "Homeowners"],
  },
  why: {
    title: "Why choose us for crane removals",
    points: [
      {
        title: "Every lift planned",
        icon: "document",
        body: "A written lift plan covers the crane size, where it stands, the estimated section weights and where each one lands.",
      },
      {
        title: "Climber and crane together",
        icon: "helmet",
        body: "The climber cuts each section while the crane holds it, so nothing drops or swings.",
      },
      {
        title: "Ground looked after",
        icon: "layers",
        body: "Outrigger mats spread the crane's weight and protect lawns, drives and soft ground.",
      },
      {
        title: "Cleared with our own kit",
        icon: "truck",
        body: "Our chipper, Unimog crane, timber trailer and stump grinder deal with everything that comes down.",
      },
    ],
    review: "Anita",
  },
  process: {
    title: "How a crane removal runs",
    intro: "Most of the work happens before lifting day.",
    steps: [
      {
        title: "Survey",
        body: "We look at the tree's condition, the access, where a crane can stand, and any overhead lines or services nearby.",
      },
      {
        title: "Consents and permits",
        body: "We check for Tree Preservation Orders and conservation areas. If the crane needs the road, the closure is started early, as councils can ask for up to 12 weeks' notice.",
      },
      {
        title: "Lift plan",
        body: "The crane is booked and a written lift plan sets out its size, position, the section weights and the landing area. Neighbours are told in advance.",
      },
      {
        title: "Lifting day",
        body: "An exclusion zone goes up, the crane is set up on mats, and sections are cut, lifted and landed one at a time.",
      },
      {
        title: "Clear-up",
        body: "Brash is chipped, timber is cut and taken away, and the stump can be ground out.",
      },
    ],
    image: {
      src: "/images/source/climber-rigging.jpg",
      alt: "Our climber roped into a tree beside the crane's lifting chains",
    },
  },
  kitIntro: "The crane and cherry picker are brought in for each job. The rest is our own.",
  kit: [
    { slug: "crane", role: "Lifts sections clear over roofs, roads and walls" },
    { slug: "cherry-picker", role: "Gets the climber into crowns that aren't safe to climb" },
    { slug: "unimog", role: "Loads the timber on site with its own crane" },
    { slug: "chipper", role: "Chips the brash as sections come down" },
    { slug: "timber-trailer", role: "Takes the timber away" },
    { slug: "stump-grinder", role: "Grinds out the stump once the tree is down" },
  ],
  faqs: [
    {
      q: "Why use a crane instead of climbing?",
      a: "When there's no space to lower sections by rope, when the tree is over a building or road, or when it's too dead or decayed to climb safely. It's often quicker, and it does less damage to the ground.",
    },
    {
      q: "Does a crane cost more?",
      a: "Crane hire adds to the cost, but it can shorten the job and avoid damage to roofs, lawns and drives. The written quote sets out the options.",
    },
    {
      q: "Do I need permission to take the tree down?",
      a: "Only if the tree is protected. With a Tree Preservation Order, the council's consent is needed first, which can take up to eight weeks. In a conservation area, six weeks' notice is needed. Even a dead protected tree needs five working days' notice. We check before quoting.",
    },
    {
      q: "Will the road need closing?",
      a: "Sometimes. If the crane has to stand on the road, a temporary closure may be needed, and councils can ask for up to 12 weeks' notice, so it's worth getting in touch early.",
    },
    {
      q: "What about my lawn and drive?",
      a: "The crane stands on mats that spread its weight, and sections are landed in a planned area. Ground protection goes down where the crane and kit need to cross.",
    },
    {
      q: "Can you help with a dangerous tree now?",
      a: "Yes, we're on call 24/7. We'll make the tree safe first, then book a crane for the full removal if required.",
    },
  ],
  quoteTitle: "Get a quote for crane-assisted removal",
};

// DRAFT throughout. Researched 8 Nov 2026 from nine emergency tree work pages (incl.
// White's, Green Heritage and ARB Access in Cumbria), HSE and HSENI storm guidance,
// Forestry Commission/AAIS Research Note 73, Highways Act 1980 ss150 and 154, gov.uk TPO
// guidance, a Financial Ombudsman decision on storm claims and Which? insurance advice.
// No response times are promised (none are confirmed).
const stormClearance: ServiceDetail = {
  heading: "Storm and emergency tree clearance in Cumbria",
  metaDescription:
    "24/7 storm and emergency tree clearance across Cumbria and the North West. Fallen and dangerous trees made safe, roads cleared, and paperwork for insurers.",
  intro:
    "Fallen, snapped and hung-up trees made safe, day or night. We clear roads and access first, then come back to finish the job properly.",
  // Its own photo since 2 Dec 2026, so the residential emergency page keeps the climber
  heroImage: {
    src: "/images/client/unimog-roadside.jpg",
    alt: "Our Unimog and trailer with the tracked digger, clearing brash from a roadside verge",
    position: "50% 55%",
  },
  includes: {
    title: "What we deal with",
    intro: "Storm damage is rarely one simple tree. These are the call-outs we handle most.",
    items: [
      "Trees blown over, snapped or uprooted",
      "Hung-up trees caught in other trees",
      "Split stems and branches left hanging",
      "Roads, tracks, drives and site access blocked",
      "Trees fallen on buildings, vehicles, walls and fences",
      "Trees on power lines, once the network operator has made them safe",
      "Trees down across fields, fences and stock tracks",
    ],
    forWho: ["Councils and highways", "Estates and farms", "Businesses and housing providers", "Homeowners"],
  },
  why: {
    title: "Why choose us for storm clearance",
    points: [
      {
        title: "Answered 24/7",
        icon: "clock",
        body: "Call any time, day or night. In a big storm, danger to people and blocked roads come first.",
      },
      {
        title: "Machines take the strain",
        icon: "crane",
        body: "Our Unimog crane and digger grab hold stems under tension, so less has to be cut by hand.",
      },
      {
        title: "Safe now, cleared later",
        icon: "cone",
        body: "We make the area safe and open access first, then come back in daylight to remove, chip and tidy.",
      },
      {
        title: "Paperwork for insurers",
        icon: "document",
        body: "Photos, a short report and an itemised invoice, ready for your claim.",
      },
    ],
    review: "Gordon",
  },
  process: {
    title: "How an emergency call-out runs",
    intro: "Each call-out follows the same order, whatever time it comes in.",
    steps: [
      {
        title: "Your call",
        body: "Tell us where it is, what's at risk and whether any power lines are involved. Photos are useful, but only take them if it's safe to do so.",
      },
      {
        title: "Make safe",
        body: "On arrival we cordon off the area, deal with the worst danger first and clear the road or access.",
      },
      {
        title: "Return to finish",
        body: "Once it's light and the wind has dropped, the tree is taken down in a controlled way, with the crane or digger holding anything under tension.",
      },
      {
        title: "Clear-up",
        body: "Brash is chipped, timber is taken away or left for you, and the stump can be ground out.",
      },
      {
        title: "Report and invoice",
        body: "You get photos, a short note of what was done and an itemised invoice for your insurer.",
      },
    ],
    image: {
      src: "/images/source/pollard-field.jpg",
      alt: "A large field tree cut back hard, with our climber in hi-vis at its base",
    },
  },
  kitIntro:
    "Most storm work is done with our own kit. A crane or cherry picker is brought in when a tree is over a building or not safe to climb.",
  kit: [
    { slug: "unimog", role: "Lifts heavy stems instead of cutting them under tension" },
    { slug: "digger", role: "Holds stems and handles root plates on soft or steep ground" },
    { slug: "chipper", role: "Clears brash from roads and access quickly" },
    { slug: "pickup", role: "First out with the crew and saws" },
    { slug: "crane", role: "Brought in for trees on or over buildings" },
    { slug: "cherry-picker", role: "Reaches hung-up trees that aren't safe to climb" },
  ],
  faqs: [
    {
      q: "Can you come straight away?",
      a: "We take calls 24/7 and deal with danger to people, buildings and roads first. After a big storm there can be a queue, so we'll tell you honestly when we can be there.",
    },
    {
      q: "A tree is on the power lines. Can you move it?",
      a: "Not until the network operator has made the line safe. Stay well clear, assume the line is live and call 105, or 999 if anyone is in danger.",
    },
    {
      q: "A tree has fallen across the road. Who deals with it?",
      a: "On a public road, the council's highways team deals with it and can recharge the tree's owner if the tree wasn't looked after. On private roads, tracks and drives, call us and we'll clear it.",
    },
    {
      q: "Will my insurance cover it?",
      a: "Usually if the tree damaged your house or another insured building, but often not if it simply fell. Check your policy. We provide photos and an itemised invoice to support a claim.",
    },
    {
      q: "The tree has a Tree Preservation Order. Can you still cut it?",
      a: "Yes, but only as much as needed to remove the danger. The council must be told in writing as soon as practicable, and a replacement tree may be required.",
    },
    {
      q: "What should I do while I wait?",
      a: "Keep everyone, including pets and livestock, well away. Don't cut, move or stand on the tree: stems and root plates can be under huge tension and move without warning.",
    },
  ],
  urgent: true,
  quoteTitle: "Tree down? Call us now",
  quoteIntro:
    "For anything dangerous, call any time, day or night. For clear-up after the danger has passed, send the form and we'll be in touch.",
};

// DRAFT throughout. Researched 8 Nov 2026 from public sector tree work pages (ICS Tree
// Services, Thor's Trees, Nurture, Evolve Tree Management), Cumberland Council's tree and
// verge frameworks, the Procurement Act 2023 below-threshold guidance, council tree
// policies (priority ratings), HSE tree work guidance, gov.uk TPO and waste carrier
// guidance, and the Wildlife and Countryside Act 1981. No accreditations, insurance
// levels or response times are claimed; Joe to confirm before adding any.
const councilWork: ServiceDetail = {
  heading: "Tree work for councils and the public sector in Cumbria",
  metaTitle: "Council and public sector tree work in Cumbria",
  metaDescription:
    "Planned and reactive tree work for councils, schools, housing and public land across Cumbria and the North West, with clear paperwork on every job.",
  intro:
    "Planned and reactive tree work for councils, schools, housing providers and public land, carried out safely around the public and signed off with clear paperwork.",
  heroImage: {
    src: "/images/reviews/gordon.jpg",
    alt: "Our climber feeding branches into the chipper on a roadside job, with cones out on the street",
    position: "50% 45%",
  },
  includes: {
    title: "What we take on",
    intro: "Scheduled work from tree surveys, plus reactive call-outs when something goes wrong.",
    items: [
      "Work from tree survey schedules and priority ratings",
      "Crown reductions, crown lifts over paths and roads, and deadwood",
      "Felling and sectional dismantling",
      "Ash dieback trees made safe or removed",
      "Highway verges, sightlines and roadside hedges",
      "Make-safe call-outs after storms or reports",
      "Stumps ground out so sites can be mown and used",
    ],
    forWho: [
      "Parish and town councils",
      "Schools and academy trusts",
      "Housing providers",
      "Parks, churchyards and cemeteries",
    ],
  },
  why: {
    title: "Why councils choose us",
    points: [
      {
        title: "Works from your schedule",
        icon: "calendar",
        body: "We price and work against your survey's schedule and priority ratings, from one tree to a whole programme.",
      },
      {
        title: "Public kept safe",
        icon: "cone",
        body: "An exclusion zone on every job, and school work timed for the holidays wherever it can be.",
      },
      {
        title: "Paperwork that matches",
        icon: "document",
        body: "Before and after photos, a completed job sheet and an invoice that quotes your order number.",
      },
      {
        title: "Cleared as we go",
        icon: "broom",
        body: "Our own chipper, Unimog crane and timber trailer take the arisings off site as work progresses.",
      },
    ],
    review: "Alan",
  },
  process: {
    title: "How a council job runs",
    intro: "Every job is priced and signed off against your order number.",
    steps: [
      {
        title: "Schedule or call-out",
        body: "Send us the works schedule, the survey or a description of the problem. Urgent make-safe work is dealt with first.",
      },
      {
        title: "Quote and order",
        body: "We quote against each item on the schedule, and work starts once we have your order number.",
      },
      {
        title: "Checks and planning",
        body: "We check for Tree Preservation Orders and nesting birds, and plan traffic management and permits for any work on the highway.",
      },
      {
        title: "Work carried out",
        body: "The work area is coned off as an exclusion zone, the work is done, and arisings are cleared as we go.",
      },
      {
        title: "Signed off",
        body: "You get before and after photos, a completed job sheet and an invoice quoting your order.",
      },
    ],
    image: {
      src: "/images/source/pollard-house.jpg",
      alt: "Pollarded trees beside a row of houses",
    },
  },
  kitIntro:
    "Our own fleet does most of the work. Cherry pickers, cranes and tractor hedge cutters are brought in for larger or more specialist work.",
  kit: [
    { slug: "cherry-picker", role: "Reaches trees over roads, paths and play areas" },
    { slug: "crane", role: "Lifts sections clear of buildings and busy roads" },
    { slug: "unimog", role: "Lifts timber off verges with fewer people handling it" },
    { slug: "timber-trailer", role: "Takes arisings off site" },
    { slug: "stump-grinder", role: "Leaves sites safe to mow and use" },
    { slug: "hedge-cutter", role: "Long runs of verge and roadside hedge" },
  ],
  faqs: [
    {
      q: "Can you send RAMS and insurance details before we order?",
      a: "Yes. Ask, and we'll send the risk assessment, method statement and insurance certificates for the job.",
    },
    {
      q: "Do you work from a tree survey?",
      a: "Yes. Send us the survey or works schedule and we'll price each item, keeping to the priority ratings you've set.",
    },
    {
      q: "How do you keep the public safe?",
      a: "Every job has an exclusion zone, with cones and barriers where people pass. On school sites we work in the holidays where possible, or keep well away from pupils.",
    },
    {
      q: "Can you work on the highway?",
      a: "Yes. Signing and any permits are agreed with the highway authority before work starts, and traffic management is arranged to suit the road.",
    },
    {
      q: "How do we add you to our supplier list?",
      a: "Get in touch and tell us what your process needs. We're happy to register on your supplier portal and complete any supplier forms.",
    },
    {
      q: "Do you work outside Cumbria?",
      a: "Yes. We work for public bodies across Cumbria and the North West. If your site is further afield, get in touch anyway and we'll let you know if we can help.",
    },
  ],
  quoteTitle: "Send us your works schedule",
  quoteIntro:
    "Send the form with your schedule or a description of the job, or give us a call. We'll come back with a quote against each item.",
};

export const commercialServices: CommercialService[] = [
  {
    slug: "site-clearance",
    title: "Site clearance",
    // DRAFT
    short: "Development plots, paddocks and overgrown land cleared, stumps out, and the ground left workable.",
    image: {
      src: "/images/client/excavator-woodland.jpg",
      alt: "Our tracked digger clearing ground in a woodland clearing",
      position: "50% 55%",
    },
    detail: siteClearance,
  },
  {
    slug: "hedge-cutting",
    title: "Commercial and roadside hedge cutting",
    // DRAFT
    short: "Tractor-mounted flail and saw cutting for farm, estate and roadside hedges, with the road left clear.",
    image: {
      src: "/images/source/hedge-farm-track.jpg",
      alt: "Freshly cut farm hedge along a track at sunset",
    },
    detail: hedgeCutting,
  },
  {
    slug: "crane-assisted-tree-removal",
    title: "Large and crane-assisted tree removal",
    // DRAFT
    short: "Big, awkward or dangerous trees lifted out in sections with crane or cherry picker access.",
    image: {
      src: "/images/source/crane-lift.jpg",
      alt: "Crane lifting a large tree limb clear of a house",
    },
    detail: craneRemoval,
  },
  {
    slug: "storm-clearance",
    title: "Storm and emergency clearance",
    // DRAFT
    short: "Windblown and fallen trees cleared from roads, tracks and property, 24 hours a day.",
    image: {
      src: "/images/client/unimog-roadside.jpg",
      alt: "Our Unimog and trailer with the tracked digger beside a cleared roadside verge",
      position: "50% 55%",
    },
    detail: stormClearance,
  },
  {
    slug: "council-tree-work",
    title: "Council and public sector",
    // DRAFT
    short: "Planned and reactive tree work for councils, schools, housing and public land across Cumbria.",
    image: {
      src: "/images/source/cherry-picker.jpg",
      alt: "Cherry picker reaching into a row of poplars",
      position: "50% 30%",
    },
    detail: councilWork,
  },
];
