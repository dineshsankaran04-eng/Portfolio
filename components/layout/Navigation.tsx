"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { navLinks, site } from "@/content/site";
import { cn } from "@/components/ui/cn";
import { duration, ease } from "@/components/motion/tokens";

/*
  NAVIGATION: wordmark left, links right. Mobile: menu button opens a full-screen crimson menu.
  Sits on top of every page. Its colours come from its own crimson theme, so it reads on any section.
*/
export function Navigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
    <header data-theme="crimson" className="sticky top-0 z-50 border-b border-line !bg-crimson-800/90 backdrop-blur-md">
      <nav aria-label="Main" className="content-max flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-2xl font-bold tracking-tight">
          {site.shortName.toUpperCase()}
          <span className="text-crimson-400">.</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => {
            const active = l.href === pathname;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-full px-4 py-2 text-label font-semibold uppercase tracking-[0.12em] transition-colors",
                    active ? "bg-parchment-50 text-crimson-800" : "hover:bg-parchment-50/10",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className="flex min-h-11 min-w-11 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden className="relative block h-3 w-6">
            <span className={cn("absolute left-0 h-[2px] w-6 bg-current transition-transform", open ? "top-[5px] rotate-45" : "top-0")} />
            <span className={cn("absolute left-0 h-[2px] w-6 bg-current transition-transform", open ? "top-[5px] -rotate-45" : "top-[10px]")} />
          </span>
        </button>
      </nav>
    </header>

    {/* Mobile menu lives outside the header: the header's blur effect would otherwise misplace a fixed panel */}

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            data-theme="crimson"
            className="paper-grain fixed inset-x-0 top-16 z-40 h-[calc(100dvh-4rem)] md:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: duration.base, ease: ease.print }}
          >
            <ul className="content-max relative z-[2] flex flex-col gap-2 pt-10">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => setOpen(false)} className="block py-2 font-display text-display">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
