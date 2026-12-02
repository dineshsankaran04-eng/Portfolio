import type { CardSymbol as Symbol } from "@/content/types";

/*
  CARD SYMBOL: each product's "suit" for the playing-card corners (like ♠ ♥, but made for the product).
  coin  = a DecaCoin (Decathlon gamification)
  block = the Block mark: a square with a bite out of one corner
  Add a new symbol here, then use its name in content/projects.ts.
*/
export function CardSymbol({ symbol, className }: { symbol: Symbol; className?: string }) {
  if (symbol === "coin")
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden>
        <circle cx="12" cy="12" r="10" fill="currentColor" />
        <circle cx="12" cy="12" r="7.2" fill="none" stroke="var(--color-parchment-50)" strokeWidth="1.2" strokeDasharray="1.6 1.4" />
        <path d="M9.4 8h2.4a4 4 0 0 1 0 8H9.4z" fill="none" stroke="var(--color-parchment-50)" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M3 3h18v11l-7 7H3z" fill="currentColor" />
      <path d="M14 21v-7h7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}
