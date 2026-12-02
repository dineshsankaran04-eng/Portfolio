import { cn } from "./cn";

/*
  CARD: parchment surface with ink hairline + paper grain.
  data-surface="card" makes text inside switch to ink even when the card sits on crimson.
*/
export function Card({
  as: Tag = "div",
  className,
  children,
  grain = true,
}: {
  as?: "div" | "article" | "li" | "section";
  className?: string;
  children: React.ReactNode;
  grain?: boolean;
}) {
  return (
    <Tag
      data-surface="card"
      className={cn(
        "relative rounded-[var(--radius-card)] border border-line p-6 shadow-[0_10px_30px_-12px_rgb(16_21_43/0.35)]",
        grain && "paper-grain",
        className,
      )}
    >
      <div className="relative z-[2]">{children}</div>
    </Tag>
  );
}
