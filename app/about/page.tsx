import type { Metadata } from "next";
import { AboutIntro } from "@/components/shared/AboutIntro";
import { JourneySection } from "@/components/about/journey/JourneySection";
import { BeyondSection } from "@/components/about/beyond/BeyondSection";
import { AboutContact } from "@/components/about/contact/AboutContact";

export const metadata: Metadata = {
  title: "About",
  description: "The roads that shaped Dinesh: from mechanical engineering and solar design to UX at Syncfusion.",
};

/* ABOUT PAGE: intro → journey → beyond design → contact (as the board mock). */
export default function AboutPage() {
  return (
    <>
      <AboutIntro variant="page" />
      <JourneySection />
      <BeyondSection />
      <AboutContact />
    </>
  );
}
