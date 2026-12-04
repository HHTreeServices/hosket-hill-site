// Reviews copied from the testimonials pages of the current Wix site (/projects-2, all
// pages), 7 Nov 2026. Quotes are as written apart from small fixes, namely
// "Brugh" spelt Burgh, an apostrophe, a capital I, and an em dash.
// Never add a review that is not on the current site or Google.
// Photos: each one is the image paired with that review on the old site. Irvine & Pam's
// was a Wix stock photo (an aerial forest), so it is left out until Joe sends the real one.
export type Review = {
  name: string;
  town?: string;
  quote: string;
  rating: 5;
  /** The photo shown with this review on the old site (matched by its alt text). */
  image?: { src: string; alt: string; width: number; height: number; position?: string };
};

export const reviews: Review[] = [
  {
    name: "Ralph",
    town: "Carlisle",
    quote:
      "Joe cut down some trees recently in our garden and can thoroughly recommend him as nothing was too much trouble, arrived on time and got stuck in straight away. Very professional approach, tidy and conscientious. Recommended him to our neighbours and they were delighted also, 10/10.",
    rating: 5,
    image: {
      src: "/images/reviews/ralph.jpg",
      alt: "A long garden hedge cut back hard along a path, with the cuttings cleared",
      width: 1350,
      height: 1800,
      position: "50% 60%",
    },
  },
  {
    name: "Alison",
    town: "Burgh by Sands",
    quote:
      "Joe cleared several trees quickly and left the garden in a tidier state than it was before his arrival! Excellent standard of work with great communication all at competitive pricing. Already got a list of other jobs for him now!",
    rating: 5,
    image: {
      src: "/images/reviews/alison.jpg",
      alt: "A clipped round topiary above a neat hedge outside a cottage",
      width: 1170,
      height: 1541,
      position: "50% 35%",
    },
  },
  {
    name: "Alan",
    town: "Carlisle",
    quote:
      "I've used these guys a couple of times and they always do a good professional job. They are able to tackle even the most difficult jobs and always tidy up thoroughly and take away the rubbish. Would not hesitate to recommend.",
    rating: 5,
    image: {
      src: "/images/reviews/alan.jpg",
      alt: "A tracked digger with a grab moving felled timber across a cleared field",
      width: 1350,
      height: 1800,
      position: "50% 55%",
    },
  },
  {
    name: "Anita",
    town: "Harrogate",
    quote:
      "Joe & his team were lovely. They took a number of large trees down & great care was taken not to damage other trees or plants around the garden. Everything was left tidy. Would definitely recommend, great guys.",
    rating: 5,
    image: {
      src: "/images/reviews/anita.jpg",
      alt: "A crane lifting a section out of a large tree while a climber works at the top",
      width: 1600,
      height: 1200,
      position: "62% 45%",
    },
  },
  {
    name: "Ray & Christine",
    town: "Leeds",
    quote:
      "Joe and his team made our garden look so much better by removing hedges and precise tree pruning. The team was professional, efficient, and left everything looking perfect and all at a great price! Highly recommend their exceptional service.",
    rating: 5,
    image: {
      src: "/images/reviews/ray-christine.jpg",
      alt: "Felled tree stems standing in a garden after removal, with mature trees behind",
      width: 1350,
      height: 1800,
      position: "55% 60%",
    },
  },
  {
    name: "Gordon",
    town: "Kirkandrews",
    quote:
      "I have used Hosket Hill's services many times before and have always been very happy as I am on this occasion also! They are reliable, professional and a very pleasant young man to deal with.",
    rating: 5,
    image: {
      src: "/images/reviews/gordon.jpg",
      alt: "A Hosket Hill climber feeding branches into a red chipper beside a road",
      width: 1350,
      height: 1800,
      position: "45% 50%",
    },
  },
  {
    name: "John & Heather",
    town: "Yorkshire",
    quote:
      "Hosket Hill exceeded all expectations! Their expertise and care were evident in every detail, from precise tree work to leaving the area immaculate. Professional, reliable, and truly passionate about what they do. If you want top-tier service, Hosket Hill is the clear choice!",
    rating: 5,
    image: {
      src: "/images/reviews/john-heather.jpg",
      alt: "A large garden tree with sunlight through the canopy",
      width: 1350,
      height: 1800,
      position: "50% 40%",
    },
  },
  {
    name: "Beth",
    town: "Longburgh",
    quote:
      "Joe and his team cleared my overgrown garden. Their work was efficient, professional and friendly. I am really pleased with the results.",
    rating: 5,
    image: {
      src: "/images/reviews/beth.jpg",
      alt: "A tidied garden with clipped round shrubs and stepping stones",
      width: 1800,
      height: 1255,
      position: "40% 50%",
    },
  },
  {
    name: "Irvine & Pam",
    town: "Leeds",
    quote:
      "Hosket Hill did an amazing job removing our overgrown hedge. They worked quickly, professionally, and left the area looking spotless. Top-notch service from start to finish, highly recommend!",
    rating: 5,
  },
];
