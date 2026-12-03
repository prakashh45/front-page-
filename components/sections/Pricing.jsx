"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { pricing } from "@/lib/content";
import { useReveal } from "@/hooks/useReveal";
import { cn, formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Toggle } from "@/components/ui/Toggle";
import { Backdrop } from "@/components/ui/Backdrop";

function Price({ plan, annual }) {
  const value = annual ? plan.annual : plan.annual / 10;
  const unit = plan.forever ? "forever" : annual ? "/year" : "/month";
  const label = formatINR(value);
  return (
    <div className="flex items-baseline gap-1.5">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={label}
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -18, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="font-display text-4xl font-extrabold text-head"
        >
          {label}
        </motion.span>
      </AnimatePresence>
      <span className="text-sm font-medium">{unit}</span>
    </div>
  );
}

/** Four plan cards with a Monthly / Annual toggle. `showLink` adds the comparison link (home page). */
export function Pricing({ showLink = true, headingAs = "h2" }) {
  const [annual, setAnnual] = useState(true);
  const { container, item } = useReveal({ stagger: 0.1 });

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="relative overflow-hidden py-24 sm:py-32">
      <Backdrop />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          as={headingAs}
          eyebrow={pricing.eyebrow}
          title={<span id="pricing-title">{pricing.title}</span>}
          sub={pricing.sub}
        >
          <Toggle
            className="mt-3"
            checked={annual}
            onChange={setAnnual}
            leftLabel="Monthly"
            rightLabel="Annual"
            label="Bill annually"
          />
        </SectionHeading>

        <motion.ul {...container} className="mt-14 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {pricing.plans.map((p) => (
            <motion.li key={p.id} variants={item} className={cn("relative", p.popular && "lg:-translate-y-4")}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-card border p-7",
                  p.popular
                    ? "animate-pulse-glow border-brand/50 bg-surface ring-1 ring-brand/30"
                    : "glass shadow-soft transition-shadow duration-300 hover:shadow-lift",
                )}
              >
                {p.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-pill bg-brand-gradient px-4 py-1 text-xs font-bold text-white shadow-glow">
                    {pricing.popularLabel}
                  </span>
                )}
                <h3 className="font-sans text-sm font-bold tracking-[0.18em] text-brand dark:text-brand-300">{p.name}</h3>
                <div className="mt-4">
                  <Price plan={p} annual={annual} />
                </div>
                <ul className="mt-7 flex flex-1 flex-col gap-3 text-[15px]">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-green/12 text-green">
                        <Check className="size-3" strokeWidth={3.2} aria-hidden />
                      </span>
                      <span className="text-head/85">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  href={p.cta.href}
                  variant={p.popular ? "primary" : "ghost"}
                  magnetic={p.popular}
                  className="mt-8 w-full"
                >
                  {p.cta.label}
                </Button>
              </div>
            </motion.li>
          ))}
        </motion.ul>

        {showLink && (
          <div className="mt-12 text-center">
            <Link
              href={pricing.link.href}
              className="font-semibold text-brand transition-colors hover:text-brand-600 dark:text-brand-300"
            >
              {pricing.link.label}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
