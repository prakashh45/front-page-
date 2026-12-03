"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { featureFilters, features } from "@/lib/content";
import { cn } from "@/lib/utils";
import { FeatureCard } from "@/components/sections/FeatureCard";

function FeatureGrid({ initial }) {
  const [filter, setFilter] = useState(initial);
  const shown = features.items.filter((f) => filter === "All" || f.category === filter);

  return (
    <>
      <div role="group" aria-label="Filter features" className="flex flex-wrap justify-center gap-2">
        {featureFilters.map((f) => {
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={cn(
                "relative rounded-pill border px-5 py-2 text-sm font-semibold transition-colors",
                active ? "border-transparent text-white" : "border-line bg-surface text-muted hover:text-head",
              )}
            >
              {active && (
                <motion.span
                  layoutId="feature-chip"
                  className="absolute inset-0 rounded-pill bg-brand-gradient shadow-glow"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative">{f}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} features
      </p>
      <motion.ul layout className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((f) => (
            <motion.li
              key={f.id}
              layout
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <FeatureCard feature={f} detailed />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}

function FromSearchParams() {
  const params = useSearchParams();
  const q = params.get("filter");
  const initial = featureFilters.includes(q) ? q : "All";
  return <FeatureGrid key={initial} initial={initial} />;
}

/** Filterable grid of all nine features. `?filter=AI` preselects a chip. */
export function FeaturesExplorer() {
  return (
    <Suspense fallback={<FeatureGrid initial="All" />}>
      <FromSearchParams />
    </Suspense>
  );
}
