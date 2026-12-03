"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { hero } from "@/lib/content";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DemoModal } from "./DemoModal";
import { LiveQuizCard } from "./LiveQuizCard";
import { HeroFlowTrack } from "./HeroFlowTrack";

const ease = [0.22, 1, 0.36, 1];
const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

/** Each headline word rises out of a mask and sharpens from a blur. */
const headline = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.12 } } };
const word = {
  hidden: { y: "105%", opacity: 0, filter: "blur(10px)" },
  show: { y: "0%", opacity: 1, filter: "blur(0px)", transition: { duration: 0.9, ease } },
};

/** Chip positions around the visual and their parallax depth. */
const chipLayout = [
  { className: "-left-6 top-[6%]", depth: 1.4, delay: 1.1 },
  { className: "-right-10 top-[34%]", depth: 0.8, delay: 1.3 },
  { className: "-left-4 bottom-[1%]", depth: 1.1, delay: 1.5 },
];

function Chip({ chip, layout, px, py }) {
  const x = useTransform(px, (v) => v * 26 * layout.depth);
  const y = useTransform(py, (v) => v * 18 * layout.depth);
  return (
    <motion.div
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: layout.delay, ease }}
      className={`absolute z-20 hidden xl:block ${layout.className}`}
    >
      <div className="animate-float" style={{ animationDelay: `${-layout.delay * 2}s` }}>
        <span className="glass inline-flex items-center gap-2 rounded-pill px-4 py-2.5 text-[13px] font-semibold text-head shadow-lift">
          <span aria-hidden>{chip.icon}</span>
          {chip.label}
        </span>
      </div>
    </motion.div>
  );
}

export function Hero() {
  const sectionRef = useRef(null);
  const [demoOpen, setDemoOpen] = useState(false);
  const closeDemo = useCallback(() => setDemoOpen(false), []);
  // Close the modal if this route is hidden (Cache Components keeps routes mounted).
  useLayoutEffect(() => () => setDemoOpen(false), []);
  const reduced = usePrefersReducedMotion();

  // Cursor parallax for the floating chips (-1..1, smoothed).
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 60, damping: 18 });
  const py = useSpring(rawY, { stiffness: 60, damping: 18 });
  useEffect(() => {
    if (reduced) return;
    const onMove = (e) => {
      rawX.set((e.clientX / window.innerWidth) * 2 - 1);
      rawY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, rawX, rawY]);

  // Scroll-linked exit: copy lifts and fades, the visual drifts up and shrinks, the track sinks.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const trackY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const trackOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const primaryLabel = hero.primary.label.replace(/\s*→\s*$/, "");
  const words = hero.titleLead.split(" ");

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-24 pt-32 sm:pt-36 lg:min-h-screen lg:pb-40 lg:pt-28"
    >
      {/* background: grid + drifting aurora glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="absolute -left-40 top-10 size-[520px] animate-blob rounded-full bg-brand/15 blur-[120px]" />
        <div className="absolute -right-32 top-40 size-[460px] animate-blob-slow rounded-full bg-violet/15 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 size-[420px] animate-blob rounded-full bg-pink/10 blur-[120px] [animation-delay:-9s]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        {/* copy */}
        <motion.div style={reduced ? undefined : { y: copyY, opacity: copyOpacity }} className="flex flex-col items-start">
          <motion.div initial={{ opacity: 0, y: 16, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7, ease }}>
            <Badge shimmer>{hero.badge}</Badge>
          </motion.div>

          <motion.h1
            id="hero-title"
            variants={headline}
            initial="hidden"
            animate="show"
            className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.08] sm:text-6xl lg:text-[4.1rem]"
          >
            {words.map((w, i) => (
              <span key={i}>
                <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                  <motion.span variants={word} className="inline-block">
                    {w}
                  </motion.span>
                </span>{" "}
              </span>
            ))}
            <motion.span variants={word} className="relative inline-block whitespace-nowrap">
              <span className="text-gradient-flow">{hero.titleAccent}</span>
              <svg aria-hidden viewBox="0 0 300 24" preserveAspectRatio="none" className="absolute -bottom-3 left-0 h-4 w-full sm:h-5" fill="none">
                <motion.path
                  d="M4 16 C 60 6, 120 4, 170 10 S 260 20, 296 8"
                  stroke="url(#hero-underline)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.1, delay: 1, ease: "easeInOut" }}
                />
                <defs>
                  <linearGradient id="hero-underline" x1="0" x2="1">
                    <stop offset="0" stopColor="#6366F1" />
                    <stop offset="1" stopColor="#A855F7" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.span>
          </motion.h1>

          <motion.p {...fadeUp(0.55)} className="mt-8 max-w-xl text-lg leading-relaxed sm:text-xl">
            {hero.subline}
          </motion.p>

          <motion.div {...fadeUp(0.7)} className="mt-9 flex flex-wrap items-center gap-3">
            <Button href={hero.primary.href} size="lg" className="group pr-2.5">
              {primaryLabel}
              <span className="inline-flex size-9 items-center justify-center rounded-[10px] bg-white/20 transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-white/30">
                <ArrowRight className="size-4" aria-hidden />
              </span>
            </Button>
            <Button variant="ghost" size="lg" onClick={() => setDemoOpen(true)} aria-haspopup="dialog">
              {hero.secondary.label}
            </Button>
          </motion.div>

          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.9 } } }}
            className="glass mt-8 flex flex-wrap gap-x-5 gap-y-2.5 rounded-2xl px-4 py-3 text-sm font-medium shadow-soft"
          >
            {hero.ticks.map((t) => (
              <motion.li
                key={t}
                variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0, transition: { duration: 0.5, ease } } }}
                className="inline-flex items-center gap-2"
              >
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-green/15 text-green">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden />
                </span>
                {t}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* live quiz card + floating chips */}
        <motion.div style={reduced ? undefined : { y: visualY, scale: visualScale }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease }}
            className="relative mx-auto flex w-full max-w-[560px] items-center justify-center lg:h-[620px]"
          >
            {/* soft brand glow behind the card */}
            <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="size-[420px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.28),rgba(168,85,247,0.12)_45%,transparent_70%)] blur-2xl" />
            </div>
            {hero.chips.map((c, i) => (
              <Chip key={c.label} chip={c} layout={chipLayout[i]} px={px} py={py} />
            ))}
            <div className="relative w-full max-w-[400px] [perspective:1200px]">
              <motion.div
                initial={{ rotateY: -28, rotateX: 12, opacity: 0, y: 40 }}
                animate={{ rotateY: -8, rotateX: 4, opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.35, ease }}
                className="max-lg:![transform:none]"
              >
                <LiveQuizCard />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* glowing flow track with glass pedestals (desktop) */}
      <motion.div
        style={reduced ? undefined : { y: trackY, opacity: trackOpacity }}
        className="absolute inset-x-0 bottom-0 hidden lg:block"
      >
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.8, ease }}>
          <HeroFlowTrack />
        </motion.div>
      </motion.div>

      <DemoModal open={demoOpen} onClose={closeDemo} />
    </section>
  );
}
