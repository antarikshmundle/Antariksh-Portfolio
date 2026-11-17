import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Grid } from "@/components/layout/grid";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { routes } from "@/data/site";

export function AboutSection() {
  return (
    <Section id="about" aria-labelledby="about-title" className="bg-surface">
      <Container>
        <SectionHeading
          id="about-title"
          index="02"
          label="About"
          kanji="紹介"
          title={
            <>
              I like taking ideas beyond <em>the model.</em>
            </>
          }
        />

        <Grid className="mt-14 gap-y-10 md:mt-20 lg:items-end">
          <Reveal className="md:col-span-6 lg:col-span-7">
            <p className="type-subheading text-balance lg:text-[1.875rem] lg:leading-[1.25]">
              I&apos;m an AI and Data Science student interested in building software around data
              and machine learning. My projects have taken me from model development to web
              applications, APIs and hardware prototypes.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-6 lg:col-span-4 lg:col-start-9">
            <ButtonLink
              href={routes.about}
              variant="secondary"
              icon={<ArrowRight className="size-4" strokeWidth={1.75} />}
            >
              More about me
            </ButtonLink>
          </Reveal>
        </Grid>
      </Container>
    </Section>
  );
}
