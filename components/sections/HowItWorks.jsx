"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Check, Sparkles, Users } from "lucide-react";
import { howItWorks } from "@/lib/content";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Visual theme per step card (vivid, distinct colours so the final deck reads as a stack). */
const themes = [
  {
    card: "bg-brand-gradient",
    title: "text-white",
    body: "text-white/80",
    tile: "bg-white/15 text-white",
    badge: "bg-white text-brand-600",
    chip: "bg-white/15 text-white",
  },
  {
    card: "bg-[#F1E7FF] dark:bg-[#2A1B45]",
    title: "text-[#3B0764] dark:text-white",
    body: "text-[#6B21A8]/85 dark:text-violet-200/80",
    tile: "bg-white/80 text-violet dark:bg-white/10 dark:text-violet-300",
    badge: "bg-violet text-white",
    chip: "bg-white/80 text-[#3B0764] dark:bg-white/10 dark:text-white",
  },
  {
    card: "bg-[#06281A]",
    title: "text-white",
    body: "text-emerald-100/75",
    tile: "bg-emerald-400/15 text-emerald-300",
    badge: "bg-emerald-400 text-[#06281A]",
    chip: "bg-white/10 text-white",
  },
  {
    card: "bg-[#FDF0C4] dark:bg-[#3A2A07]",
    title: "text-[#451A03] dark:text-white",
    body: "text-[#92400E]/90 dark:text-amber-100/75",
    tile: "bg-white/80 text-gold dark:bg-white/10 dark:text-gold-300",
    badge: "bg-gold text-[#451A03]",
    chip: "bg-white/80 text-[#451A03] dark:bg-white/10 dark:text-white",
  },
];

/** Where each card sits around the headline in the desktop "stage" layout. */
const positions = [
  "stage:left-[3.5%] stage:top-[10%]",
  "stage:right-[3.5%] stage:top-[13%]",
  "stage:left-[9%] stage:bottom-[6%]",
  "stage:right-[8%] stage:bottom-[8%]",
];

const START_ROT = [-5, 4, 3, -4];
const MID_ROT = [-10, 8, 6, -7];
const DECK_ROT = [-3, -9, 8, 4];
const DECK_SCALE = 0.42;

/** Small product illustration inside each card. */
function MiniUI({ index, chip }) {
  if (index === 0)
    return (
      <ul className="flex flex-col gap-1.5 text-xs font-semibold">
        {["Classes added", "Teachers invited", "Students imported"].map((t) => (
          <li key={t} className={cn("flex items-center gap-2 rounded-lg px-2.5 py-1.5", chip)}>
            <Check className="size-3.5" strokeWidth={3} aria-hidden />
            {t}
          </li>
        ))}
      </ul>
    );
  if (index === 1)
    return (
      <div className="flex flex-col gap-1.5 text-xs font-semibold">
        <div className={cn("flex items-center gap-2 rounded-lg px-2.5 py-2", chip)}>
          <Sparkles className="size-3.5 text-violet" aria-hidden />
          Photosynthesis · Class 7
          <span className="ml-auto h-3.5 w-px animate-pulse bg-current" aria-hidden />
        </div>
        <div className="w-fit rounded-pill bg-violet px-2.5 py-1 text-[11px] text-white">10 questions ready</div>
      </div>
    );
  if (index === 2)
    return (
      <div className={cn("flex items-center justify-between rounded-xl px-3 py-2.5", chip)}>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider opacity-70">Join code</p>
          <p className="font-mono text-lg font-bold tracking-widest">ABC123</p>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-semibold">
          <span className="flex -space-x-1.5" aria-hidden>
            {["bg-pink", "bg-blue", "bg-gold"].map((c) => (
              <span key={c} className={cn("size-5 rounded-full ring-2 ring-[#06281A]", c)} />
            ))}
          </span>
          <Users className="size-3.5" aria-hidden />
          127
        </div>
      </div>
    );
  return (
    <div className={cn("flex h-16 items-end gap-2 rounded-xl px-3 pb-2 pt-3", chip)} aria-hidden>
      {[82, 74, 88, 61].map((v, i) => (
        <span key={i} className="flex flex-1 flex-col items-center gap-1">
          <span className="w-full rounded-t-md bg-gold" style={{ height: `${(v - 45) * 1.05}px` }} />
        </span>
      ))}
    </div>
  );
}

/**
 * SIMPLE PROCESS — four colourful step cards sit around a big centred headline. On scroll (pinned),
 * they converge behind a frosted plate under the headline (blurring as they pass) and settle into
 * a fanned deck below it. Reverses on scroll up. Phones get a stacked list with a fade-in.
 */
export function HowItWorks() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const scope = ref.current;
      if (!scope) return;
      const mm = gsap.matchMedia();

      mm.add(
        {
          stage: "(min-width: 960px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)",
          stageStill: "(min-width: 960px) and (min-height: 600px) and (prefers-reduced-motion: reduce)",
          mobile: "(max-width: 959.98px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { stage, stageStill, mobile } = ctx.conditions;
          const cards = gsap.utils.toArray("[data-step-card]", scope);
          const stageEl = scope.querySelector("[data-stage]");
          const plate = scope.querySelector("[data-plate]");

          if (stage || stageStill) gsap.set(cards, { rotation: (i) => START_ROT[i] });

          if (stage) {
            const centreOf = (el) => ({ x: el.offsetLeft + el.offsetWidth / 2, y: el.offsetTop + el.offsetHeight / 2 });
            // Plate box in stage coordinates (it is centred with a CSS translate, so measure the real box).
            const plateBox = () => {
              const s = stageEl.getBoundingClientRect();
              const p = plate.getBoundingClientRect();
              return { cx: p.left - s.left + p.width / 2, cy: p.top - s.top + p.height / 2, bottom: p.bottom - s.top };
            };
            const target = () => {
              const p = plateBox();
              return { x: p.cx, y: p.cy };
            };
            const deck = (el, i) => ({
              x: plateBox().cx + (i - 1.5) * 16,
              y: plateBox().bottom + 28 + (el.offsetHeight * DECK_SCALE) / 2 + Math.abs(i - 1.5) * 5,
            });

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: scope,
                start: "top top",
                end: () => `+=${window.innerHeight * 1.3}`,
                pin: true,
                scrub: 0.3,
                anticipatePin: 1,
                fastScrollEnd: true,
                invalidateOnRefresh: true,
              },
            });

            // 1) Converge: accelerate in toward the headline, passing behind the frosted plate.
            cards.forEach((el, i) => {
              tl.to(
                el,
                {
                  x: () => target().x - centreOf(el).x + (i - 1.5) * 34,
                  y: () => target().y - centreOf(el).y,
                  rotation: MID_ROT[i],
                  scale: 0.74,
                  duration: 1,
                  ease: "sine.in",
                },
                i * 0.05,
              );
            });
            tl.addLabel("converged");

            // 2) Settle: drop out below the headline into a fanned deck (step 01 on top).
            cards.forEach((el, i) => {
              tl.to(
                el,
                {
                  x: () => deck(el, i).x - centreOf(el).x,
                  y: () => deck(el, i).y - centreOf(el).y,
                  rotation: DECK_ROT[i],
                  scale: DECK_SCALE,
                  duration: 0.9,
                  ease: "power3.out",
                },
                `converged+=${(3 - i) * 0.04}`,
              );
            });

            // 3) Hold the deck briefly before unpinning.
            tl.to({}, { duration: 0.3 });
          } else if (mobile) {
            gsap.set(cards, { opacity: 0, y: 40 });
            ScrollTrigger.batch(cards, {
              start: "top 90%",
              onEnter: (batch) =>
                gsap.to(batch, { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: "power3.out", overwrite: true }),
              onLeaveBack: (batch) => gsap.to(batch, { opacity: 0, y: 40, duration: 0.3, overwrite: true }),
            });
          }
        },
      );

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="how-it-works"
      aria-labelledby="how-title"
      className="relative overflow-hidden py-24 stage:h-screen stage:py-0"
    >
      {/* decorative arcs + glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <svg className="absolute left-1/2 top-1/2 h-[140%] w-[160%] -translate-x-1/2 -translate-y-1/2 text-line" viewBox="0 0 1600 1000" fill="none" preserveAspectRatio="none">
          <ellipse cx="800" cy="500" rx="760" ry="300" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="800" cy="500" rx="560" ry="420" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <div className="absolute left-1/2 top-[44%] h-80 w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[110px]" />
      </div>

      <div data-stage className="relative mx-auto h-full max-w-[1440px] px-4 sm:px-6">
        {/* Headline on a frosted plate: anything passing behind it is blurred. */}
        <div
          data-plate
          className="relative z-30 mx-auto max-w-3xl rounded-[28px] px-6 py-5 text-center stage:absolute stage:left-1/2 stage:top-[42%] stage:w-[min(780px,64vw)] stage:max-w-none stage:-translate-x-1/2 stage:-translate-y-1/2 stage:backdrop-blur-xl"
        >
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand dark:text-brand-300">{howItWorks.eyebrow}</p>
          <h2
            id="how-title"
            className="mt-4 font-display text-4xl font-extrabold leading-[1.05] text-balance sm:text-5xl stage:text-[clamp(3rem,5.4vw,5rem)]"
          >
            {howItWorks.title}
          </h2>
        </div>

        <ol className="relative mt-12 grid gap-5 sm:grid-cols-2 stage:absolute stage:inset-0 stage:mt-0 stage:block">
          {howItWorks.steps.map((s, i) => {
            const t = themes[i];
            return (
              <li
                key={s.num}
                data-step-card
                style={{ zIndex: 14 - i }}
                className={cn(
                  "relative rounded-[26px] p-6 shadow-lift will-change-transform",
                  "stage:absolute stage:w-[clamp(220px,19vw,290px)]",
                  positions[i],
                  t.card,
                )}
              >
                <div className="flex items-center justify-between">
                  <span className={cn("inline-flex size-11 items-center justify-center rounded-2xl", t.tile)}>
                    <Icon name={s.icon} className="size-5" />
                  </span>
                  <span className={cn("rounded-pill px-2.5 py-1 font-display text-xs font-bold", t.badge)}>{s.num}</span>
                </div>
                <h3 className={cn("mt-4 text-lg font-bold", t.title)}>{s.title}</h3>
                <p className={cn("mt-1.5 text-sm leading-relaxed", t.body)}>{s.body}</p>
                <div className="mt-4 [@media(min-width:960px)_and_(max-height:780px)]:hidden">
                  <MiniUI index={i} chip={t.chip} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
