import { Section } from "@/components/shared/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import Image from "next/image";
import { Placeholder } from "@/components/ui/Placeholder";
import concourse from "@/assets/illustrations/works/concourse.webp";
import "./works.css";

/*
  02 WORKS: the station concourse.
  Top: split-flap departures board = scrollable list of works (code-drawn).
  Bottom: a hand holding project cards styled as train tickets.
  STATUS: shell (R01). Board + tickets with click/arrows in R02, drag physics in R03.
*/
export function WorksSection() {
  return (
    <Section id="works" name="works" theme="crimson">
      {/* The concourse the hero zooms into, so the hand-off is seamless */}
      <div className="works-concourse" aria-hidden>
        <Image src={concourse} alt="" fill quality={75} sizes="100vw" className="object-cover" />
      </div>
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
