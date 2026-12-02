/*
  CONTENT SHAPES: the "fields" every piece of content must have.
  TypeScript checks each entry, so a project missing its slug or image fails before going live.
  See docs/COMPONENT_ARCHITECTURE.md §3.
*/

export type Img = {
  src: string; // path under /public, e.g. "/images/projects/foo/cover.avif"
  alt: string; // describe what the image shows; "" only for pure decoration
  width: number;
  height: number;
};

export type CardSymbol = "coin" | "block"; // the product's "suit", drawn in code (components/home/works/CardSymbol.tsx)

export type Project = {
  slug: string; // becomes the URL: /projects/<slug>
  title: string;
  category: string;
  tagline: string;
  summary: string; // 2–3 lines on the desk thumbnail: the problem and what changed
  role: string;
  year?: string; // optional: never invented
  cover?: Img; // the picture on the desk thumbnail (used until the illustration exists)
  illustration?: Img; // transparent isometric illustration for the desk thumbnail (see docs/WORKS_ILLUSTRATION_PROMPTS.md)
  cardImage?: Img; // the picture in the middle of the playing card
  symbol: CardSymbol; // corner "suit" of the playing card
  cardColor: string; // the card's border + band colour, taken from the product's own branding
  isConceptual: boolean; // true → outcomes are "intended", never "results"
  nda?: boolean;
  order: number;
};

/* CASE STUDY: one long version + one short "conscious version". Each is a list of blocks. */
export type CaseBlock = {
  heading?: string;
  body?: string[]; // paragraphs; **bold** is supported
  list?: string[];
  image?: Img;
  quote?: string;
};

export type CaseStudy = {
  slug: string; // must match a project slug
  readMinutes: { full: number; short: number };
  full: CaseBlock[];
  short: CaseBlock[];
};

export type Decision = {
  id: string;
  projectSlug: string;
  headline: string;
  problem: string;
  reasoning: string;
  image?: Img;
  outcome?: { text: string; kind: "measured" | "intended" };
};

export type ExplorationKind =
  | "experiment"
  | "prototype"
  | "creative-code"
  | "ai"
  | "motion"
  | "design"
  | "build";

export type Exploration = {
  id: string;
  title: string;
  kind: ExplorationKind;
  blurb: string;
  thumb?: Img;
  link?: { href: string; label: string };
  date?: string;
};

export type Checkpoint = {
  id: string;
  size: "major" | "detour";
  title: string;
  label?: string;
  description: string;
  when?: string; // left empty until Dinesh confirms
  image?: Img;
};

export type Interest = {
  id: string;
  title: string;
  lines: string;
  image?: Img;
};
