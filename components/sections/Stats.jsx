"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { stats } from "@/lib/content";
import { useCountUp } from "@/hooks/useCountUp";
import { useReveal } from "@/hooks/useReveal";

function Stat({ stat, variants }) {
  const ref = useRef(null);
  const value = useCountUp(ref, stat.value);
  const final = `${stat.prefix}${stat.value}${stat.suffix}`;
  return (
    <motion.div variants={variants} ref={ref} className="flex flex-col items-center gap-1.5 bg-surface px-4 py-8 text-center">
      <dt className="order-2 text-sm font-medium sm:text-base">{stat.label}</dt>
      <dd className="order-1 font-display text-4xl font-extrabold text-head sm:text-5xl" aria-label={final}>
        <span aria-hidden className="tabular-nums">
          {stat.prefix}
          {value}
          <span className="text-gradient-flow">{stat.suffix}</span>
        </span>
      </dd>
    </motion.div>
  );
}

/** Four stats that count up from 0 when they enter view. */
export function Stats() {
  const { container, item } = useReveal({ stagger: 0.1 });
  return (
    <section aria-label="Tuitx in numbers" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.dl
          {...container}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line shadow-soft lg:grid-cols-4"
        >
          {stats.map((s) => (
            <Stat key={s.label} stat={s} variants={item} />
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
