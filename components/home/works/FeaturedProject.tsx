"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Project } from "@/content/types";
import { Button, ArrowUpRight } from "@/components/ui/Button";
import { duration, ease } from "@/components/motion/tokens";
import { caseHref } from "@/content/site";

/*
  FEATURED PROJECT: the print lying on the desk for the selected card.
  Layout follows Dinesh's thumbnail reference: a rich illustration on the left, a big red title on the right,
  a thin details line under it, then the short explanation and the buttons. Sparkle doodles sit on the cream paper.
  Until a project has its illustration (content: illustration), its cover image stands in, framed like a photo.
  When the card changes, the old print slides off the desk and the new one is set down. Reduced motion → crossfade.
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
  const art = project.illustration ?? project.cover;
  const details = [project.category, project.role.split(" · ")[0], project.isConceptual ? "Concept" : null].filter(Boolean);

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
        <Sparkles />
        <div className={project.illustration ? "works-print-art" : "works-print-art works-print-art-photo"}>
          {art && (
            <Image
              src={art.src}
              alt={art.alt}
              fill
              quality={85}
              sizes="(max-width: 767px) 92vw, 46vw"
              className={project.illustration ? "object-contain" : "object-cover"}
            />
          )}
        </div>
        <div className="works-print-text">
          <h3 id={`works-title-${project.slug}`} className="works-print-title">
            {project.title}
          </h3>
          <p className="works-print-details">
            {details.map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </p>
          <p className="mt-4 text-[0.95rem] leading-relaxed">{project.summary}</p>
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

/* Light sparkle doodles on the paper, as in the reference (code-drawn, decorative) */
function Sparkles() {
  const star = "M12 0c.8 6.4 5.6 11.2 12 12-6.4.8-11.2 5.6-12 12-.8-6.4-5.6-11.2-12-12C6.4 11.2 11.2 6.4 12 0z";
  const spots = [
    { x: "52%", y: "8%", s: 18 },
    { x: "90%", y: "10%", s: 26 },
    { x: "95%", y: "30%", s: 12 },
    { x: "47%", y: "88%", s: 14 },
    { x: "93%", y: "86%", s: 20 },
    { x: "4%", y: "6%", s: 12 },
  ];
  return (
    <svg className="works-print-sparkles" aria-hidden width="100%" height="100%">
      {spots.map((p, i) => (
        <svg key={i} x={p.x} y={p.y} width={p.s} height={p.s} viewBox="0 0 24 24" overflow="visible">
          <path d={star} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      ))}
    </svg>
  );
}
