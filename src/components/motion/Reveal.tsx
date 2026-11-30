"use client";

import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { DUR, EASE } from "./easing";

type Props = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Seconds — use for staggering siblings. */
  delay?: number;
  /** Initial vertical offset in px. */
  y?: number;
  /** Seconds. */
  duration?: number;
  /** Start before the element is on screen (px below the fold), so long
   *  scrolling grids are already in place when they arrive. */
  early?: number;
};

/** For photos and films: settle in just before they reach the screen, quickly,
 *  so scrolling never shows an empty box. Spread onto a Reveal. */
export const PHOTO = { y: 10, duration: 0.45, early: 300 } as const;

/** Fades and lifts content into place the first time it scrolls into view. */
export function Reveal({ children, className, style, delay = 0, y = 18, duration = DUR.base, early }: Props) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={style}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: early ? `0px 0px ${early}px 0px` : "0px 0px -8% 0px" }}
      transition={{ duration, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
