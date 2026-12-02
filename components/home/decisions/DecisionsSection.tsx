import { Section } from "@/components/shared/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Card } from "@/components/ui/Card";
import { decisions } from "@/content/decisions";

/*
  03 DECISIONS: standout design decisions ("WHY I DID THIS"), crimson with parchment cards.
  STATUS: shell (R01). Layout proposed + built in R02, reveals in R03.
*/
export function DecisionsSection() {
  return (
    <Section id="decisions" name="decisions" theme="crimson">
      <div className="content-max section-pad">
        <Eyebrow>Decisions</Eyebrow>
        <h2 className="mt-4 max-w-[16ch] text-display">The calls that shaped the work.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {decisions.length === 0 &&
            [1, 2].map((n) => (
              <Card key={n} as="article">
                <p className="text-label font-semibold uppercase tracking-[0.12em] text-accent">Why I did this</p>
                <h3 className="mt-3 text-h3">Decision headline {n}</h3>
                <p className="mt-2 text-fg-muted">Problem and reasoning in ~60–90 words, with a real screenshot.</p>
              </Card>
            ))}
        </div>
      </div>
    </Section>
  );
}
