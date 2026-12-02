import { HeroSection } from "@/components/home/hero/HeroSection";
import { WorksSection } from "@/components/home/works/WorksSection";
import { DecisionsSection } from "@/components/home/decisions/DecisionsSection";
import { ExplorationsSection } from "@/components/home/explorations/ExplorationsSection";
import { AboutIntro } from "@/components/shared/AboutIntro";
import { ClosingSection } from "@/components/home/closing/ClosingSection";

/*
  HOMEPAGE: just stacks the six sections in order.
  Each section is self-contained: reorder, remove or rebuild one without touching the others.
*/
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WorksSection />
      <DecisionsSection />
      <ExplorationsSection />
      <AboutIntro variant="preview" />
      <ClosingSection />
    </>
  );
}
