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
      {/* Reserved space: at least one full screen, so the hero lands on a real "room" while Works is designed */}
      <div className="works-room content-max section-pad relative flex min-h-[100svh] flex-col">
        <Eyebrow>Selected works</Eyebrow>
        <h2 className="mt-4 text-display">Departures.</h2>
        <div className="mt-10 grid flex-1 grid-rows-[minmax(14rem,2fr)_minmax(16rem,3fr)] gap-6">
          <Placeholder label="Departures board" note="Split-flap list of works. Selecting one changes the featured project." className="h-full" />
          <Placeholder label="Hand of ticket cards" note="Fan of project tickets with drag, arrows and keyboard. This section is designed next." className="h-full" />
        </div>
      </div>
    </Section>
  );
}
