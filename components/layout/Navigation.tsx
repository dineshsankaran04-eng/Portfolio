"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { contactHref, isPreview, navLinks, site } from "@/content/site";
import { cn } from "@/components/ui/cn";
import { duration, ease } from "@/components/motion/tokens";

/*
  NAVIGATION: floats over the page.
  - On the homepage it starts transparent over the hero artwork, then turns solid crimson
    once you've walked into the station (past the hero).
  - On every other page it's solid from the start.
  - Brand lockup (from the board): round monogram + "UX Designer / Dinesh Kumar S".
  - Mobile: menu button opens a full-screen crimson menu.
*/
export function Navigation() {
  const [open, setOpen] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const pathname = usePathname();
  const isHome = pathname === "/" || isPreview;

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => {
      const works = document.getElementById("works");
      // solid once the Works section reaches the top of the screen
      setOverHero(!works || works.getBoundingClientRect().top > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const transparent = isHome && overHero && !open;

  return (
    <>
      <header
        data-theme="crimson"
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
          transparent ? "border-b border-transparent !bg-transparent" : "border-b border-line !bg-crimson-800/92 backdrop-blur-md",
        )}
      >
        <nav aria-label="Main" className="content-max flex h-16 items-center justify-between md:h-20">
          <Link href={isPreview ? "#hero" : "/"} className="group flex items-center gap-3" aria-label={`${site.fullName}, home`}>
            <span
              aria-hidden
              className="flex size-10 items-center justify-center rounded-full border-2 border-parchment-50 bg-parchment-50 font-display text-xl font-bold text-crimson-800 transition-transform duration-300 group-hover:-rotate-6 md:size-12 md:text-2xl"
            >
              D
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-parchment-200">UX Designer</span>
              <span className="font-display text-lg font-bold md:text-xl">{site.fullName}</span>
            </span>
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
                      active ? "bg-parchment-50 text-crimson-800" : "hover:bg-parchment-50/15",
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
            <li className="ml-2">
              <Link
                href={contactHref}
                className="rounded-full border-[1.5px] border-parchment-50 px-4 py-2 text-label font-semibold uppercase tracking-[0.12em] transition-colors hover:bg-parchment-50 hover:text-crimson-800"
              >
                Let&apos;s talk
              </Link>
            </li>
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
              {[...navLinks, { href: contactHref, label: "Let's talk" }].map((l) => (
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
