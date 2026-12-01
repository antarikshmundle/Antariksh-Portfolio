import Image from "next/image";
import { Status, type StatusTone } from "@/components/ui/status";
import type { Project, ProjectStatus } from "@/data/projects";
import { cn } from "@/lib/cn";
import { ProjectVisual } from "./project-visual";

const statusTones: Record<ProjectStatus["kind"], StatusTone> = {
  complete: "active",
  ongoing: "idle",
  partial: "offline",
};

/** A project's status in words, with the dot reinforcing it. */
export function ProjectStatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  return (
    <Status tone={statusTones[status.kind]} className={className}>
      {status.label}
    </Status>
  );
}

type ProjectMediaProps = {
  project: Project;
  /** Sizes hint for the screenshot, matched to the layout it sits in. */
  sizes: string;
  compact?: boolean;
  /** Above the fold on this page: load immediately (Next 16 replaces priority with this pattern). */
  eager?: boolean;
  className?: string;
};

/**
 * The project's picture: a genuine screenshot of the deployed app when one
 * exists, otherwise the conceptual diagram, which labels itself as a concept.
 */
export function ProjectMedia({ project, sizes, compact = false, eager = false, className }: ProjectMediaProps) {
  if (!project.cover) {
    return (
      <ProjectVisual
        type={project.visual.type}
        tone={project.visual.tone}
        number={project.number}
        compact={compact}
        className={className}
      />
    );
  }

  return (
    <div className={cn("relative overflow-hidden border border-border/20 bg-surface", className)}>
      <Image
        src={project.cover.image}
        alt={project.cover.alt}
        fill
        sizes={sizes}
        placeholder="blur"
        {...(eager ? { loading: "eager", fetchPriority: "high" } as const : {})}
        className="object-cover object-left-top"
      />
      {!compact && (
        <span className="type-label absolute bottom-3 left-3 bg-background/85 px-2 py-1 text-foreground/80">
          Screenshot
        </span>
      )}
    </div>
  );
}
