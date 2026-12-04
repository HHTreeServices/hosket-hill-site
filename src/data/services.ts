// Residential services. Descriptions are condensed from the current site's /services-2 copy.
// A service with `detail` gets its full page at /residential-tree-surgery/<slug> from the
// shared service template (src/components/service/ServicePage.tsx).
import type { ServiceDetail } from "./service-detail";
import { site } from "./site";
export type { ServiceDetail };

export type Service = {
  slug: string;
  title: string;
  short: string; // one line for cards
  image: { src: string; alt: string };
  detail?: ServiceDetail;
};

// DRAFT throughout. Researched 8 Nov 2026 from eleven tree removal pages (incl. Hagglestock
// and Max Reynolds in Kendal, Lumers, Gristwood & Toms, Fantastic Gardeners), gov.uk TPO and
// conservation area guidance (refs 36-079, 36-080, 36-101, 36-116), Cumberland Council,
// Westmorland and Furness Council and Lake District National Park Authority tree pages,
// gov.uk felling licence, wild birds and bats guidance, RSPB nesting advice, Citizens Advice
// on boundary trees, RHS and Woodland Trust on subsidence, and the Arboricultural
// Association's advice on what a quote should cover. Written in our own words around the
// old site's removal copy. Things Joe must confirm are marked [PLACEHOLDER].
const treeRemoval: ServiceDetail = {
  heading: "Tree removal in Carlisle and beyond",
  metaTitle: "Tree removal in Carlisle and Cumbria", // DRAFT, search title (3 Dec 2026)
  metaDescription:
    "Safe tree removal across Carlisle, Cumbria and the Lake District. Felled whole or in sections, with the logs and stump as you choose. Free written quotes.",
  intro:
    "Trees that are dead, diseased, damaged or too big for the space, taken down safely in one piece or in sections, with the garden left tidy.",
  heroImage: {
    src: "/images/source/climber-stem.jpg",
    alt: "Our climber taking a tree stem down in sections at dusk",
    position: "60% 35%",
  },
  includes: {
    title: "How we take a tree down",
    intro:
      "We choose the safest way down for the space around the tree. If pruning or a reduction would solve the problem, we'll tell you.",
    items: [
      {
        title: "Felled in one piece",
        body: "Where there's a clear space to drop it, the tree is cut at the base and felled in one go. Usually the quickest option.",
      },
      {
        title: "Taken down in sections",
        body: "Near a house, shed, greenhouse or neighbour's roof, our climber takes the tree down piece by piece and lowers each section on ropes.",
      },
      {
        title: "Lifted out by crane",
        body: "Large trees with no room to lower sections are cut and lifted clear over the house by crane.",
      },
      {
        title: "Stump ground out",
        body: "The stump can be ground out below ground level, ready for turf or planting, or left at a height you choose.",
      },
    ],
    forWhoLabel: "Common reasons",
    forWho: ["Dead or dying", "Diseased or decaying", "Storm damaged", "Outgrown its space", "In the way of building work"],
  },
  why: {
    title: "Why choose us for tree removal",
    points: [
      {
        title: "Checks before we start",
        icon: "clipboard",
        body: "Tree Preservation Orders, conservation areas, nesting birds and bats, all checked before any work is booked.",
      },
      {
        title: "A clear written quote",
        icon: "document",
        body: "The method, what happens to the logs, chip and stump, and any permissions needed, all set out in writing.",
      },
      {
        title: "Logs and chip, your choice",
        icon: "logs",
        body: "Keep the logs for the fire or the chip for your borders. Otherwise everything goes with us.",
      },
      {
        title: "Left tidy",
        icon: "broom",
        body: "Branches chipped as we go, and the garden cleared and tidied before we leave.",
      },
    ],
    review: "Ralph",
  },
  process: {
    title: "Tree removal process",
    intro: "Most removals are quoted after a visit to see the tree and the access.",
    steps: [
      {
        title: "Photos or a visit",
        body: "Send a few photos of the tree and the access on WhatsApp, or call. For most trees we come out to look before quoting.",
      },
      {
        title: "Free written quote",
        body: "We check whether the tree is protected, then send a quote with the method, timings and what happens to the logs, chip and stump.",
      },
      {
        title: "On the day",
        body: "We set up a safe work area, take the tree down and chip the branches as we go.",
      },
      {
        title: "Cleared and checked",
        body: "Logs are left or taken away as agreed, the stump is ground out if you've asked, and we check you're happy before we leave.",
      },
    ],
    image: {
      src: "/images/reviews/ray-christine.jpg",
      alt: "Tree stems left standing in a garden partway through a sectional removal",
      position: "50% 45%",
    },
  },
  kitIntro:
    "Our own chipper, stump grinder and timber trailer come to every removal. A crane is brought in for the largest trees.",
  kit: [
    { slug: "chipper", role: "Chips the branches on site as the tree comes down" },
    { slug: "stump-grinder", role: "Grinds the stump out below ground level" },
    { slug: "timber-trailer", role: "Takes the logs off site in one load" },
    { slug: "crane", role: "Lifts large trees clear over the house" },
  ],
  faqs: [
    {
      q: "Do I need permission to remove a tree in my garden?",
      a: "Not usually. You do if the tree has a Tree Preservation Order, which needs the council's consent (decisions can take up to eight weeks), or stands in a conservation area, where the council needs six weeks' written notice. Around Carlisle that's Cumberland Council, in the south and east of the county it's Westmorland and Furness Council, and inside the Lake District National Park it's the Park Authority. We check before we quote.",
    },
    {
      q: "What if the tree is dead or dangerous?",
      a: `A protected tree that has died still needs five working days' written notice to the council before it comes down. If it poses an immediate risk of serious harm, the work can go ahead straight away and the council is told as soon as possible. A replacement tree may be required. If a tree is dangerous now, call us any time on ${site.phone}.`,
    },
    {
      q: "What happens to the logs and branches?",
      a: "Branches are chipped on site and taken away. The trunk can be cut into logs and left stacked for firewood, or we take it away. You can also keep the chip for your borders. We agree this in the quote.",
    },
    {
      q: "Will you take the stump out?",
      a: "If you'd like. We grind it out below ground level so you can turf or plant over it, or leave it at a height you choose. The quote says which.",
    },
    {
      q: "Can you remove trees in spring and summer?",
      a: "Yes, but nesting birds are protected by law, so we check for nests before starting. If birds are nesting, the work waits until they've finished. The main nesting season runs from March to September.",
    },
    {
      q: "The tree is on the boundary. Whose is it?",
      a: "A tree belongs to whoever owns the land its trunk stands on. If that isn't clear, check your deeds. Either way, it's worth talking to your neighbour before work starts, especially if we need access from their side.",
    },
    {
      q: "Will removing a tree stop subsidence?",
      a: "Not always, and on clay soils removing a large tree can cause problems of its own. If you've noticed cracks, speak to your buildings insurer before anything is removed. They usually arrange the investigation.",
    },
    {
      q: "How much does tree removal cost?",
      a: "It depends on the size of the tree, the access, how close it is to buildings, and whether you want the logs and stump dealt with. Every quote is free and in writing, and we usually need to see the tree first.",
    },
  ],
  quoteIntro:
    "Send a few photos of the tree and the access on WhatsApp, or use the form. We'll arrange a visit and send a free written quote.",
};

// DRAFT throughout. Researched 8 Nov 2026 from pruning and crown work pages (Fantastic
// Gardeners, GraftinGardeners, Dave Ford Tree Care, Nurture Group), the Arboricultural
// Association's terminology and choosing-a-tree-surgeon guides, RHS guidance on leylandii,
// formative pruning, fruit trees, silver leaf and ivy, Woodland Trust care advice, Citizens
// Advice on overhanging branches, Electricity North West and SP Energy Networks on trees
// near power lines, and council tree maintenance guidance. Written in our own words; the
// example measurements follow the AA's advice to state work in metres.
const treePruning: ServiceDetail = {
  heading: "Tree pruning and crown reduction in Carlisle and beyond",
  metaTitle: "Tree pruning and crown reduction in Carlisle",
  metaDescription:
    "Tree pruning, crown reductions, thinning and lifting across Carlisle, Cumbria and the Lake District. Free quotes that set out in metres what comes off.",
  intro:
    "Trees made smaller, lighter or clear of the house, pruned back to healthy growth so they keep their natural shape.",
  heroImage: {
    src: "/images/source/reduction-sky.jpg",
    alt: "Our climber in the crown of a tree partway through a crown reduction",
    position: "50% 30%",
  },
  includes: {
    title: "Ways we prune a tree",
    intro: "Most jobs combine two or three of these. We suggest the lightest work that solves the problem.",
    items: [
      {
        title: "Crown reduction",
        body: "The whole crown made smaller, for example 2m off the height and 1m off the sides, keeping the tree's natural outline.",
      },
      {
        title: "Crown thinning",
        body: "Selected smaller branches taken out through the crown so more light and wind pass through. The size and shape stay the same.",
      },
      {
        title: "Crown lifting",
        body: "The lowest branches removed to clear a roof, path, drive or lawn, to a set height such as 5m above the ground.",
      },
      {
        title: "Cutting back from buildings",
        body: "Branches shortened back from roofs, gutters, windows and walls to leave a clear gap.",
      },
      {
        title: "Deadwood removal",
        body: "Dead, broken and storm-damaged branches taken out where they could fall on people or property.",
      },
      {
        title: "Pollarding and young trees",
        body: "Willows and limes cut back to their old pollard heads, and young trees shaped early so they grow a strong framework.",
      },
    ],
    forWhoLabel: "Common reasons",
    forWho: [
      "Too much shade",
      "Branches over the roof",
      "Outgrown its space",
      "Deadwood or storm damage",
      "Overhanging a neighbour",
      "Blocking a path or drive",
    ],
  },
  why: {
    title: "Why choose us for tree pruning",
    points: [
      {
        title: "Measured in metres",
        icon: "ruler",
        body: "Your quote says how much comes off the height and spread, or the clearance height, so you know what to expect.",
      },
      {
        title: "Cut back to healthy growth",
        icon: "leaf",
        body: "We cut to a side branch or the branch collar, never topping, so the tree seals over and keeps its shape.",
      },
      {
        title: "The right time for the tree",
        icon: "calendar",
        body: "We work around nesting birds and the best season for each species, such as summer for cherries and plums.",
      },
      {
        title: "Straight advice",
        icon: "chat",
        body: "If a tree won't take a reduction, or pruning won't fix the problem, we'll say so.",
      },
    ],
    review: "Ray & Christine",
  },
  process: {
    title: "Tree pruning process",
    intro: "Nothing is cut until the work is agreed in writing, in metres.",
    steps: [
      {
        title: "Tell us what you need",
        body: "Send photos on WhatsApp or call, and say what you're after: more light, a clear roof or a smaller tree.",
      },
      {
        title: "We look at the tree",
        body: "We check its health and species, and whether it's protected, before suggesting the work.",
      },
      {
        title: "The work in writing",
        body: "Your quote states the reductions in metres, where cuts are made and whether the branches and chip go with us.",
      },
      {
        title: "Pruning day",
        body: "Our climber works through the crown, lowering branches clear of the house where needed, and everything is chipped as we go.",
      },
      {
        title: "Tidied and checked",
        body: "The garden is cleared, and we look over the tree with you before we leave.",
      },
    ],
    image: {
      src: "/images/gbp/reduced-trees-field.jpg",
      alt: "Field trees cut back, with the timber stacked beside them",
      position: "50% 55%",
    },
  },
  // DRAFT. Joe's photos, same spot before and after, so they run as a drag slider (2 Dec 2026)
  beforeAfter: {
    title: "A garden tree before and after",
    intro: "A heavy reduction on a garden tree by a boundary fence. Drag the handle to compare.",
    pair: {
      mode: "slider",
      before: { src: "/images/client/reduction-garden-before.jpg", alt: "A full, overgrown garden tree spreading over a fence before reduction" },
      after: { src: "/images/client/reduction-garden-after.jpg", alt: "The same garden tree after a heavy reduction, with its main branches cut back" },
    },
  },
  kitIntro:
    "Most pruning is done by climbing. Our chipper comes to every job, and a cherry picker is brought in for larger or more technical jobs.",
  kit: [
    { slug: "chipper", role: "Turns the cut branches into chip on site" },
    { slug: "cherry-picker", role: "Reaches high or awkward crowns from the ground" },
    { slug: "pickup", role: "Brings the climbing gear and tows the chipper" },
  ],
  faqs: [
    {
      q: "Will pruning let more light into my garden?",
      a: "Thinning lets dappled light through the crown, and lifting lets low sun in underneath. Some trees, limes especially, send out dense new shoots afterwards, so thinning often needs repeating every few years.",
    },
    {
      q: "Do I need permission to prune my tree?",
      a: "Only if the tree has a Tree Preservation Order or stands in a conservation area. The same rules apply to pruning as to removal, although taking out dead branches needs no consent. We check before we quote.",
    },
    {
      q: "Can I cut back my neighbour's tree?",
      a: "You can cut overhanging branches back to the boundary, on your side only. The cuttings belong to your neighbour, so ask before throwing them away. Check first that the tree isn't protected, and don't go onto their land without agreement.",
    },
    {
      q: "The tree is near power lines. Can you prune it?",
      a: "Never prune near overhead power lines yourself. In Cumbria the network belongs to Electricity North West, which manages trees near its lines. If a line is damaged, or a tree is touching one, keep clear and call 105.",
    },
    {
      q: "When is the best time to prune?",
      a: "For most trees, late summer to mid-winter. Cherries and plums are pruned in summer to avoid silver leaf, and apples and pears in winter. Nesting birds are protected, so we check before any spring or summer work.",
    },
    {
      q: "How often does a tree need reducing?",
      a: "It depends on the species and how fast it grows. Many trees need a lighter re-reduction every few years. Repeated heavy reductions can weaken a tree, and sometimes a smaller replacement is the better answer.",
    },
    {
      q: "Can you cut back a leylandii?",
      a: "Yes, but leylandii won't regrow from bare brown wood, so we keep the cuts within the green growth. A healthy tree can usually lose up to a third of its height, ideally between April and the end of August.",
    },
    {
      q: "Should ivy be taken off my tree?",
      a: "Not usually. Ivy doesn't harm a healthy tree. It's worth removing from young trees and thin-crowned trees like ash, and from older or weakened trees, where it can hide decay and add weight in the wind.",
    },
  ],
  quoteIntro:
    "Send a few photos of the tree on WhatsApp and tell us what you'd like to change, or use the form. We'll arrange a visit and send a free written quote.",
};

// DRAFT throughout. Researched 8 Nov 2026 from residential hedge pages (Epic Tree Care, JM
// Tree Services, GraftinGardeners), RHS hedge pruning, renovation, evergreen, box blight and
// box tree caterpillar guidance, RSPB nesting advice, Citizens Advice and gov.uk on
// neighbours' hedges and high hedges, gov.uk hedgerow regulations, HSE guidance on MEWPs and
// Cumberland Council's tree and hedge page. Written in our own words; garden hedges only (farm
// and roadside hedges are on the commercial hedge cutting page).
const hedgeTrimming: ServiceDetail = {
  heading: "Hedge trimming in Carlisle and beyond",
  metaTitle: "Hedge trimming in Carlisle and Cumbria", // DRAFT, search title (3 Dec 2026)
  metaDescription:
    "Hedge trimming across Carlisle, Cumbria and the Lake District. Regular trims, overgrown hedges cut back, tall hedges and removals, with clippings cleared.",
  intro:
    "Garden hedges kept neat, overgrown ones brought back to size and tall hedges reached safely, with the clippings cleared before we leave.",
  heroImage: {
    src: "/images/source/hedge-topiary.jpg",
    alt: "A clipped hedge with a rounded topiary ball beside a house",
    position: "50% 45%",
  },
  includes: {
    title: "What we do with hedges",
    intro: "We match the cut to the hedge. If one won't recover from the cut it needs, we'll tell you.",
    items: [
      {
        title: "Regular trims",
        body: "Clean lines and a flat or rounded top, kept slightly wider at the base so the bottom stays thick.",
      },
      {
        title: "Height and width reductions",
        body: "Hedges that have spread over paths, drives or windows brought back to the size you want.",
      },
      {
        title: "Overgrown hedges renovated",
        body: "Species that can take it are cut back hard, with the work spread over two or three years where needed.",
      },
      {
        title: "Tall hedges",
        body: "Hedges too tall for ladders are cut from a platform or cherry picker.",
      },
      {
        title: "Hedge removal",
        body: "Hedges past saving, or the wrong plant for the spot, taken out completely.",
      },
    ],
    forWhoLabel: "Hedges we cut",
    forWho: ["Leylandii", "Laurel", "Privet", "Beech", "Box", "Yew"],
  },
  why: {
    title: "Why choose us for hedge trimming",
    points: [
      {
        title: "Cut to suit the species",
        icon: "leaf",
        body: "Laurel, conifers, box and beech each regrow differently, so each is cut differently.",
      },
      {
        title: "Honest about hard cuts",
        icon: "chat",
        body: "Leylandii and most conifers won't regrow from bare wood. We'll tell you before we cut, not after.",
      },
      {
        title: "Nests checked first",
        icon: "nest",
        body: "Every hedge is checked for active nests, and any occupied section is left until the birds have gone.",
      },
      {
        title: "Both sides in one visit",
        icon: "arrows",
        body: "With your neighbour's agreement, we cut both faces of the hedge at the same time.",
      },
    ],
    review: "Irvine & Pam",
  },
  process: {
    title: "Hedge trimming process",
    intro: "Many hedges can be quoted from a few photos.",
    steps: [
      {
        title: "Photos or a visit",
        body: "Send photos of the hedge on WhatsApp, with something in shot for scale, or ask us to come and look.",
      },
      {
        title: "Free written quote",
        body: "The quote sets out the height and width, which sides we cut, the access and what happens to the clippings.",
      },
      {
        title: "Booked at the right time",
        body: "We book the work for a time that suits the species and check for nests before we start.",
      },
      {
        title: "Cut and shaped",
        body: "Trimmed from the ground, ladders or a platform, depending on the height of the hedge.",
      },
      {
        title: "Swept and cleared",
        body: "Clippings raked out of borders, paths swept and the waste chipped or taken away.",
      },
    ],
    image: {
      src: "/images/source/hedge-house.jpg",
      alt: "A neatly trimmed hedge along the front of a brick house",
      position: "50% 60%",
    },
  },
  // DRAFT. Joe's photos, taken from different angles, so shown side by side (2 Dec 2026)
  beforeAfter: {
    title: "A hedge before and after",
    intro: "An overgrown dome hedge beside a driveway, cut back and reshaped.",
    pair: {
      mode: "pair",
      before: { src: "/images/client/dome-hedge-before.jpg", alt: "A tall, overgrown dome-shaped hedge beside a driveway and garage", position: "50% 55%" },
      after: { src: "/images/client/dome-hedge-after.jpg", alt: "The same hedge cut back into a neat dome, with one of our team on a ladder beside it", position: "45% 55%" },
    },
  },
  kitIntro: "Our own chipper and pickup come to every hedge job. A cherry picker is brought in for the tallest hedges.",
  kit: [
    { slug: "chipper", role: "Chips woody cuttings from cut backs and removals on site" },
    { slug: "pickup", role: "Brings the crew and trimmers, and takes the clippings away" },
    { slug: "cherry-picker", role: "Reaches the tops of tall hedges without ladders" },
  ],
  faqs: [
    {
      q: "When is the best time to cut my hedge?",
      a: "It depends on the plant. Privet, box and leylandii suit two or three trims a year. Beech, hornbeam and holly need one, in late summer, and yew is cut in summer or early autumn. Conifers are best left uncut after August. We check for nests before every job.",
    },
    {
      q: "Can my overgrown hedge be cut back hard?",
      a: "Often, yes. Yew, beech, hornbeam, holly and box can lose up to half their height and width in one go. Bigger cuts are spread over two or three years, one side at a time, so the hedge recovers.",
    },
    {
      q: "Can you cut back a tall leylandii?",
      a: "We can reduce it, but leylandii and most other conifers won't regrow from bare brown wood, so the cut has to stay within the green growth. If a hedge has grown far too big, replacing it may be the better option.",
    },
    {
      q: "Why does my laurel look ragged after trimming?",
      a: "Hedge trimmers slice through the large leaves and the cut edges turn brown. Pruning by hand avoids this but takes longer, so the quote says which method we'll use.",
    },
    {
      q: "My neighbour's hedge hangs over my garden. Can I cut it?",
      a: "You can cut the overhang back to the boundary, but no further. The cuttings belong to your neighbour, so offer them back. If the hedge is in a conservation area or protected, check with the council first.",
    },
    {
      q: "Can you cut the neighbour's side?",
      a: "Only with your neighbour's agreement, as we have no right to go onto their land. Once they've agreed, we can cut both faces in the same visit.",
    },
    {
      q: "My box hedge has brown patches. Is it blight?",
      a: "It could be box blight or box tree caterpillar. Caterpillars leave webbing and chewed leaves. For blight, we trim in dry weather, clean our tools and bag the clippings rather than leaving them to compost.",
    },
    {
      q: "Do I need permission to remove a garden hedge?",
      a: "Usually not. The hedgerow regulations don't cover private garden hedges, but a Tree Preservation Order, conservation area or planning condition can still apply. We check before we quote.",
    },
  ],
  quoteIntro:
    "Send a few photos of the hedge on WhatsApp, or use the form. We'll arrange a visit and send a free written quote.",
};

// DRAFT throughout. Researched 8 Nov 2026 from stump grinding pages (Nurture Group, Fantastic
// Gardeners, GraftinGardeners, P A Searle, No More Stumps), the Which? Trusted Traders guide,
// RHS guidance on stump removal, woody waste as mulch, suckers, replant disease and honey
// fungus, LinesearchbeforeUdig, Electricity North West and HSE guidance on underground
// services. Follows the RHS: the hole is filled with topsoil, not the grindings. Grinder
// width, usual depth and topsoil are for Joe to confirm.
const stumpGrinding: ServiceDetail = {
  heading: "Stump grinding in Carlisle and beyond",
  metaTitle: "Stump grinding in Carlisle and Cumbria", // DRAFT, search title (3 Dec 2026)
  metaDescription:
    "Stump grinding across Carlisle, Cumbria and the Lake District. Stumps ground below the surface or dug out whole, ready for lawn, beds or paving. Free quotes.",
  intro: "Old and new stumps ground out below the surface, so the spot can be turfed, replanted or paved over.",
  heroImage: {
    src: "/images/source/stump-grinder.jpg",
    alt: "Our stump grinder cutting a tree stump down below ground level",
    position: "50% 55%",
  },
  includes: {
    title: "What we grind out",
    intro: "The stump, its main surface roots, and a clear plan for the hole and the chippings.",
    items: [
      {
        title: "The stump itself",
        body: "Ground out below the surface to suit what comes next: shallower for turf, deeper for planting.",
      },
      {
        title: "Surface roots",
        body: "Roots running across the lawn are ground out along their length, as far as we agree.",
      },
      {
        title: "The chippings",
        body: "Taken away, or left in a heap for you to age into mulch.",
      },
      {
        title: "Filled and levelled",
        body: "The hole is filled with topsoil and raked level, ready to seed once it has settled.",
      },
      {
        title: "Dug out instead",
        body: "Where every root has to come out, our tracked digger lifts the whole root plate.",
      },
    ],
    forWhoLabel: "Stumps we're asked about",
    forWho: [
      "Left after felling",
      "Left by a previous owner",
      "In the middle of a lawn",
      "Hedge and shrub stumps",
      "Before a patio or extension",
      "Clearing a spot to replant",
    ],
  },
  why: {
    title: "Why choose us for stump grinding",
    points: [
      {
        title: "Grinder and digger",
        icon: "blade",
        body: "We can grind a stump or dig it out, so we recommend whichever suits the job.",
      },
      {
        title: "Depth agreed up front",
        icon: "ruler",
        body: "Your quote says how deep we'll go and why, based on what the ground is for next.",
      },
      {
        title: "Felling and stump together",
        icon: "stump",
        body: "If the tree is coming down too, the stump can be ground out on the same visit.",
      },
      {
        title: "Checked before we grind",
        icon: "clipboard",
        body: "We ask about cables, pipes and drains, and clear stones and metal from around the stump.",
      },
    ],
    review: "Beth",
  },
  process: {
    title: "Stump grinding process",
    intro: "Most stumps can be quoted from a photo and a gate measurement.",
    steps: [
      {
        title: "Photos first",
        body: "Send a photo of the stump with something in shot for scale, plus the narrowest gate or path, on WhatsApp.",
      },
      {
        title: "Free written quote",
        body: "It lists each stump, the depth, any surface roots, and what happens to the chippings and the hole.",
      },
      {
        title: "Checks",
        body: "We go over where cables, pipes and drains run, and probe around the stump for stones and old metal.",
      },
      {
        title: "Grinding",
        body: "The area is fenced off, anything nearby is protected from flying chips, and the stump is ground out.",
      },
      {
        title: "Filled and tidied",
        body: "The hole is filled and levelled, the chippings taken away or left as agreed, and paths swept.",
      },
    ],
    image: {
      src: "/images/client/stump-grinder-fells.jpg",
      alt: "One of our team grinding out a stump with the tracked stump grinder, fells behind",
      position: "50% 50%",
    },
  },
  kitIntro:
    "Our own stump grinder handles most stumps. Where every root has to come out, our tracked digger lifts the whole root plate.",
  kit: [
    { slug: "stump-grinder", role: "Grinds stumps and surface roots out below the surface" },
    { slug: "digger", role: "Lifts out whole stumps and root plates where grinding won't do" },
    { slug: "pickup", role: "Gets the grinder to site and takes the chippings away" },
  ],
  faqs: [
    {
      q: "How deep do you grind?",
      a: "About 20 to 25cm is usually enough for turf. For replanting or landscaping we go to at least 30cm. We agree the depth before we start, and it's written on the quote.",
    },
    {
      q: "Will the grinder fit through my gate?",
      a: "Measure the narrowest gate or path on the way to the stump and send it with your photos. If it's too tight, a fence panel can sometimes be lifted out, with your neighbour's agreement if it's theirs.",
    },
    {
      q: "Can I keep the chippings?",
      a: "Yes. Leave them in a heap for three or four months, then spread them on established beds. Don't dig them in, use them on new plantings or fill the hole with them: fresh chippings take nitrogen from the soil and sink as they rot.",
    },
    {
      q: "Will the stump grow back?",
      a: "A ground-out stump very rarely regrows. Trees that sucker, such as poplar, cherry, plum, lilac, sumach and robinia, can still send up shoots from roots left in the ground. Pull these off while they're young.",
    },
    {
      q: "Can I plant a new tree in the same spot?",
      a: "Yes. Fill the hole with good topsoil and let it settle for a few weeks first. If you're planting the same kind of plant, roses especially, replace the soil over an area about 60cm across and 30cm deep to avoid replant disease.",
    },
    {
      q: "Grinding or digging out?",
      a: "Grinding is quicker, disturbs the garden less and gets through narrow gates. Digging out removes the whole root plate, which suits building work or honey fungus, but it leaves a large hole and needs room for the digger.",
    },
    {
      q: "The tree had honey fungus. Is grinding enough?",
      a: "No. The advice is to dig out as much of the infected stump, roots and soil as possible, bin or burn it rather than compost it, and leave the ground unplanted for six to twelve months.",
    },
    {
      q: "What about cables and pipes?",
      a: "Utility plans can be requested free through LinesearchbeforeUdig. They're only approximate, and private cables to garden lights or sheds won't be on them, so tell us about anything you know of before we start.",
    },
  ],
  quoteIntro:
    "Send a photo of each stump and the width of your narrowest gate on WhatsApp, or use the form. We'll send a free written quote.",
};

// DRAFT throughout. Researched 8 Nov 2026 from homeowner emergency tree pages (Thor's Trees,
// GraftinGardeners, Arborist UK), Electricity North West safety advice, ABI, Which?, Direct
// Line, 1st Central and Admiral guidance on fallen trees and insurance, Citizens Advice,
// council guidance on trees from council land, Cumberland Council's ash dieback advice and
// gov.uk TPO guidance. Written for homeowners, separate from the commercial storm page. No
// response times are promised (none are confirmed).
const emergencyTreeSurgery: ServiceDetail = {
  heading: "Emergency tree surgery in Carlisle and beyond",
  metaTitle: "Emergency tree surgery in Carlisle and Cumbria", // DRAFT, search title (3 Dec 2026)
  metaDescription:
    "Tree down at home, or one that looks ready to fall? Call us 24/7 across Carlisle, Cumbria and the Lake District. Trees on roofs, cars and gardens made safe.",
  intro:
    "If a tree has come down at home or looks ready to fall, call us at any hour and we'll tell you what to do first.",
  heroImage: {
    src: "/images/source/climber-silhouette.jpg",
    alt: "Our climber working through a storm-broken pine",
    position: "50% 40%",
  },
  includes: {
    title: "What we deal with at home",
    intro: "The calls we get from homeowners after high winds or snow, or when a tree has simply given way.",
    items: [
      {
        title: "Trees on the house",
        body: "A tree or large limb resting on the roof, garage or conservatory, taken off without adding to the damage.",
      },
      {
        title: "Trees on the car",
        body: "Cut away carefully so the car can be moved and looked at.",
      },
      {
        title: "Broken limbs left hanging",
        body: "Snapped branches caught in the crown over a path, patio or play area, brought down under control.",
      },
      {
        title: "Trees starting to lean",
        body: "A new lean, or soil cracked and lifted around the base, checked before it goes any further.",
      },
      {
        title: "Split trunks",
        body: "A stem torn down the middle, or one tree caught in another, taken apart in a planned order.",
      },
    ],
    forWhoLabel: "Typical call-outs",
    forWho: ["On the house", "On the car", "Over the fence", "Leaning after a storm", "Ash dieback", "Across the drive"],
  },
  why: {
    title: "Why choose us in an emergency",
    points: [
      {
        title: "Here at any hour",
        icon: "clock",
        body: "Call day or night and we'll tell you what to do first, then come out to make it safe.",
      },
      {
        title: "Honest about timing",
        icon: "calendar",
        body: "After a big storm there can be a queue. We'll tell you when we can be there rather than guess.",
      },
      {
        title: "Weight lifted, not dropped",
        icon: "crane",
        body: "Where access allows, our Unimog crane takes the load off a roof or car while it's cut free.",
      },
      {
        title: "Help with the insurance",
        icon: "document",
        body: "Photos before and after, and an itemised invoice your insurer can use.",
      },
    ],
    review: "Alan",
  },
  process: {
    title: "Emergency call-out process",
    intro: "If anyone is hurt, or a tree is on a power line, call 999 or 105 first.",
    steps: [
      {
        title: "Call us",
        body: "We ask where the tree is, what it's resting on, whether anyone is hurt and whether any wires are involved. If it's safe, send photos on WhatsApp.",
      },
      {
        title: "First advice",
        body: "We tell you what to do until we arrive: keep everyone back, and call 105 if power lines are involved.",
      },
      {
        title: "Danger dealt with",
        body: "We check the tree and whatever it's resting on, fence off the area and take the weight off your house or car.",
      },
      {
        title: "Finished in daylight",
        body: "Anything that can't be done safely in the dark or the wind is finished once it's light and calm.",
      },
      {
        title: "Cleared and recorded",
        body: "Branches chipped, logs left or taken away, the stump ground out if you'd like, and photos with an itemised invoice.",
      },
    ],
    image: {
      src: "/images/source/crane-lift.jpg",
      alt: "A crane lifting a cut section of tree clear of a house roof",
      position: "50% 40%",
    },
  },
  kitIntro:
    "Our own Unimog and chipper come out on emergency calls. A crane or cherry picker is brought in for trees on a house or limbs that aren't safe to climb.",
  kit: [
    { slug: "unimog", role: "Takes the weight of a trunk off a roof or car so it can be cut free" },
    { slug: "chipper", role: "Clears fallen branches from the garden as we work" },
    { slug: "crane", role: "Lifts heavy trees off a house when our own kit can't reach" },
    { slug: "cherry-picker", role: "Reaches split or hanging limbs that aren't safe to climb" },
  ],
  faqs: [
    {
      q: "Is it an emergency, or can it wait until morning?",
      a: "Call straight away if a tree or limb is on or against your house, car or conservatory, blocks your only way in or out, is moving, or hangs over a path. If wires are involved, call 105 first. A tree lying in open garden, away from buildings and paths, can usually wait until daylight.",
    },
    {
      q: "What should I do right now?",
      a: "Keep people and pets well back, and don't climb on or cut the tree. If it's touching power lines, stay away and call 105, or 999 if anyone is in danger: current can travel through branches, fences and wet ground. If the house itself is damaged, get everyone out. Only take photos from somewhere safe.",
    },
    {
      q: "It was my neighbour's tree. Who pays?",
      a: "Usually your own buildings insurance, as your policy covers your property. Your neighbour is normally only liable if they were negligent, for example if they knew the tree was unsafe and did nothing.",
    },
    {
      q: "A council or roadside tree has fallen on my property. Who do I call?",
      a: "If it's on or over a road, report it to the council's highways team. Damage claims go to the council's insurers, often through your own insurer. A council is generally only liable if it failed to inspect or maintain the tree.",
    },
    {
      q: "Will my insurance pay to remove the tree?",
      a: "Usually, if it fell and damaged your home, and many policies also cover removing the fallen part. If it came down without damaging anything, removal is often not covered. Fences, gates and hedges are commonly excluded, and a car comes under comprehensive motor cover. Check your policy.",
    },
    {
      q: "Can work start before my insurer agrees?",
      a: "Work needed to stop further damage usually can. Call your insurer's 24-hour helpline first if you can, and keep itemised receipts. We give you photos and an itemised invoice to support the claim.",
    },
    {
      q: "Is a diseased ash more likely to come down?",
      a: "Yes. Cumberland Council warns that ash with dieback can become brittle and weak at the roots and can fail without warning. If you have an ash showing dieback near your house, a road or a path, it's worth having it looked at before the winter storms.",
    },
    {
      q: "Should I have my trees checked before winter?",
      a: "It's worth it, especially for large trees near the house. Loose or overhanging branches are easier to deal with in calm weather. After a storm, look from a distance for a new lean, lifted soil, splits or hanging branches.",
    },
  ],
  urgent: true,
  quoteTitle: "Tree down at home? Call us first",
  quoteIntro:
    "If a tree is on your home, car or power lines, or could fall on someone, call us at any hour. If it's already safe and just needs clearing, send photos on WhatsApp or use the form.",
};

export const services: Service[] = [
  {
    slug: "tree-removal",
    title: "Tree removal",
    short:
      "Felled from the ground or dismantled in sections, for trees that are diseased, dying or in the wrong place.",
    image: {
      src: "/images/source/climber-stem.jpg",
      alt: "Climber dismantling a tree stem in sections at dusk",
    },
    detail: treeRemoval,
  },
  {
    slug: "tree-pruning-and-crown-reduction",
    title: "Pruning and reductions",
    short:
      "Crown reductions, thinning and lifting to keep trees healthy, safe and clear of buildings.",
    image: {
      src: "/images/source/pollard-house.jpg",
      alt: "Freshly reduced tree beside a house",
    },
    detail: treePruning,
  },
  {
    slug: "hedge-trimming",
    title: "Hedge trimming",
    short: "Hedges of any size shaped and tidied, with everything cleared away afterwards.",
    image: {
      src: "/images/source/hedge-topiary.jpg",
      alt: "Neatly trimmed hedge and topiary outside a house",
    },
    detail: hedgeTrimming,
  },
  {
    slug: "stump-grinding",
    title: "Stump grinding",
    short: "Stumps ground out below ground level, ready for lawn, planting or paving.",
    image: {
      src: "/images/source/stump-grinder.jpg",
      alt: "Stump grinder working through a tree stump",
    },
    detail: stumpGrinding,
  },
  {
    slug: "emergency-tree-surgery",
    title: "Emergency tree work",
    short: "Storm damage and dangerous trees made safe, any time of day or night.",
    image: {
      src: "/images/source/climber-silhouette.jpg",
      alt: "Climber silhouetted in the crown of a tree",
    },
    detail: emergencyTreeSurgery,
  },
];
