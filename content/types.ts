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

export type Project = {
  slug: string; // becomes the URL: /projects/<slug>
  title: string;
  category: string;
  tagline: string;
  role: string;
  year?: string; // optional: never invented
  cover?: Img;
  cardImage?: Img;
  isConceptual: boolean; // true → outcomes are "intended", never "results"
  nda?: boolean;
  order: number;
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
