"use client";

import { motion } from "framer-motion";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";
import { Badge } from "./Badge";

/**
 * Eyebrow (or badge) + H2 + optional subline, revealed with a stagger.
 * Use `as="h1"` for page titles.
 */
export function SectionHeading({ eyebrow, badge, title, sub, align = "center", as = "h2", className, children }) {
  const { container, item } = useReveal({ stagger: 0.1 });
  const Heading = as === "h1" ? motion.h1 : motion.h2;
  return (
    <motion.div
      {...container}
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "mx-auto max-w-3xl items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow && (
        <motion.span
          variants={item}
          className="text-xs font-bold uppercase tracking-[0.22em] text-brand dark:text-brand-300"
        >
          {eyebrow}
        </motion.span>
      )}
      {badge && (
        <motion.span variants={item}>
          <Badge>{badge}</Badge>
        </motion.span>
      )}
      <Heading
        variants={item}
        className={cn(
          "font-display font-extrabold text-balance",
          as === "h1" ? "text-4xl leading-[1.08] sm:text-5xl lg:text-6xl" : "text-3xl leading-[1.12] sm:text-4xl lg:text-[2.75rem]",
        )}
      >
        {title}
      </Heading>
      {sub && (
        <motion.p variants={item} className="max-w-2xl text-base leading-relaxed text-pretty sm:text-lg">
          {sub}
        </motion.p>
      )}
      {children}
    </motion.div>
  );
}
