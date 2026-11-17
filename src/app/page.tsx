import { AboutSection } from "@/components/sections/about/about-section";
import { BackgroundSection } from "@/components/sections/background/background-section";
import { ContactSection } from "@/components/sections/contact/contact-section";
import { Hero } from "@/components/sections/hero/hero";
import { SelectedWork } from "@/components/sections/projects/selected-work";
import { SkillsSection } from "@/components/sections/skills/skills-section";

export default function HomePage() {
  return (
    <main id="content" className="flex-1">
      <Hero />
      <SelectedWork />
      <AboutSection />
      <SkillsSection />
      <BackgroundSection />
      <ContactSection />
    </main>
  );
}
