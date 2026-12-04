import Link from "next/link";
import { SectionHeading } from "../SectionHeading";
import { BtnLabel } from "../BtnLabel";

// DRAFT copy throughout
export const steps = [
  {
    title: "Call or site visit",
    body: "Phone, WhatsApp or send the form. For anything bigger than a hedge trim, we come out to look at the job and the access.",
  },
  {
    title: "Written quote",
    body: "A clear price with what's included, sent over in writing. No obligation, no pressure.",
  },
  {
    title: "Job done, site cleared",
    body: "Our own crew and kit do the work. Chip and timber go with us and the ground is left tidy.",
  },
];

export function HowItWorks() {
  return (
    // The page's one quiet pause: a deeper beige band, used only here.
    <section className="section bg-cream-2">
      <div className="container">
        <div>
          <SectionHeading
            title="Three simple steps"
            intro={
              <>
                {/* DRAFT */}
                Simple from the first call to the last load. You will know what is happening and what it costs before we
                start.
              </>
            }
            actions={
              <Link href="/contact#quote" className="btn btn-amber">
                <BtnLabel>Start with a quote</BtnLabel>
              </Link>
            }
          />
        </div>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8 lg:mt-16">
          {steps.map((s, i) => (
            // Hover: an amber line draws across the top rule and the step number turns amber.
            <li key={s.title} className="group relative border-t-2 border-forest-800 pt-6">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -top-0.5 h-0.5 origin-left scale-x-0 bg-amber transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-x-100 motion-reduce:transition-none"
              />
              <span
                className="font-display text-5xl font-bold leading-none text-forest-800/25 transition-colors duration-300 group-hover:text-amber"
                aria-hidden="true"
              >
                0{i + 1}
              </span>
              <h3 className="h-card mt-4 text-2xl text-forest-800">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-3 max-w-sm text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
