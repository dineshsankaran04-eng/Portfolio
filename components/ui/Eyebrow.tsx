import { cn } from "./cn";

/* EYEBROW: small uppercase label above a heading, with a rule line after it ("ABOUT ME ———") */
export function Eyebrow({ children, rule = true, className }: { children: React.ReactNode; rule?: boolean; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 text-label font-semibold uppercase tracking-[0.12em] text-accent", className)}>
      <span>{children}</span>
      {rule && <span aria-hidden className="h-px max-w-24 flex-1 bg-current opacity-60" />}
    </p>
  );
}
