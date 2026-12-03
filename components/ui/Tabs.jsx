"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Accessible tab list (arrow keys, Home/End) with an animated indicator.
 * tabs: [{ id, label }]. Render the active panel yourself and spread `tabPanelProps(idPrefix, id)` on it.
 */
export function Tabs({ tabs, value, onChange, className, label, idPrefix }) {
  const uid = idPrefix;
  const refs = useRef([]);

  const onKeyDown = (e, index) => {
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    else return;
    e.preventDefault();
    onChange(tabs[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn("inline-flex gap-1 rounded-pill border border-line bg-surface p-1 shadow-soft", className)}
    >
      {tabs.map((t, i) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`${uid}-tab-${t.id}`}
            aria-selected={active}
            aria-controls={`${uid}-panel-${t.id}`}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(t.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "relative rounded-pill px-5 py-2 text-sm font-semibold transition-colors",
              active ? "text-white" : "text-muted hover:text-head",
            )}
          >
            {active && (
              <motion.span
                layoutId={`${uid}-indicator`}
                className="absolute inset-0 rounded-pill bg-brand-gradient shadow-glow"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative">{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/** ARIA props for the panel that belongs to tab `id`. */
export function tabPanelProps(idPrefix, id) {
  return { role: "tabpanel", tabIndex: 0, id: `${idPrefix}-panel-${id}`, "aria-labelledby": `${idPrefix}-tab-${id}` };
}
