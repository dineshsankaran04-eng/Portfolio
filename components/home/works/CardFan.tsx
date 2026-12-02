"use client";

import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type PanInfo } from "motion/react";
import type { Project } from "@/content/types";
import { spring } from "@/components/motion/tokens";
import { CardBack, ProjectCard } from "./ProjectCard";
import { Hand } from "./Hand";
import { caseHref } from "@/content/site";
import { PageLink } from "@/components/ui/PageLink";

/*
  CARD FAN: the hand of playing cards (Motion).
  - Cards sit in an arc around the selected one. The selected card is lifted and straight.
  - Click a card to bring it up; click the raised card to open its case study.
  - Drag (mouse or finger) sideways: a slow drag moves one card, a fast flick skips up to 3.
    The hand tilts a little and lags behind your finger, which reads as weight (dragElastic 0.15 = cards on wood).
  - Empty spots in the hand are filled with card backs, so it always looks like a full hand.
  See docs/ANIMATION_SPECIFICATION.md §4.3.
*/
const SPREAD = 2; // cards shown on each side of the selected one

export function CardFan({
  projects,
  selected,
  onSelect,
}: {
  projects: Project[];
  selected: number;
  onSelect: (index: number) => void;
}) {
  const reduce = useReducedMotion();
  const dragX = useMotionValue(0);
  const tilt = useSpring(useTransform(dragX, [-300, 300], [-4, 4]), spring.tilt);
  const dragged = useRef(false);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const power = info.offset.x + info.velocity.x * 0.2;
    const steps = Math.min(3, Math.round(Math.abs(power) / 140));
    if (steps) onSelect(Math.max(0, Math.min(projects.length - 1, selected - Math.sign(power) * steps)));
    // let the click that ends a drag pass without selecting
    setTimeout(() => (dragged.current = false), 0);
  };

  // slots from the far left to the far right of the hand; outside the project list → card back
  const slots: number[] = [];
  for (let i = -SPREAD - 1; i < projects.length + SPREAD + 1; i++) slots.push(i);

  return (
    <div className="works-fan" role="group" aria-label="Project cards">
      <motion.div
        className="works-fan-track"
        drag={reduce ? false : "x"}
        dragDirectionLock
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.15}
        dragSnapToOrigin
        style={{ x: dragX, rotate: tilt }}
        onDragStart={() => (dragged.current = true)}
        onDragEnd={onDragEnd}
      >
        {slots.map((i) => {
          const offset = i - selected;
          if (Math.abs(offset) > SPREAD) return null;
          const project = projects[i];
          const isSel = offset === 0;
          const style = {
            x: `calc(-50% + ${offset} * var(--fan-step))`,
            rotate: offset * 9,
            y: isSel ? "calc(-1 * var(--fan-lift))" : Math.abs(offset) * 14,
            scale: isSel ? 1.06 : 1,
          };
          const common = {
            className: "works-fan-slot",
            initial: false as const,
            animate: style,
            transition: reduce ? { duration: 0 } : spring.card,
            style: { zIndex: 10 - Math.abs(offset) },
          };
          if (!project)
            return (
              <motion.div key={`back-${i}`} {...common} data-back>
                <CardBack />
              </motion.div>
            );
          const label = `${project.title}, card ${i + 1} of ${projects.length}`;
          return (
            <motion.div key={project.slug} {...common} data-selected={isSel || undefined}>
              {isSel ? (
                <PageLink
                  href={caseHref(project.slug)}
                  aria-label={`${label}, selected. Open the case study`}
                  className="works-fan-hit"
                  draggable={false}
                  onClick={(e) => dragged.current && e.preventDefault()}
                >
                  <ProjectCard project={project} rank={i + 1} />
                </PageLink>
              ) : (
                <button
                  type="button"
                  aria-label={`${label}. Show this project`}
                  className="works-fan-hit"
                  onClick={() => !dragged.current && onSelect(i)}
                >
                  <ProjectCard project={project} rank={i + 1} />
                </button>
              )}
            </motion.div>
          );
        })}
      </motion.div>
      <Hand />
    </div>
  );
}
