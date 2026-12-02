import { Section } from "@/components/shared/Section";
import { site } from "@/content/site";
import { HeroScene } from "./HeroScene";
import "./hero.css";

/*
  01 HERO: Chennai Central + Marina landmarks, clouds, waves and the interactive DINESH name.
  Scrolling walks the visitor into the station's arch, straight into Works (the concourse).
  STATUS: R03 version, built from Dinesh's layers. Spec: docs/ANIMATION_SPECIFICATION.md §4.1–4.2
*/
export function HeroSection() {
  return (
    <Section id="hero" name="hero" theme="ink" grain={false}>
      {/* The real, readable page heading for search engines and screen readers. The artwork is decorative. */}
      <h1 className="sr-only">
        {site.fullName}, {site.role}
      </h1>
      <HeroScene />
    </Section>
  );
}
