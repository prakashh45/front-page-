"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/content";
import { useIsDesktop, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn, initials, toneClasses } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";

function TestimonialCard({ t }) {
  const tone = toneClasses[t.tone];
  return (
    <figure className="glass-frost relative flex h-full flex-col rounded-card p-7 shadow-lift">
      <Quote className="absolute right-6 top-6 size-8 text-brand/15" aria-hidden />
      <div className="flex gap-0.5" role="img" aria-label="Rated 5 out of 5">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} className="size-4 fill-gold text-gold" aria-hidden />
        ))}
      </div>
      <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-head/85">“{t.quote}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
        <span className={cn("inline-flex size-11 items-center justify-center rounded-full font-display text-sm font-bold", tone.soft, tone.text)}>
          {initials(t.name)}
        </span>
        <span>
          <span className="block font-semibold text-head">{t.name}</span>
          <span className="block text-sm">{t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/** Four testimonial cards: subtle horizontal drift on desktop, swipeable row on mobile. */
export function Testimonials() {
  const ref = useRef(null);
  const desktop = useIsDesktop();
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const drift = desktop && !reduced;

  return (
    <section ref={ref} id="testimonials" aria-labelledby="testimonials-title" className="relative overflow-hidden bg-bg-2/60 py-24 sm:py-32">
      {/* drifting colour blobs that the frosted cards blur */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-[35%] size-[340px] animate-blob rounded-full bg-brand/45 blur-[70px]" />
        <div className="absolute left-[42%] top-[50%] size-[300px] animate-blob-slow rounded-full bg-pink/35 blur-[70px]" />
        <div className="absolute right-[8%] top-[30%] size-[360px] animate-blob rounded-full bg-violet/40 blur-[70px] [animation-delay:-6s]" />
        <div className="absolute right-[30%] bottom-[5%] size-[260px] animate-blob-slow rounded-full bg-green/25 blur-[70px] [animation-delay:-11s]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow={testimonials.eyebrow} title={<span id="testimonials-title">{testimonials.title}</span>} />
      </div>
      <motion.ul
        style={drift ? { x } : undefined}
        className={cn(
          "mx-auto mt-14 max-w-[1400px] px-4 sm:px-6",
          "no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4",
          "min-[960px]:grid min-[960px]:grid-cols-4 min-[960px]:overflow-visible min-[960px]:pb-0",
        )}
        data-lenis-prevent-touch
      >
        {testimonials.items.map((t, i) => (
          <motion.li
            key={t.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="shrink-0 snap-center max-[959.98px]:w-[85%] sm:max-[959.98px]:w-[46%]"
          >
            <TestimonialCard t={t} />
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
