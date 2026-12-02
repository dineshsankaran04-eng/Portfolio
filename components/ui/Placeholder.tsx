import { cn } from "./cn";

/*
  PLACEHOLDER: a clearly-labelled, code-drawn stand-in for artwork that isn't ready yet.
  Shows the intended size and what will go there, so layout and motion can be built before the art arrives.
*/
export function Placeholder({ label, note, className }: { label: string; note?: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={cn(
        "engrave-hatch flex flex-col items-center justify-center gap-1 rounded-[var(--radius-card)] border-[1.5px] border-dashed border-current p-6 text-center text-fg-muted",
        className,
      )}
    >
      <span className="text-label font-semibold uppercase tracking-[0.12em]">{label}</span>
      {note && <span className="max-w-[32ch] text-sm opacity-80">{note}</span>}
    </div>
  );
}
