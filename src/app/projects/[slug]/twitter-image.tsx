import { getProject, projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { renderPortfolioCard } from "@/lib/og/portfolio-card";

// Config is declared here (not imported) so Next can read it statically.
export const alt = "Project case study by Antariksh Mundle";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

/** Twitter card for one project — the same card as opengraph-image. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) return renderPortfolioCard();

  return renderPortfolioCard({
    eyebrow: `Project ${project.number}`,
    title: project.title,
    subtitle: project.kicker ?? project.category,
    line: `Status: ${project.status.label}`,
    footer: `${siteConfig.name} · ${siteConfig.role}`,
  });
}
