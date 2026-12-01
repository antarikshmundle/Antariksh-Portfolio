import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/sections/case-study/case-study";
import { getProject, getProjectHref, projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

/** Only slugs present in projects.ts exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  // The root layout's title template appends " — Antariksh Mundle". The share
  // images come from this segment's own opengraph-image and twitter-image files.
  const shareTitle = `${project.title} — ${siteConfig.name}`;

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: getProjectHref(project.slug) },
    openGraph: {
      type: "article",
      siteName: siteConfig.name,
      title: shareTitle,
      description: project.summary,
      url: getProjectHref(project.slug),
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main id="content" className="flex-1">
      <CaseStudy project={project} />
    </main>
  );
}
