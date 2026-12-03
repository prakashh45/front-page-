"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { nav } from "@/lib/content";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/utils";

/** "GB EN" language chip with a dropdown (EN, HI, MR). */
export function LanguageMenu({ className }) {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("EN");
  const ref = useRef(null);
  const { toast } = useToast();
  const current = nav.languages.find((l) => l.code === code) ?? nav.languages[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (lang) => {
    setCode(lang.code);
    setOpen(false);
    toast(`Language set to ${lang.label}`, "info");
  };

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${current.label}`}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-10 items-center gap-1.5 rounded-btn border border-line bg-surface/70 px-3 text-sm font-semibold text-head transition-colors hover:border-brand/40"
      >
        <span className="text-[11px] font-bold text-muted">{current.flag}</span>
        {current.code}
        <ChevronDown className={cn("size-4 text-muted transition-transform", open && "rotate-180")} aria-hidden />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label="Choose language"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 top-12 z-50 w-48 origin-top-right rounded-btn border border-line bg-surface p-1.5 shadow-lift"
          >
            {nav.languages.map((l) => (
              <li key={l.code} role="option" aria-selected={l.code === code}>
                <button
                  type="button"
                  onClick={() => choose(l)}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-head transition-colors hover:bg-bg-2"
                >
                  <span className="w-6 text-[11px] font-bold text-muted">{l.code}</span>
                  <span className="flex-1">{l.label}</span>
                  {l.code === code && <Check className="size-4 text-brand" aria-hidden />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
