import type { Project } from "./types";

/*
  PROJECTS: add one object per entry. Order in this list = order on the site
  (unless the type has an "order" field). See docs/CONTENT_AND_ASSET_CHECKLIST.md.

  Images are crops of Dinesh's Behance case studies (originals in the project's portfolio-plan/works-sources).
  Swap them for 2× Figma exports when ready: same path, same name, update width/height.
*/
const img = (path: string, width: number, height: number, alt: string) => ({ src: `/images/projects/${path}`, width, height, alt });

export const projects: Project[] = [
  {
    slug: "decathlon-gamification",
    title: "Decathlon gamification",
    category: "Retail app · Gamification",
    tagline: "Bringing Decathlon's in-store energy into its app.",
    summary:
      "People loved Decathlon's runs and stores, but the app felt purely transactional. I designed DecaHub: running challenges that earn DecaCoins, three membership tiers with rising rewards, and a reset every quarter to keep people coming back.",
    role: "UX/UI designer · solo, self-initiated",
    cover: img(
      "decathlon-gamification/cover.webp",
      1814,
      625,
      "Campaign banner: a runner holding the Decathlon app, with DecaCoins and the three reward club cards around him.",
    ),
    cardImage: img("decathlon-gamification/card.webp", 480, 610, "A runner mid-stride holding the app's run tracker."),
    illustration: img(
      "decathlon-gamification/illustration.webp",
      1355,
      1001,
      "Illustration: a runner sprints along a red track around a giant phone showing a progress bar, collecting crown coins, next to a three-step podium with a trophy.",
    ),
    symbol: "coin",
    cardColor: "#4a1d96",
    isConceptual: true,
    order: 1,
  },
  {
    slug: "block",
    title: "Block",
    category: "Fitness · Booking app",
    tagline: "Work out anywhere, anytime. No strings attached.",
    summary:
      "People with irregular schedules or frequent travel pay for gym memberships they barely use. Block lets them find a nearby gym, see live availability and price, and book one session at a time, with no subscription.",
    role: "UX/UI designer · solo, self-initiated",
    cover: img("block/cover.webp", 801, 435, "The Block wordmark behind three phones: gym search, splash screen and a gym listing."),
    cardImage: img("block/card.webp", 400, 275, "Three Block app screens: search, splash and a gym listing."),
    illustration: img(
      "block/illustration.webp",
      1484,
      1017,
      "Illustration: a traveller with a gym bag walks through a tiny city block of open gym rooms marked with map pins, past a phone showing time slots and a subscription torn into single tickets.",
    ),
    symbol: "block",
    cardColor: "#14121c",
    isConceptual: true,
    order: 2,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
