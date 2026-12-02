/*
  DINESH NAME LETTERS: what each letter reveals on hover/tap.
  "line" values are DRAFTS. Rewrite them in your own voice.
  Colours come from the name-accent tokens in app/globals.css.
*/
export type NameIcon = "headphones" | "coffee" | "laptop" | "bulb" | "camera" | "mountain";

export const nameLetters: { char: string; theme: string; line: string; color: string; icon: NameIcon }[] = [
  { char: "D", theme: "Music", line: "Always has headphones on.", color: "var(--color-name-d)", icon: "headphones" },
  { char: "I", theme: "Coffee", line: "Runs on coffee.", color: "var(--color-name-i)", icon: "coffee" },
  { char: "N", theme: "Building", line: "Designs it, then builds it.", color: "var(--color-name-n)", icon: "laptop" },
  { char: "E", theme: "Ideas", line: "Always one more idea.", color: "var(--color-name-e)", icon: "bulb" },
  { char: "S", theme: "Photography", line: "Notices the small details.", color: "var(--color-name-s)", icon: "camera" },
  { char: "H", theme: "Adventure", line: "Up for the next climb.", color: "var(--color-name-h)", icon: "mountain" },
];
