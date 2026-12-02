import { Section } from "@/components/shared/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Placeholder } from "@/components/ui/Placeholder";
import { journey } from "@/content/journey";
import { cn } from "@/components/ui/cn";

/*
  JOURNEY: "The Roads That Shaped Me". Sticky image left, timeline right (present → past).
  STATUS: static shell (R01). Sticky image, scroll-based active state and mobile version in R04.
*/
export function JourneySection() {
  return (
    <Section id="journey" name="journey" theme="parchment">
      <div className="content-max section-pad grid gap-10 lg:grid-cols-2">
        <div>
          <Eyebrow>The journey</Eyebrow>
          <h2 className="mt-4 text-display">
            The Roads That <em className="text-accent">Shaped Me.</em>
          </h2>
          <Placeholder label="Checkpoint image" note="Changes with the active checkpoint" className="mt-8 aspect-[4/3] lg:sticky lg:top-24" />
        </div>
        <ol className="relative border-l-2 border-crimson-600 pl-6">
          {journey.map((c) => (
            <li key={c.id} className={cn("relative pb-6", c.size === "detour" && "pl-4 text-sm")}>
              <span
                aria-hidden
                className={cn(
                  "absolute top-1.5 rounded-full bg-crimson-600",
                  c.size === "major" ? "-left-[33px] size-4" : "-left-[29px] size-2",
                )}
              />
              <h3 className={cn("font-display", c.size === "major" ? "text-h3" : "text-body-lg")}>
                {c.title}
                {c.label && <span className="ml-2 font-sans text-label font-semibold uppercase tracking-[0.12em] text-accent">{c.label}</span>}
              </h3>
              <p className="text-fg-muted">{c.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
