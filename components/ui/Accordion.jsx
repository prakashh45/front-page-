"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** Accordion: items = [{ q, a }]. One item open at a time. */
export function Accordion({ items, className }) {
  const [open, setOpen] = useState(0);
  const uid = useId();

  return (
    <div className={cn("divide-y divide-line overflow-hidden rounded-card border border-line bg-surface shadow-soft", className)}>
      {items.map((it, i) => {
        const isOpen = open === i;
        const btnId = `${uid}-q-${i}`;
        const panelId = `${uid}-a-${i}`;
        return (
          <div key={it.q}>
            <h3 className="font-sans text-base tracking-normal">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-head transition-colors hover:bg-bg-2/60"
              >
                {it.q}
                <ChevronDown
                  aria-hidden
                  className={cn("size-5 shrink-0 text-muted transition-transform duration-300", isOpen && "rotate-180 text-brand")}
                />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 leading-relaxed">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
