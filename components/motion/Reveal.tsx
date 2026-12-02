"use client";

import { motion, useReducedMotion } from "motion/react";
import { duration, ease } from "./tokens";

/*
  REVEAL (Motion): fades + slides content up when it scrolls into view. Runs once.
  Reduced motion → content is simply shown.
  Usage: <Reveal delay={0.1}><h2>…</h2></Reveal>
*/
export function Reveal({
  children,
  delay = 0,
  y = 32,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: duration.slow, ease: ease.print, delay }}
    >
      {children}
    </motion.div>
  );
}
