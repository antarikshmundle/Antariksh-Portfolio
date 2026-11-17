import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Grid } from "@/components/layout/grid";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { ActionArrow } from "@/components/ui/action-arrow";
import { Divider } from "@/components/ui/divider";
import { TechLabel } from "@/components/ui/tech-label";
import { socials } from "@/data/socials";
import { Moonrise } from "./moonrise";

/** Single source for every address here: the entries in socials.ts. */
const emailLink = socials.find((link) => link.id === "email");
const profiles = ["github", "linkedin"]
  .map((id) => socials.find((link) => link.id === id))
  .filter((link): link is (typeof socials)[number] & { href: string } => Boolean(link?.href));

function ProfileLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center justify-between gap-6 border-t border-border/20 py-5 outline-offset-4"
    >
      <span className="type-subheading transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-1.5">
        {children}
      </span>
      <ActionArrow direction="up-right" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export function ContactSection() {
  return (
    <Section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden pb-16 md:pb-20">
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_top,black_10%,transparent)]" />
      <Container className="relative">
        <Divider
          weight="strong"
          label={
            <span className="inline-flex items-center gap-3">
              <TechLabel index="05" className="text-accent">
                Contact
              </TechLabel>
              <span lang="ja" aria-hidden="true" className="text-xs tracking-[0.35em] text-muted-foreground">
                連絡
              </span>
            </span>
          }
        />

        <div className="relative">
          {/* Only where the heading leaves the right-hand space free */}
          <Moonrise className="absolute top-6 right-0 hidden w-[clamp(15rem,22vw,21rem)] xl:block" />
          <Reveal className="relative mt-12 md:mt-16">
            <h2 id="contact-title" className="type-display max-w-[14ch] text-balance lg:text-[clamp(4rem,7.4vw,7.75rem)]">
              The fastest way to reach me is <em className="text-accent">email.</em>
            </h2>
          </Reveal>
        </div>

        <Grid className="mt-12 gap-y-12 md:mt-16 lg:items-end">
          <Reveal className="md:col-span-6 lg:col-span-7">
            <p className="type-body-lg max-w-md text-muted-foreground">
              Questions about a project, an opportunity or something you&apos;d like to build — write
              to me directly. My code is on GitHub, and LinkedIn has the rest.
            </p>
            {emailLink?.href && (
              <a
                href={emailLink.href}
                className="group mt-8 inline-flex max-w-full items-center gap-4 border-b border-border/40 pb-3 transition-colors duration-300 hover:border-accent"
              >
                <span className="font-display text-[clamp(1.25rem,3.2vw,2.75rem)] font-medium tracking-[-0.03em] break-all transition-colors duration-300 group-hover:text-accent">
                  {emailLink.display ?? "Email me"}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-6 shrink-0 text-accent transition-transform duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1 md:size-8"
                  strokeWidth={1.5}
                />
              </a>
            )}
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-6 lg:col-span-4 lg:col-start-9">
            <ul className="border-b border-border/20">
              {profiles.map((link) => (
                <li key={link.id}>
                  <ProfileLink href={link.href}>{link.label}</ProfileLink>
                </li>
              ))}
            </ul>
          </Reveal>
        </Grid>
      </Container>
    </Section>
  );
}
