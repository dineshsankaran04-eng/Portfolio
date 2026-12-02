import { Section } from "@/components/shared/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Chip } from "@/components/ui/Chip";
import { Button, ArrowUpRight, ArrowDown } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";
import { isPreview, site } from "@/content/site";

/*
  ABOUT INTRO: shared by the homepage preview (05) AND the About page intro, so both always match.
  variant "preview" shows the "Know more about me" button; "page" hides it.
  STATUS: first pass (R01). Photo + final copy in R02.
*/
const chips = ["UX Design", "Product", "Indie Build", "Cinema", "Music"];

export function AboutIntro({ variant = "preview" }: { variant?: "preview" | "page" }) {
  return (
    <Section id="about" name="about-intro" theme="crimson">
      <div className="content-max section-pad">
        <div data-surface="card" className="paper-grain relative grid overflow-hidden rounded-[var(--radius-card)] border border-line lg:grid-cols-[1fr_1.1fr]">
          <div className="relative z-[2] p-6 lg:p-10">
            <p className="font-display text-display font-bold tracking-tight text-crimson-800">
              {site.shortName.toUpperCase()}
              <span className="text-crimson-600">.</span>
            </p>
            <Placeholder label="Your photo" note="Seated with laptop, background removed" className="mt-6 aspect-[4/3]" />
          </div>
          <div className="relative z-[2] flex flex-col justify-center gap-6 p-6 lg:p-10">
            <Eyebrow>About me</Eyebrow>
            <h2 className="text-h2">
              A UX Designer &amp; <em className="text-accent">Product Builder.</em>
            </h2>
            <p className="reading-width text-body-lg text-fg-muted">
              I design digital experiences that are simple, useful and human. Currently, I&apos;m a UX Designer at{" "}
              <strong className="text-fg">{site.employer}</strong>, exploring the intersection of design, products and independent building.
            </p>
            <ul className="flex flex-wrap gap-2" aria-label="Interests">
              {chips.map((c) => (
                <li key={c}>
                  <Chip>{c}</Chip>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              {variant === "preview" && !isPreview && (
                <Button href="/about" icon={<ArrowUpRight />}>
                  Know more about me
                </Button>
              )}
              <Button href={site.resume} variant="secondary" icon={<ArrowDown />}>
                Download resume
              </Button>
            </div>
            <p className="text-sm text-fg-muted">
              {site.location} · UX Designer @ {site.employer}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
