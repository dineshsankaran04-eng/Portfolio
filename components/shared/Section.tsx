import { cn } from "@/components/ui/cn";

/*
  SECTION: the wrapper every page section uses. It gives each section:
   - its own id (for navigation links like /#works)
   - its own theme (parchment | crimson | ink)
   - a data-section name, so its styles and animations stay scoped to it.
  Sections never reach into each other. See docs/COMPONENT_ARCHITECTURE.md §6.
*/
export type Theme = "parchment" | "crimson" | "ink";

export function Section({
  id,
  name,
  theme = "parchment",
  className,
  children,
  label,
  grain = true,
}: {
  id?: string;
  name: string;
  theme?: Theme;
  className?: string;
  children: React.ReactNode;
  label?: string; // accessible name for the region, if the visible heading isn't enough
  grain?: boolean;
}) {
  return (
    <section
      id={id}
      data-section={name}
      data-theme={theme}
      aria-label={label}
      className={cn("relative scroll-mt-20 overflow-clip", grain && "paper-grain", className)}
    >
      <div className="relative z-[2]">{children}</div>
    </section>
  );
}
