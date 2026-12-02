import { Section } from "@/components/shared/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Placeholder } from "@/components/ui/Placeholder";

/*
  04 MUSEUM OF EXPLORATION: stacked framed cards; hover/focus a card → it lifts and its info appears to the right.
  STATUS: shell (R01). Built in R03 from content/explorations.ts.
*/
export function ExplorationsSection() {
  return (
    <Section id="explorations" name="explorations" theme="crimson" className="!bg-crimson-700">
      <div className="content-max section-pad">
        <Eyebrow>Explorations</Eyebrow>
        <h2 className="mt-4 text-display">Museum of Exploration.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-[1fr_0.8fr]">
          <Placeholder label="Card stack" note="Framed exhibit cards in a loose stack" className="h-80" />
          <Placeholder label="Info panel" note="Appears on hover, focus or tap" className="h-80" />
        </div>
      </div>
    </Section>
  );
}
