"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { nav } from "@/lib/content";
import { Button, handleHashLink } from "@/components/ui/Button";
import { setScrollLocked } from "@/components/providers/SmoothScroll";
import { Logo } from "./Logo";
import { LanguageMenu } from "./LanguageMenu";

/** Full-screen slide-in menu for screens below 960px. */
export function MobileMenu({ open, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setScrollLocked(true);
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    const onResize = () => window.innerWidth >= 960 && onClose();
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      setScrollLocked(false);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", stiffness: 320, damping: 36 }}
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-bg px-4 pb-8 pt-4 sm:px-6"
          data-lenis-prevent
        >
          <div aria-hidden className="pointer-events-none absolute -right-24 top-20 size-72 rounded-full bg-brand/20 blur-3xl" />
          <div className="relative flex items-center justify-between">
            <Logo onClick={onClose} />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="inline-flex size-10 items-center justify-center rounded-btn border border-line bg-surface text-head"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>

          <motion.ul
            className="relative mt-10 flex flex-col"
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } } }}
          >
            {nav.links.map((l) => (
              <motion.li
                key={l.href}
                variants={{ hidden: { opacity: 0, x: 30 }, show: { opacity: 1, x: 0 } }}
                className="border-b border-line"
              >
                <Link
                  href={l.href}
                  onClick={(e) => {
                    onClose();
                    handleHashLink(e, l.href);
                  }}
                  className="flex items-center justify-between py-5 font-display text-2xl font-bold text-head"
                >
                  {l.label}
                  <ArrowRight className="size-5 text-brand" aria-hidden />
                </Link>
              </motion.li>
            ))}
          </motion.ul>

          <div className="relative mt-8 flex items-center justify-between">
            <span className="text-sm font-medium">Language</span>
            <LanguageMenu />
          </div>

          <div className="relative mt-auto flex flex-col gap-3 pt-10">
            <Button href={nav.login.href} variant="ghost" size="lg" onClick={onClose}>
              {nav.login.label}
            </Button>
            <Button href={nav.cta.href} size="lg" onClick={onClose}>
              {nav.cta.label}
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
