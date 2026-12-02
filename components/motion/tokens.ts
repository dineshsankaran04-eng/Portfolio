/*
  MOTION TOKENS: shared timing & springs (mirrors the CSS tokens in app/globals.css).
  See docs/ANIMATION_SPECIFICATION.md §3. Tune values here, not inside components.
*/
export const ease = {
  print: [0.22, 1, 0.36, 1] as const, // default ease-out for reveals
  ink: [0.65, 0, 0.35, 1] as const, // in-out for crossfades
};

export const duration = { fast: 0.15, base: 0.3, slow: 0.6 };

export const spring = {
  card: { type: "spring", stiffness: 260, damping: 26, mass: 1 } as const, // weighty, minimal bounce
  tilt: { type: "spring", stiffness: 150, damping: 18 } as const,
};
