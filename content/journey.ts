import type { Checkpoint } from "./types";

/*
  JOURNEY: "The Roads That Shaped Me". Present → past.
  Copy below is from the brief. Dates (when) stay empty until Dinesh confirms them.
  size "detour" = small exploration node between major checkpoints.
*/
export const journey: Checkpoint[] = [
  { id: "syncfusion", size: "major", title: "Syncfusion", label: "Current chapter", description: "UX Designer, working on real products and solving design problems." },
  { id: "exploring-ai", size: "detour", title: "Exploring AI", description: "Experimenting with AI tools to design, ideate and build faster." },
  { id: "freelancing", size: "major", title: "Freelancing", description: "Independent design work and early experiences working on real problems." },
  { id: "exploring-ux", size: "major", title: "Exploring UX Design", description: "Learning design fundamentals, exploring Figma and discovering problem-solving through design." },
  { id: "illuminei", size: "major", title: "Illuminei", label: "First job", description: "Solar design on residential and commercial projects." },
  { id: "painting", size: "major", title: "Painting", label: "Creative side quest", description: "Exploring painting and visual art." },
  { id: "college", size: "major", title: "Mechanical Engineering", label: "College", description: "Anand Institute of Higher Technology." },
  { id: "school", size: "major", title: "School", description: "Early interests, curiosity and personal memories." },
  { id: "born", size: "major", title: "Born in Chennai", description: "The origin story." },
];
