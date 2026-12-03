"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { scrollToTarget } from "@/components/providers/SmoothScroll";
import { cn } from "@/lib/utils";

const sections = [
  { id: "how-it-works", label: "Process" },
  { id: "features", label: "Features" },
  { id: "reports", label: "Reports" },
  { id: "ai", label: "AI" },
  { id: "pricing", label: "Pricing" },
  { id: "testimonials", label: "Reviews" },
];

/** Top of a section in page coordinates (pinned sections are measured by their pin-spacer). */
function sectionTop(el) {
  const box = el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;
  return box.getBoundingClientRect().top + window.scrollY;
}

/**
 * Floating frosted-glass pill dock at the bottom of the home page. Highlights the section in view
 * (scroll-spy) and jumps to a section on click. Hidden over the hero and near the footer.
 */
export function SectionDock() {
  const [active, setActive] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const probe = window.scrollY + window.innerHeight * 0.45;
      let current = null;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && sectionTop(el) <= probe) current = s.id;
      }
      const footer = document.querySelector("footer");
      const nearFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight - 40 : false;
      const first = document.getElementById(sections[0].id);
      const pastHero = first ? sectionTop(first) - window.innerHeight * 0.6 <= window.scrollY : false;
      setActive(current);
      setVisible(pastHero && !nearFooter);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Page sections"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className="fixed inset-x-0 bottom-5 z-40 hidden justify-center px-4 md:flex"
        >
          <ul className="glass-frost flex items-center gap-1 rounded-pill p-1.5 shadow-lift">
            {sections.map((s) => {
              const on = s.id === active;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => scrollToTarget(`#${s.id}`)}
                    aria-current={on ? "true" : undefined}
                    className={cn(
                      "relative rounded-pill px-4 py-2 text-sm font-semibold transition-colors",
                      on ? "text-white" : "text-muted hover:text-head",
                    )}
                  >
                    {on && (
                      <motion.span
                        layoutId="dock-active"
                        className="absolute inset-0 rounded-pill bg-brand-gradient shadow-glow"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative">{s.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
