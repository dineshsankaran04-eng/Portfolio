import { Section } from "@/components/shared/Section";
import { Placeholder } from "@/components/ui/Placeholder";
import { site } from "@/content/site";
import "./hero.css";

/*
  01 HERO: Chennai Central + monuments, engraved clouds, waves, DINESH lettering.
  STATUS: shell (R01). Static art in R02, layered GSAP parallax in R03.
  Spec: docs/ANIMATION_SPECIFICATION.md §4.1–4.2
*/
export function HeroSection() {
  return (
    <Section id="hero" name="hero" theme="ink" grain={false}>
      <div className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-end">
        <Placeholder
          label="Hero artwork"
          note="Chennai Central, monuments, clouds and waves as separate parallax layers"
          className="absolute inset-4 rounded-none text-parchment-100"
        />
        <div className="content-max relative w-full pb-10">
          {/* The real, readable heading. The illustrated DINESH lettering will sit over it visually. */}
          <h1 className="font-display text-hero tracking-tight">
            {site.shortName.toUpperCase()}
            <span className="sr-only">
              {" "}
              ({site.fullName}), {site.role}
            </span>
          </h1>
          <p className="mt-3 text-body-lg text-fg-muted">{site.role}</p>
        </div>
      </div>
    </Section>
  );
}
