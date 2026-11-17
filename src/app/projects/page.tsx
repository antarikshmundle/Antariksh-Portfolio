import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Grid } from "@/components/layout/grid";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { Divider } from "@/components/ui/divider";
import { TechLabel } from "@/components/ui/tech-label";
import { ProjectCard } from "@/components/sections/projects/project-item";
import { deploymentsCheckedOn, projects } from "@/data/projects";
import { routes, siteConfig } from "@/data/site";

const description = `Every project by ${siteConfig.name}: case studies of a campus navigator, a farm advisory app and a department forum website, plus smaller builds, each with its status.`;
const card = { width: 1200, height: 630, alt: `${siteConfig.name} — ${siteConfig.role}` };

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: routes.projects },
  // Metadata merges shallowly, so the root's file-based cards are referenced explicitly.
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `Projects — ${siteConfig.name}`,
    description,
    url: routes.projects,
    images: [{ url: "/opengraph-image", type: "image/png", ...card }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects — ${siteConfig.name}`,
    description,
    images: [{ url: "/twitter-image", ...card }],
  },
};

function GroupHeading({ id, index, label, title }: { id: string; index: string; label: string; title: string }) {
  return (
    <>
      <Divider weight="strong" label={<TechLabel index={index} className="text-accent">{label}</TechLabel>} />
      <h2 id={id} className="type-section mt-10 md:mt-12">
        {title}
      </h2>
    </>
  );
}

export default function ProjectsPage() {
  const featured = projects.filter((project) => project.featured);
  const more = projects.filter((project) => !project.featured);

  return (
    <main id="content" className="flex-1">
      <header className="relative overflow-hidden">
        <div aria-hidden className="bg-grid grid-fade absolute inset-0" />
        <Container className="relative">
          <Grid className="gap-y-8 pt-16 pb-12 md:pt-24 md:pb-16 lg:items-end lg:pt-28">
            <div className="md:col-span-6 lg:col-span-8">
              <TechLabel tone="marked" className="enter text-accent">
                Projects · {siteConfig.name}
              </TechLabel>
              <h1 className="enter type-display mt-6 max-w-[12ch] text-balance [--enter-delay:0.08s]">
                Everything I&apos;ve <em>built.</em>
              </h1>
            </div>
            <p className="enter type-body-lg text-muted-foreground md:col-span-5 lg:col-span-4 lg:pb-3 [--enter-delay:0.16s]">
              Each card opens the project&apos;s own page. Live demo and source links appear only
              where a deployment was checked ({deploymentsCheckedOn}) or the code is safe to share.
            </p>
          </Grid>
        </Container>
      </header>

      <Section aria-labelledby="featured-title" className="pt-0">
        <Container>
          <GroupHeading id="featured-title" index="01" label="Case studies" title="Written up in full" />
          <ul className="mt-10 grid gap-gutter md:mt-14 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project, i) => (
              <li key={project.slug}>
                <Reveal delay={i * 0.06} className="h-full">
                  <ProjectCard project={project} eager={i === 0} />
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {more.length > 0 && (
        <Section aria-labelledby="more-title">
          <Container>
            <GroupHeading id="more-title" index="02" label="Smaller projects" title="Prototypes, experiments and work in progress" />
            <ul className="mt-10 grid gap-gutter md:mt-14 md:grid-cols-2">
              {more.map((project, i) => (
                <li key={project.slug}>
                  <Reveal delay={(i % 2) * 0.06} className="h-full">
                    <ProjectCard project={project} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}
    </main>
  );
}
