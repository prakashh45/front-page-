"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { mulberry32 } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Each card's flight takes this much timeline time; cards visually land at ~55% of it (power4.out). */
const FLIGHT = 0.6;
const STAGGER = 0.07;

/** Item indices sorted by distance from the centre of their group, so a grid converges centre-out. */
function centreOrder(items) {
  const pts = items.map((el) => ({ x: el.offsetLeft + el.offsetWidth / 2, y: el.offsetTop + el.offsetHeight / 2 }));
  const cx = pts.reduce((a, p) => a + p.x, 0) / pts.length;
  const cy = pts.reduce((a, p) => a + p.y, 0) / pts.length;
  return pts
    .map((p, i) => ({ i, d: Math.hypot(p.x - cx, p.y - cy) }))
    .sort((a, b) => a.d - b.d)
    .map((o) => o.i);
}

/**
 * Pin + scroll-scrub "scatter → align".
 *
 * Pins `ref` and scrubs each item from a seeded 3D scatter (rising from below and the sides,
 * deep in z, tilted, scaled down) to its natural position. Cards land in the first ~55% of the pin,
 * each with a lock-in glow (`[data-lock-ring]`) and a pop (`[data-pop]`); the rest of the pin is for
 * section effects added via `extend` and a short hold. Scrolling back up reverses everything.
 * Narrow screens get a light fade + slide; reduced motion gets the final state.
 *
 * options:
 *  - itemSelector  elements that scatter (default "[data-scatter]")
 *  - seed          seed for the deterministic layout
 *  - pinLength     pin distance as a multiple of viewport height
 *  - spread        scatter strength (1 = default)
 *  - order         "index" | "centre" arrival order
 *  (put `data-fit` on the section's content wrapper to auto-scale it to the viewport while pinned)
 *  - extend(tl, scope, alignedAt)  add tweens after the cards have aligned
 *  - settle(scope)                 show the final state on mobile / reduced motion
 */
export function useScatterAlign(ref, options = {}) {
  const {
    itemSelector = "[data-scatter]",
    seed = 7,
    pinLength = 0.85,
    spread = 1,
    order = "index",
    extend,
    settle,
  } = options;

  useGSAP(
    () => {
      const scope = ref.current;
      if (!scope) return;
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 960px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)",
          mobile:
            "(max-width: 959.98px) and (prefers-reduced-motion: no-preference), (max-height: 599.98px) and (prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { desktop, mobile } = ctx.conditions;
          const items = gsap.utils.toArray(itemSelector, scope);
          const rings = items.map((el) => el.querySelector("[data-lock-ring]"));
          const pops = items.map((el) => el.querySelector("[data-pop]"));

          if (desktop) {
            // Scale `[data-fit]` content down (if needed) so the whole section fits the viewport while pinned.
            const fitEl = scope.querySelector("[data-fit]");
            const fitToViewport = () => {
              if (!fitEl) return;
              gsap.set(fitEl, { scale: 1, marginBottom: 0 });
              const cs = getComputedStyle(scope);
              const avail = window.innerHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
              const natural = fitEl.offsetHeight;
              const s = Math.min(1, avail / natural);
              // Collapse the layout space the scale frees up so the section really becomes viewport-sized.
              gsap.set(fitEl, { scale: s, transformOrigin: "50% 0%", marginBottom: -(natural * (1 - s)) });
            };
            fitToViewport();
            ScrollTrigger.addEventListener("refreshInit", fitToViewport);

            const rand = mulberry32(seed);
            const seeds = items.map(() => ({
              x: (rand() - 0.5) * 2, // -1..1 across the width
              y: 0.2 + rand() * 0.8, // always from below, so cards never cross the heading
              z: -260 - rand() * 520,
              rx: 22 + rand() * 30, // tipped back, rising toward the viewer
              ry: (rand() - 0.5) * 50,
              rz: (rand() - 0.5) * 28,
              s: 0.62 + rand() * 0.22,
            }));
            const sequence = order === "centre" ? centreOrder(items) : items.map((_, i) => i);

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: scope,
                // Pin from the top when the section fits, otherwise once its bottom reaches the viewport bottom.
                start: () => (scope.offsetHeight <= window.innerHeight ? "top top" : "bottom bottom"),
                end: () => `+=${window.innerHeight * pinLength}`,
                pin: true,
                scrub: 0.3, // Lenis already smooths the scroll; keep this tight so cards track the wheel
                anticipatePin: 1,
                fastScrollEnd: true,
                invalidateOnRefresh: true,
              },
            });

            sequence.forEach((idx, k) => {
              const el = items[idx];
              const s = seeds[idx];
              const at = k * STAGGER;
              tl.fromTo(el, { opacity: 0.18 }, { opacity: 1, duration: FLIGHT * 0.4, ease: "power1.out" }, at);
              tl.fromTo(
                el,
                {
                  x: () => s.x * window.innerWidth * 0.26 * spread,
                  y: () => s.y * window.innerHeight * 0.38 * spread,
                  z: s.z * spread,
                  rotationX: s.rx,
                  rotationY: s.ry,
                  rotation: s.rz,
                  scale: s.s,
                },
                { x: 0, y: 0, z: 0, rotationX: 0, rotationY: 0, rotation: 0, scale: 1, duration: FLIGHT, ease: "power4.out" },
                at,
              );
              const land = at + FLIGHT * 0.5;
              if (rings[idx]) {
                tl.fromTo(rings[idx], { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 0.07, ease: "none" }, land);
                tl.to(rings[idx], { opacity: 0, duration: 0.22, ease: "power1.in" }, land + 0.07);
              }
              if (pops[idx]) {
                tl.fromTo(pops[idx], { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.16, ease: "back.out(3)" }, land - 0.04);
              }
            });

            const alignedAt = (items.length - 1) * STAGGER + FLIGHT * 0.6;
            tl.addLabel("aligned", alignedAt);
            extend?.(tl, scope, alignedAt);
            // Short hold so the finished layout stays put before unpinning.
            tl.to({}, { duration: 0.25 });

            return () => {
              ScrollTrigger.removeEventListener("refreshInit", fitToViewport);
              if (fitEl) gsap.set(fitEl, { clearProps: "scale,transformOrigin,marginBottom,transform" });
            };
          } else if (mobile) {
            gsap.set(items, { opacity: 0, y: 40 });
            ScrollTrigger.batch(items, {
              start: "top 90%",
              onEnter: (batch) =>
                gsap.to(batch, { opacity: 1, y: 0, duration: 0.55, stagger: 0.07, ease: "power3.out", overwrite: true }),
              onLeaveBack: (batch) => gsap.to(batch, { opacity: 0, y: 40, duration: 0.3, overwrite: true }),
            });
            settle?.(scope);
          } else {
            settle?.(scope);
          }
        },
      );

      return () => mm.revert();
    },
    { scope: ref, dependencies: [itemSelector, seed, pinLength, spread, order] },
  );
}
