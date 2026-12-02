import { Section } from "@/components/shared/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Card } from "@/components/ui/Card";
import { interests } from "@/content/interests";

/*
  BEYOND DESIGN: "A Few Things Outside the Pixels". Tilted photo cards.
  STATUS: shell (R01). Photos, tilt and hover in R04.
*/
const tilts = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2"];

export function BeyondSection() {
  return (
    <Section id="interests" name="beyond" theme="crimson">
      <div className="content-max section-pad">
        <Eyebrow>Beyond design</Eyebrow>
        <h2 className="mt-4 max-w-[14ch] text-display">A Few Things Outside the Pixels.</h2>
        <ul className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5">
          {interests.map((i, n) => (
            <li key={i.id} className={tilts[n % tilts.length]}>
              <Card className="h-full">
                <div className="engrave-hatch aspect-square rounded-lg border border-line" aria-hidden />
                <h3 className="mt-4 text-h3">{i.title}</h3>
                <p className="mt-1 text-sm text-fg-muted">{i.lines}</p>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
