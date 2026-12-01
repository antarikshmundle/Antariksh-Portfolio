import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Grid } from "@/components/layout/grid";
import { ActionArrow } from "@/components/ui/action-arrow";
import { TagList } from "@/components/ui/tag-list";
import { TechLabel } from "@/components/ui/tech-label";
import { getProjectHref, type Project } from "@/data/projects";
import { cn } from "@/lib/cn";
import { ProjectMedia, ProjectStatusBadge } from "./project-media";

/*
 * Every project card follows one pattern: the title link is stretched over
 * the whole card (opens the case study), and the external links sit above it
 * with their own focus and hover, so the two never compete for a click.
 */

/** Small external link that sits above the card's stretched link. */
function OutboundLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="type-label relative z-10 inline-flex items-center gap-1.5 text-muted-foreground decoration-accent underline-offset-4 transition-colors hover:text-foreground hover:underline"
    >
      {children}
      <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

/** Live demo and source links — each shown only when the project has a verified, safe URL. */
export function ProjectLinks({ project, className }: { project: Project; className?: string }) {
  if (!project.liveUrl && !project.github) return null;
  return (
    <span className={cn("flex flex-wrap gap-x-5 gap-y-2", className)}>
      {project.liveUrl && <OutboundLink href={project.liveUrl}>Live demo</OutboundLink>}
      {project.github && <OutboundLink href={project.github}>Source code</OutboundLink>}
    </span>
  );
}

/** The card's main link: stretched over the nearest `relative` ancestor. */
function CardTitleLink({ project }: { project: Project }) {
  return (
    <Link
      href={getProjectHref(project.slug)}
      data-card-link=""
      // The focus ring is drawn by the card itself (has-[[data-card-link]:focus-visible]).
      className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
    >
      {project.title}
    </Link>
  );
}

type FeaturedProjectProps = {
  project: Project;
  /** Mirrors the composition so consecutive features never share a layout. */
  reverse?: boolean;
};

/** Large treatment for the featured projects, each with a full case study. */
export function FeaturedProject({ project, reverse = false }: FeaturedProjectProps) {
  const highlights = project.results?.slice(0, 2) ?? [];

  return (
    <article className="group relative">
      <Grid className="gap-y-8 lg:items-center">
        <div className={cn("md:col-span-6 lg:col-span-7", reverse && "lg:col-start-6")}>
          <ProjectMedia
            project={project}
            sizes="(min-width: 1024px) 58vw, (min-width: 768px) 50vw, 100vw"
            className={project.cover ? "aspect-[16/10]" : "aspect-[4/3] lg:aspect-auto lg:min-h-[34rem]"}
          />
        </div>

        <div
          className={cn(
            "flex flex-col gap-8 md:col-span-6 lg:col-span-5 lg:justify-between lg:py-2",
            reverse ? "lg:col-start-1 lg:row-start-1 lg:pr-6" : "lg:pl-6",
          )}
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <TechLabel tone="marked" index={project.number} className="text-foreground">
                {project.alsoKnownAs ? `${project.category} · ${project.alsoKnownAs}` : project.category}
              </TechLabel>
              <ProjectStatusBadge status={project.status} className="text-muted-foreground" />
            </div>

            <h3 className="type-section text-balance">
              <CardTitleLink project={project} />
            </h3>
            {project.kicker && (
              <p className="-mt-2 font-serif text-2xl leading-tight text-accent italic">{project.kicker}</p>
            )}
            <p className="type-body max-w-md text-muted-foreground">{project.summary}</p>

            {highlights.length > 0 && (
              <dl className="grid grid-cols-2 border-y border-border/15">
                {highlights.map((result, i) => (
                  <div key={result.label} className={cn("flex flex-col gap-2 py-5", i === 1 && "border-l border-border/15 pl-5")}>
                    <dt className="type-label text-muted-foreground">{result.label}</dt>
                    <dd className="font-display text-3xl font-medium tracking-[-0.04em]">{result.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {project.technologies && <TagList label="Technologies" items={project.technologies.slice(0, 6)} />}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/25 pt-5 group-has-[[data-card-link]:focus-visible]:border-accent">
            <span className="type-label inline-flex items-center gap-3">
              Read the case study
              <ActionArrow direction="right" />
            </span>
            <ProjectLinks project={project} />
          </div>
        </div>
      </Grid>
    </article>
  );
}

/** Uniform card for the projects index: same image ratio, spacing and footer for every project. */
export function ProjectCard({ project, eager = false }: { project: Project; eager?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col border border-border/20 bg-background transition-colors duration-300 hover:border-border/50 has-[[data-card-link]:focus-visible]:border-accent">
      <ProjectMedia
        project={project}
        sizes="(min-width: 1024px) 31vw, (min-width: 768px) 46vw, 100vw"
        eager={eager}
        className="aspect-[16/10] border-0 border-b border-border/20"
      />
      <div className="flex flex-1 flex-col gap-5 p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <TechLabel tone="muted" index={project.number}>
            {project.category}
          </TechLabel>
          <ProjectStatusBadge status={project.status} className="text-muted-foreground" />
        </div>
        <h3 className="type-subheading text-balance transition-colors duration-200 group-hover:text-accent">
          <CardTitleLink project={project} />
        </h3>
        <p className="type-meta text-muted-foreground">{project.summary}</p>
        {project.technologies && (
          <TagList className="mt-auto" label={`${project.title} technologies`} items={project.technologies.slice(0, 4)} />
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/20 px-5 py-4 md:px-6">
        <span className="type-label inline-flex items-center gap-2.5">
          {project.featured ? "Read the case study" : "View project details"}
          <ActionArrow direction="right" className="size-8" />
        </span>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

/** Compact homepage row for the smaller projects; the title link covers the row. */
export function ProjectIndexRow({ project }: { project: Project }) {
  return (
    <article className="group relative grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 border-t border-border/20 py-7 transition-colors duration-300 hover:bg-surface has-[[data-card-link]:focus-visible]:bg-surface has-[[data-card-link]:focus-visible]:outline-2 has-[[data-card-link]:focus-visible]:-outline-offset-2 has-[[data-card-link]:focus-visible]:outline-accent md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1fr)_auto] md:gap-x-6 md:px-4 lg:grid-cols-[4rem_minmax(0,1.1fr)_minmax(0,1fr)_10rem_auto] lg:py-8">
      <span className="type-label self-start pt-2 text-muted-foreground group-hover:text-accent">{project.number}</span>
      <span className="flex min-w-0 flex-col gap-2">
        <span className="type-subheading transition-transform duration-300 motion-safe:group-hover:translate-x-1">
          <CardTitleLink project={project} />
        </span>
        <span className="type-label text-muted-foreground">{project.category}</span>
        <ProjectStatusBadge status={project.status} className="text-foreground/80" />
      </span>
      <span className="col-span-2 col-start-2 row-start-2 flex max-w-md flex-col gap-3 md:col-span-1 md:col-start-3 md:row-start-1">
        <span className="type-meta text-muted-foreground">{project.summary}</span>
        <ProjectLinks project={project} />
      </span>
      <ProjectMedia
        project={project}
        sizes="10rem"
        compact
        className="hidden aspect-[16/10] w-full lg:block"
      />
      <ActionArrow direction="right" className="col-start-3 row-start-1 md:col-start-4 lg:col-start-5" />
    </article>
  );
}
