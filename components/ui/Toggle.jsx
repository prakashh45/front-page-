"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Accessible switch with labels on both sides, e.g. Monthly ◯ Annual.
 * `checked` = right-hand option selected.
 */
export function Toggle({ checked, onChange, leftLabel, rightLabel, label, className }) {
  return (
    <div className={cn("inline-flex items-center gap-3 text-sm font-semibold", className)}>
      <button
        type="button"
        onClick={() => onChange(false)}
        className={cn("transition-colors", !checked ? "text-head" : "text-muted hover:text-head")}
      >
        {leftLabel}
      </button>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-7 w-12 rounded-pill border border-line transition-colors",
          checked ? "bg-brand-gradient" : "bg-bg-2",
        )}
      >
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 500, damping: 32 }}
          className={cn("absolute top-[3px] size-5 rounded-full bg-white shadow-soft", checked ? "right-[3px]" : "left-[3px]")}
        />
      </button>
      <button
        type="button"
        onClick={() => onChange(true)}
        className={cn("transition-colors", checked ? "text-head" : "text-muted hover:text-head")}
      >
        {rightLabel}
      </button>
    </div>
  );
}
