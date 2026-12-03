"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** 3px gradient bar fixed to the top; width tracks scroll percentage. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-brand-400 via-violet to-brand-600"
    />
  );
}
