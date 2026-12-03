"use client";

const ease = [0.22, 1, 0.36, 1];

export const revealItem = {
  hidden: { opacity: 0, y: 32, rotateX: 10 },
  show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.8, ease } },
};

/**
 * Framer Motion reveal: y + opacity + slight rotateX, staggered across children.
 * Spread the returned `container` props on a motion parent and give each child `variants={item}`.
 */
export function useReveal({ stagger = 0.09, delay = 0, amount = 0.2 } = {}) {
  return {
    container: {
      initial: "hidden",
      whileInView: "show",
      viewport: { once: true, amount },
      variants: {
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      },
    },
    item: revealItem,
  };
}
