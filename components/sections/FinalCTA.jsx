"use client";

import { motion } from "framer-motion";
import { Rocket } from "lucide-react";
import { finalCta } from "@/lib/content";
import { useReveal } from "@/hooks/useReveal";
import { Button } from "@/components/ui/Button";

/** Gradient call-to-action panel with a dotted texture and floating rocket. */
export function FinalCTA() {
  const { container, item } = useReveal({ stagger: 0.1 });
  return (
    <section aria-labelledby="cta-title" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          {...container}
          className="relative overflow-hidden rounded-[28px] bg-brand-gradient px-6 py-16 text-center shadow-glow-lg sm:px-12 sm:py-20"
        >
          <div aria-hidden className="bg-dots absolute inset-0 opacity-60" />
          <div aria-hidden className="absolute -right-20 -top-20 size-72 rounded-full bg-violet/40 blur-3xl" />
          <div aria-hidden className="absolute -bottom-24 -left-16 size-72 rounded-full bg-brand-400/50 blur-3xl" />

          <div className="relative flex flex-col items-center">
            <motion.span
              variants={item}
              className="inline-flex size-16 animate-float items-center justify-center rounded-2xl border border-white/25 bg-white/15 backdrop-blur"
            >
              <Rocket className="size-8 text-white" aria-hidden />
            </motion.span>
            <motion.h2
              variants={item}
              id="cta-title"
              className="mt-7 font-display text-3xl font-extrabold text-white sm:text-5xl"
            >
              {finalCta.title}
            </motion.h2>
            <motion.p variants={item} className="mt-4 max-w-xl text-lg text-white/85">
              {finalCta.sub}
            </motion.p>
            <motion.div variants={item} className="mt-9 flex flex-wrap justify-center gap-3">
              <Button href={finalCta.primary.href} variant="white" size="lg" magnetic>
                {finalCta.primary.label}
              </Button>
              <Button href={finalCta.secondary.href} variant="glass" size="lg">
                {finalCta.secondary.label}
              </Button>
            </motion.div>
            <motion.p variants={item} className="mt-8 text-sm font-medium text-white/75">
              {finalCta.note}
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
