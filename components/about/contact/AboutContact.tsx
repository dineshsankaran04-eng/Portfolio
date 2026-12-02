import { Section } from "@/components/shared/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ContactLinks } from "@/components/shared/ContactLinks";

/*
  ABOUT CONTACT: "Let's Make Something." with the vintage post box.
  STATUS: shell (R01). Post box art + layout in R04.
*/
export function AboutContact() {
  return (
    <Section id="contact" name="about-contact" theme="crimson" className="!bg-crimson-900">
      <div className="content-max section-pad">
        <Eyebrow>Let&apos;s connect</Eyebrow>
        <h2 className="mt-4 text-display">Let&apos;s Make Something.</h2>
        <p className="mt-4 reading-width text-body-lg text-fg-muted">
          Have an idea, want to collaborate, or just want to talk about design, products, music or movies? My inbox is always open.
        </p>
        <ContactLinks className="mt-8" />
      </div>
    </Section>
  );
}
