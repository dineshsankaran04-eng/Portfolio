import { Section } from "@/components/shared/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Placeholder } from "@/components/ui/Placeholder";
import "./works.css";

/*
  02 WORKS: the station concourse. The hero ends inside the concourse, fading into this section's crimson.
  Top: split-flap departures board = scrollable list of works (code-drawn).
  Bottom: a hand holding project cards styled as train tickets.
  STATUS: shell (R01). Board + tickets with click/arrows in R02, drag physics in R03.
*/
export function WorksSection() {
  return (
    <Section id="works" name="works" theme="crimson">
      <div className="content-max section-pad relative">
        <Eyebrow>Selected works</Eyebrow>
        <h2 className="mt-4 text-display">Departures.</h2>
        <div className="mt-10 grid gap-6">
          <Placeholder label="Departures board" note="Split-flap list of works. Selecting one changes the featured project." className="h-64" />
          <Placeholder label="Hand of ticket cards" note="Fan of project tickets with drag, arrows and keyboard" className="h-72" />
        </div>
      </div>
    </Section>
  );
}
