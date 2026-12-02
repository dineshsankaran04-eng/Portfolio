import { Section } from "@/components/shared/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Placeholder } from "@/components/ui/Placeholder";
import { ContactLinks } from "@/components/shared/ContactLinks";
import { NameLettering } from "@/components/shared/name-lettering/NameLettering";

/*
  06 CLOSING: callback to the hero at dusk, contact form, links, and the DINESH name interaction as sign-off.
  STATUS: shell (R01). Static scene + form in R02, reverse parallax in R03.
*/
export function ClosingSection() {
  return (
    <Section id="contact" name="closing" theme="ink">
      <div className="content-max section-pad grid gap-10 lg:grid-cols-2">
        <div>
          <Eyebrow>Let&apos;s connect</Eyebrow>
          <h2 className="mt-4 text-display">Let&apos;s make something.</h2>
          <ContactLinks className="mt-8" />
        </div>
        <Placeholder label="Contact form" note="Name, email, message → sent to your inbox (R02)" className="min-h-72" />
      </div>
      {/* Sign-off: the same DINESH interaction as the hero */}
      <div className="content-max pb-16">
        <NameLettering tone="dark" id="closing-name" className="mx-auto max-w-4xl" />
      </div>
    </Section>
  );
}
