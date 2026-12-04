// The full-page content for a service, shared by commercial and residential services.
// A service with a `detail` gets its page from src/components/service/ServicePage.tsx.
import type { BeforeAfterPair } from "@/components/BeforeAfter";
import type { WorkIconName } from "@/components/WorkIcons";
export type ServiceDetail = {
  /** H1: the service and the area. */
  heading: string;
  /** Search result title when it should differ from the H1 (about 60 characters). */
  metaTitle?: string;
  /** Search result description, about 150 to 160 characters. */
  metaDescription: string;
  intro: string;
  heroImage: { src: string; alt: string; position?: string };
  /** What's included (short lines, or a title and a sentence each), and a tag list:
   *  who it's for on commercial pages, or e.g. "Common reasons" on residential ones. */
  includes: {
    title: string;
    intro: string;
    items: (string | { title: string; body: string })[];
    forWho?: string[];
    /** Label above the tags. Default: "Who it's for". */
    forWhoLabel?: string;
  };
  /** Why Hosket Hill: three or four short points (`icon` is a name from src/components/WorkIcons.tsx), plus a real review that backs them up. */
  why: { title: string; points: { title: string; body: string; icon?: WorkIconName }[]; review?: string };
  process: {
    title: string;
    intro: string;
    steps: { title: string; body: string }[];
    image: { src: string; alt: string; position?: string };
  };
  /** Optional before and after photos of a real job, shown after the process steps. */
  beforeAfter?: { title: string; intro: string; pair: BeforeAfterPair };
  /** Machines used on this kind of job (slugs from machinery.ts) and their role here. */
  kit: { slug: string; role: string }[];
  kitIntro: string;
  faqs: { q: string; a: string }[];
  /** Quote section heading and intro. Default: "Get a quote for <service>". */
  quoteTitle?: string;
  quoteIntro?: string;
  /** Emergency services lead with the phone number instead of the quote form. */
  urgent?: boolean;
};
