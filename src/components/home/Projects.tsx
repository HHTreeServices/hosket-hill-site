import Link from "next/link";
import { projects } from "@/data/projects";
import { paths } from "@/data/site";
import { SectionHeading } from "../SectionHeading";
import { ProjectCard } from "../projects/ProjectCard";
import { BtnLabel } from "../BtnLabel";

// Featured projects: a narrow left column (the standard section
// header: label, heading, sub text, button) stays pinned while a two-column grid
// of project cards scrolls past on the right. The
// cards themselves don't animate; the sticky column is the motion. Cards are the shared
// ProjectCard (whole card is the link, no "Learn more"), as on /projects.
export function Projects() {
  const recent = projects.slice(0, 4);
  return (
    // Below desktop the green residential band ends right at this section's top edge, so the
    // heading gets the extra room other sections get from the previous section's bottom
    // padding: 112px, matching "Three simple steps" and the reviews.
    <section className="section max-lg:!pt-28">
      <div className="container grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-start lg:gap-8">
        {/* Sticky sits just below the fixed site header (84px), as in the commercial section */}
        <div className="lg:sticky lg:top-28 lg:max-w-[22rem]">
          <SectionHeading
            title="Jobs we've done lately"
            intro={
              <>
                {/* DRAFT */}Recent jobs from around Carlisle and Cumbria. Each one covers
                the job, the kit we used and the result.
              </>
            }
            actions={
              <Link href={paths.projects} className="btn btn-forest">
                <BtnLabel>View all projects</BtnLabel>
              </Link>
            }
          />
        </div>

        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
          {recent.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
