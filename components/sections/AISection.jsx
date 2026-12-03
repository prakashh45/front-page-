"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ai } from "@/lib/content";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { aiMockups } from "./AIMockups";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Card tint per tone (always-dark band). */
const tint = {
  violet: "168,85,247",
  blue: "37,99,235",
  pink: "236,72,153",
  orange: "234,88,12",
  green: "22,163,74",
  brand: "79,70,229",
};
const iconText = {
  violet: "text-violet-300",
  blue: "text-blue-300",
  pink: "text-pink-300",
  orange: "text-orange-300",
  green: "text-green-300",
  brand: "text-brand-300",
};

const STICKY_TOP = 100; // px below the floating navbar
const PEEK = 24; // how much of each earlier card stays visible above the next

/**
 * "Powered by GPT-4" — six large cards that stack as you scroll: each new card slides up over
 * the previous one (tilting up into place), while the one underneath shrinks slightly and fades its
 * content, leaving its coloured label strip peeking out.
 * Below 768px (or with reduced motion) they are a simple list.
 */
export function AISection() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray("[data-stack-item]", ref.current);
        const lifts = items.map((el) => el.querySelector("[data-stack-lift]"));
        const cards = items.map((el) => el.querySelector("[data-stack-card]"));
        const bodies = items.map((el) => el.querySelector("[data-stack-body]"));

        items.forEach((item, i) => {
          const stickAt = `top ${STICKY_TOP + i * PEEK}px`;

          // 1) Arrive: each card tilts up out of perspective and settles flat as it docks.
          gsap.fromTo(
            lifts[i],
            { rotationX: 16, scale: 0.92, y: 70, transformPerspective: 1400, transformOrigin: "50% 0%" },
            {
              rotationX: 0,
              scale: 1,
              y: 0,
              ease: "power2.out",
              scrollTrigger: { trigger: item, start: "top bottom", end: stickAt, scrub: 0.4 },
            },
          );

          // 2) Recede: when the next card slides over, this one shrinks slightly and its content
          //    fades out — colours and the label strip stay intact (no darkening).
          if (i === items.length - 1) return;
          const depth = items.length - 1 - i;
          const recede = {
            trigger: items[i + 1],
            start: "top 85%",
            end: `top ${STICKY_TOP + (i + 1) * PEEK}px`,
            scrub: 0.4,
          };
          gsap.to(cards[i], { scale: 1 - Math.min(depth, 3) * 0.03, ease: "none", scrollTrigger: recede });
          gsap.to(bodies[i], { opacity: 0, y: -16, ease: "power1.in", scrollTrigger: recede });
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="ai" aria-labelledby="ai-title" className="relative bg-[#0A0C16] py-24 text-[#A7AFC6] sm:py-32">
      {/* always-dark band with glowing backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-brand/30 blur-[140px]" />
        <div className="absolute -left-40 top-1/2 size-[520px] rounded-full bg-violet/15 blur-[140px]" />
        <div className="absolute -right-40 bottom-20 size-[520px] rounded-full bg-blue/15 blur-[140px]" />
        <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(129,140,248,0.25)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_60%)]" />
      </div>

      <div className="dark relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading badge={ai.badge} title={<span id="ai-title">{ai.title}</span>} sub={ai.sub} />

        <ol className="mt-16 flex flex-col gap-6 md:gap-[14vh] md:pb-[6vh]">
          {ai.cards.map((c, i) => {
            const Mock = aiMockups[i];
            const rgb = tint[c.tone] ?? tint.brand;
            return (
              <li
                key={c.title}
                data-stack-item
                className="md:sticky"
                style={{ top: `${STICKY_TOP + i * PEEK}px` }}
              >
                <div data-stack-lift className="will-change-transform">
                <article
                  data-stack-card
                  className="relative origin-top overflow-hidden rounded-[28px] border border-white/10 shadow-[0_-12px_40px_-12px_rgba(0,0,0,.55),0_30px_80px_-30px_rgba(0,0,0,.8)] will-change-transform"
                  style={{
                    background: `radial-gradient(120% 140% at 0% 0%, rgba(${rgb},.38), transparent 55%), linear-gradient(180deg, #151933, #0F1222)`,
                  }}
                >
                  {/* label strip (peeks out when stacked) */}
                  <div className="flex items-center gap-3 border-b border-white/10 px-6 py-3 text-sm sm:px-8">
                    <Icon name={c.icon} className={`size-4 ${iconText[c.tone] ?? "text-brand-300"}`} />
                    <span className="font-semibold text-white">{c.title}</span>
                    <span className="ml-auto font-mono text-xs text-white/40">
                      {String(i + 1).padStart(2, "0")} / {String(ai.cards.length).padStart(2, "0")}
                    </span>
                  </div>

                  {/* top sheen */}
                  <span aria-hidden className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

                  <div data-stack-body className="grid items-center gap-8 p-6 sm:p-8 md:min-h-[360px] md:grid-cols-[1fr_1.15fr] md:gap-12 md:p-10">
                    <div>
                      <span
                        className="inline-flex size-14 items-center justify-center rounded-2xl border border-white/10"
                        style={{ background: `rgba(${rgb},.18)` }}
                      >
                        <Icon name={c.icon} className={`size-7 ${iconText[c.tone] ?? "text-brand-300"}`} />
                      </span>
                      <h3 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">{c.title}</h3>
                      <p className="mt-3 max-w-md text-base leading-relaxed sm:text-lg">{c.body}</p>
                    </div>
                    <Mock />
                  </div>
                </article>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-14 text-center">
          <Button href={ai.cta.href} variant="glass" size="lg">
            {ai.cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
