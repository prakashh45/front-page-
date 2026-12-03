"use client";

import Link from "next/link";
import { useRef } from "react";
import { features } from "@/lib/content";
import { useScatterAlign } from "@/hooks/useScatterAlign";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Backdrop } from "@/components/ui/Backdrop";
import { FeatureCard } from "./FeatureCard";

/** Once the grid has formed, a band of light sweeps across it. */
function sweepAcross(tl, scope, at) {
  const sweep = scope.querySelector("[data-sweep]");
  if (!sweep) return;
  tl.fromTo(sweep, { xPercent: -120, opacity: 0 }, { xPercent: 120, duration: 0.45, ease: "power1.inOut" }, at);
  tl.to(sweep, { opacity: 1, duration: 0.08, ease: "none" }, at);
  tl.to(sweep, { opacity: 0, duration: 0.1, ease: "none" }, at + 0.35);
}

/**
 * PLATFORM FEATURES: nine cards start as a scattered 3D cloud and converge, centre-out,
 * into a 3-column grid as the pinned section is scrolled; each locks in with a glow.
 */
export function Features() {
  const ref = useRef(null);
  useScatterAlign(ref, { seed: 29, pinLength: 1, spread: 1.1, order: "centre", extend: sweepAcross });

  return (
    <section
      ref={ref}
      id="features"
      aria-labelledby="features-title"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-bg-2/60 py-20 min-[960px]:pb-8 min-[960px]:pt-24"
    >
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      <Backdrop orbits={false} />
      <div data-fit className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Heading stays above the flying cards. */}
        <div className="relative z-20">
          <SectionHeading
            eyebrow={features.eyebrow}
            title={<span id="features-title">{features.title}</span>}
            sub={features.sub}
          />
        </div>

        <div className="relative mt-12">
          <div className="grid gap-4 [perspective:1600px] sm:grid-cols-2 lg:grid-cols-3">
            {features.items.map((f) => (
              <div key={f.id} data-scatter className="preserve-3d relative will-change-transform">
                <FeatureCard feature={f} compact />
                <span
                  data-lock-ring
                  aria-hidden
                  className="pointer-events-none absolute -inset-px rounded-card opacity-0 ring-2 ring-brand-400 shadow-[0_0_44px_-6px_rgba(99,102,241,.75)]"
                />
              </div>
            ))}
          </div>
          {/* light sweep across the finished grid */}
          <div aria-hidden className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-card">
            <div
              data-sweep
              className="absolute inset-y-0 left-0 w-full opacity-0 bg-[linear-gradient(100deg,transparent_35%,rgba(255,255,255,.55)_50%,transparent_65%)] mix-blend-overlay dark:bg-[linear-gradient(100deg,transparent_35%,rgba(165,180,252,.25)_50%,transparent_65%)] dark:mix-blend-screen"
            />
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            href={features.link.href}
            className="inline-flex items-center gap-1 font-semibold text-brand transition-colors hover:text-brand-600 dark:text-brand-300"
          >
            {features.link.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
