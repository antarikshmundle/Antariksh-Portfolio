import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { routes } from "@/data/site";
import { FeaturedProject, ProjectIndexRow } from "./project-item";

const countWords = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight"];
const capitalise = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

/**
 * Featured projects (documented write-ups) get the full case-study card;
 * the rest form a compact index. Order follows projects.ts.
 */
export function SelectedWork() {
  const featured = projects.filter((project) => project.featured);
  const more = projects.filter((project) => !project.featured);

  return (
    <Section id="work" aria-labelledby="work-title">
      <Container>
        <SectionHeading
          id="work-title"
          index="01"
          label="Projects"
          kanji="作品"
          title={
            <>
              What I&apos;ve <em>built.</em>
            </>
          }
          intro={`${capitalise(countWords[featured.length] ?? String(featured.length))} projects written up in full — architecture, trade-offs and results — and ${countWords[more.length] ?? more.length} smaller ones, each marked with where it stands.`}
        />

        <ol className="mt-16 flex flex-col gap-24 md:mt-20 lg:mt-28 lg:gap-36">
          {featured.map((project, i) => (
            <li key={project.slug}>
              <Reveal>
                <FeaturedProject project={project} reverse={i % 2 === 1} />
              </Reveal>
            </li>
          ))}
        </ol>

        {more.length > 0 && (
          <div className="mt-24 lg:mt-36">
            <h3 className="type-subheading pb-6">Smaller projects</h3>
            <ol className="border-b border-border/20">
              {more.map((project, i) => (
                <li key={project.slug}>
                  <Reveal delay={i * 0.06}>
                    <ProjectIndexRow project={project} />
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        )}

        <Reveal className="mt-12 md:mt-16">
          <ButtonLink href={routes.projects} variant="secondary" icon={<ArrowRight className="size-4" strokeWidth={1.75} />}>
            View all projects
          </ButtonLink>
        </Reveal>
      </Container>
    </Section>
  );
}
