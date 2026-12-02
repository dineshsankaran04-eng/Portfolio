import { Section } from "@/components/shared/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { projects } from "@/content/projects";
import { caseStudies } from "@/content/case-studies";
import { WorksDesk } from "./WorksDesk";
import "./works.css";

/*
  02 WORKS: the wooden desk (chosen 2 Dec, replaces the station concourse).
  A hand holds the projects as playing cards; the selected project's print lies on the desk in front of it.
  Content comes from content/projects.ts + content/case-studies.ts: add a project there, and it appears here.
  STATUS: R02 layout + click/arrows/keys, with the R03 drag + tilt already in. Hand + desk art are code-drawn stand-ins.
*/
export function WorksSection() {
  const ordered = [...projects].sort((a, b) => a.order - b.order);
  const shortMinutes = Object.fromEntries(caseStudies.map((c) => [c.slug, c.readMinutes.short]));
  return (
    <Section id="works" name="works" theme="crimson">
      <div className="content-max py-[clamp(3rem,7vw,6rem)]">
        <Eyebrow>Selected works</Eyebrow>
        <h2 className="mt-4 text-display">Pick a card.</h2>
        <p className="mt-3 max-w-[48ch] text-body-lg text-fg-muted">
          Each card is a project. Choose one to see it on the desk, or tap the raised card to open the full story.
        </p>
        <div className="mt-8 md:mt-12">
          <WorksDesk projects={ordered} shortMinutes={shortMinutes} />
        </div>
      </div>
    </Section>
  );
}
