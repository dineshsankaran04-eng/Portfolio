"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Project } from "@/content/types";
import { Button, ArrowUpRight } from "@/components/ui/Button";
import { duration, ease } from "@/components/motion/tokens";
import { caseHref } from "@/content/site";

/*
  FEATURED PROJECT: the print lying on the desk for the selected card.
  When the card changes, the old print slides off the desk and the new one is set down.
  Reduced motion → a plain crossfade.
*/
export function FeaturedProject({ project, readMinutes }: { project: Project; readMinutes?: number }) {
  const reduce = useReducedMotion();
  const motionProps = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: -28, rotate: 1.5, scale: 1.03 },
        animate: { opacity: 1, y: 0, rotate: -1, scale: 1 },
        exit: { opacity: 0, x: -80, rotate: -5 },
      };

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.article
        key={project.slug}
        {...motionProps}
        transition={{ duration: duration.slow * 0.75, ease: ease.print }}
        data-surface="card"
        className="works-print"
        aria-labelledby={`works-title-${project.slug}`}
      >
        <div className="works-print-photo">
          {project.cover && (
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              quality={85}
              sizes="(max-width: 767px) 92vw, 46vw"
              className="object-cover"
            />
          )}
        </div>
        <div className="works-print-text">
          <p className="text-label font-semibold uppercase tracking-[0.12em] text-accent">
            {project.category}
            {project.isConceptual && <span className="text-fg-muted"> · Concept</span>}
          </p>
          <h3 id={`works-title-${project.slug}`} className="mt-2 text-h3">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-fg-muted">{project.role}</p>
          <p className="mt-3 text-[0.95rem] leading-relaxed">{project.summary}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Button href={caseHref(project.slug)} icon={<ArrowUpRight />}>
              Read the case study
            </Button>
            <Button href={caseHref(project.slug, "short")} variant="ghost" className="works-print-short">
              Short on time? {readMinutes ? `${readMinutes}-min version` : "Conscious version"}
            </Button>
          </div>
        </div>
      </motion.article>
    </AnimatePresence>
  );
}
