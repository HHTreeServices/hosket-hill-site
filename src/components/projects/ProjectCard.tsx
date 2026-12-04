import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { projectHref } from "@/data/site";
import { ImagePlaceholder } from "../ImagePlaceholder";
import { ArrowUpRight } from "../Icons";

// Project card for the /projects grid and the "Other projects" row on case study pages.
// Every card is the same size. The kind of job is a quiet label on the
// card; there is no commercial or residential tag. The whole card is the link;
// hover draws an amber line under the photo, zooms it slightly and fills the round arrow,
// like the service cards on the hub pages.
export function ProjectCard({ project, sizes }: { project: Project; sizes: string }) {
  return (
    <Link href={projectHref(project.slug)} className="group block">
      <div className="img-zoom relative aspect-[4/3] overflow-hidden bg-cream-3">
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes={sizes}
            className="object-cover"
            style={{ objectPosition: project.image.position ?? "center" }}
          />
        ) : (
          <ImagePlaceholder label="project photo" className="absolute inset-0" />
        )}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-amber transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
        />
      </div>
      {/* Label above; the arrow sits in a row with the title alone and centres on it */}
      <p className="mt-5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
        {project.category}
      </p>
      <div className="mt-2 flex items-center justify-between gap-5">
        <h3 className="min-w-0 font-display text-[1.5rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-forest-800">
          {project.title}
        </h3>
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-forest-800/20 text-forest-800 transition-colors group-hover:border-amber group-hover:bg-amber group-hover:text-ink"
        >
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px" />
        </span>
      </div>
      {project.town && <p className="mt-2 text-ink-soft">{project.town}</p>}
    </Link>
  );
}
