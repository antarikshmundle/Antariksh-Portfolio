import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { TagList } from "@/components/ui/tag-list";
import { TechLabel } from "@/components/ui/tech-label";
import { backgroundRecord, coursework } from "@/data/background";

/** Education, clubs, competitions and certifications, itemised. */
export function BackgroundSection() {
  return (
    <Section id="background" aria-labelledby="background-title" className="bg-surface">
      <Container>
        <SectionHeading
          id="background-title"
          index="04"
          label="Background"
          kanji="経歴"
          title={
            <>
              Education, clubs and <em>competitions.</em>
            </>
          }
        />

        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-20 md:gap-x-gutter lg:grid-cols-3">
          {backgroundRecord.map((group, i) => (
            <Reveal key={group.label} delay={(i % 3) * 0.06} className="border-t border-border/40 pt-5">
              <h3>
                <TechLabel>{group.label}</TechLabel>
              </h3>
              <ul className="mt-4">
                {group.entries.map((entry) => (
                  <li
                    key={`${entry.title}-${entry.detail ?? ""}`}
                    className="flex flex-col gap-0.5 border-b border-border/15 py-3 last:border-b-0"
                  >
                    <span className="type-meta font-medium text-foreground">{entry.title}</span>
                    {entry.detail && <span className="type-meta text-muted-foreground">{entry.detail}</span>}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}

          <Reveal className="col-span-2 border-t border-border/40 pt-5 lg:col-span-1">
            <h3>
              <TechLabel>Relevant coursework</TechLabel>
            </h3>
            <TagList className="mt-4" label="Relevant coursework" items={coursework} />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
