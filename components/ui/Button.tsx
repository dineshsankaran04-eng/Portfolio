import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

/*
  BUTTON: variants primary | secondary | ghost.
  Pass href to render a link (internal or external), otherwise it's a <button>.
  Colours come from the section's theme, so the same button works on parchment, crimson and ink.
*/
type Variant = "primary" | "secondary" | "ghost";

const base =
  "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-[0.95rem] font-semibold transition-[background-color,color,border-color,transform] duration-150 ease-[var(--ease-print)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-fg hover:brightness-110",
  secondary: "border-[1.5px] border-fg text-fg hover:bg-fg hover:text-surface",
  ghost: "px-3 text-fg underline-offset-4 hover:underline",
};

type Props = {
  variant?: Variant;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
} & (
  | ({ href: string } & Omit<ComponentProps<typeof Link>, "href" | "className">)
  | ({ href?: undefined } & Omit<ComponentProps<"button">, "className">)
);

export function Button({ variant = "primary", icon, className, children, ...rest }: Props) {
  const classes = cn(base, variants[variant], className);
  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <span aria-hidden className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          {icon}
        </span>
      )}
    </>
  );
  if ("href" in rest && rest.href !== undefined) {
    const { href, ...linkProps } = rest;
    const external = /^https?:|^mailto:/.test(href) || href.endsWith(".pdf") || /\.html(\?|#|$)/.test(href); // .html = preview file links
    return external ? (
      <a href={href} className={classes} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        {content}
      </a>
    ) : (
      <Link href={href} className={classes} {...linkProps}>
        {content}
      </Link>
    );
  }
  const { type = "button", ...buttonProps } = rest as ComponentProps<"button">;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}

export const ArrowUpRight = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M5 11 11 5M6 5h5v5" />
  </svg>
);

export const ArrowDown = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M8 3v9M4 8.5 8 12.5l4-4" />
  </svg>
);
