"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { DUR, EASE } from "@/components/motion/easing";

/* Set after the first page has hydrated. The first page is shown as the
   server sent it: fading it in from 0 would hide everything, hero included,
   until the JavaScript arrives. Later pages (client navigations) fade in. */
let navigated = false;

/** Re-mounts on every navigation — gives each page a soft entrance. */
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  useEffect(() => {
    navigated = true;
  }, []);
  return (
    <motion.div
      initial={reduce || !navigated ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DUR.base, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
