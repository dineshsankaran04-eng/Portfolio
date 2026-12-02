import { cn } from "./cn";

/* CHIP: small parchment tile with an icon above a label (interest indicators) */
export function Chip({ icon, children, className }: { icon?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <span
      data-surface="card"
      className={cn(
        "inline-flex min-w-20 flex-col items-center gap-1.5 rounded-[var(--radius-chip)] border border-line px-3 py-2.5 text-[0.8rem] font-semibold shadow-[0_1px_0_var(--line)]",
        className,
      )}
    >
      {icon && <span aria-hidden className="text-fg">{icon}</span>}
      {children}
    </span>
  );
}
