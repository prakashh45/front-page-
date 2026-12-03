"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BarChart3, Pause, Play, Radio, Sparkles, X } from "lucide-react";
import { hero } from "@/lib/content";
import { setScrollLocked } from "@/components/providers/SmoothScroll";

const scenes = [
  { icon: Sparkles, title: "1. Create with AI", body: "“Photosynthesis, Class 7, 10 questions” → a full quiz in 10 seconds." },
  { icon: Radio, title: "2. Go live", body: "Students join with code ABC123 and battle on a live leaderboard." },
  { icon: BarChart3, title: "3. Get the report", body: "Per-student insights and parent-ready PDF report cards, instantly." },
];

/** "Watch Demo" modal: a 16:9 video frame with a playable storyboard walkthrough. */
export function DemoModal({ open, onClose }) {
  const [playing, setPlaying] = useState(false);
  const [scene, setScene] = useState(0);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setScrollLocked(true);
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      setScrollLocked(false);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !playing) return;
    const id = window.setInterval(() => setScene((s) => (s + 1) % scenes.length), 2600);
    return () => window.clearInterval(id);
  }, [open, playing]);

  const Current = scenes[scene].icon;

  return (
    <AnimatePresence onExitComplete={() => { setPlaying(false); setScene(0); }}>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.18 } }}
        >
          <button
            type="button"
            aria-label="Close demo"
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 bg-[#05060d]/75 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-title"
            initial={{ opacity: 0, y: 30, scale: 0.95, rotateX: 12 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 20, scale: 0.97, transition: { duration: 0.18 } }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="relative w-full max-w-4xl overflow-hidden rounded-card border border-white/10 bg-[#0F1120] shadow-glow-lg"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <h2 id="demo-title" className="font-sans text-sm font-semibold tracking-normal text-white">
                {hero.demo.title}
              </h2>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close demo"
                className="inline-flex size-9 items-center justify-center rounded-btn text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>

            <div className="relative aspect-video w-full overflow-hidden bg-[radial-gradient(ellipse_at_top,#312E81,#0A0C16_70%)]">
              <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
              <AnimatePresence mode="wait">
                {playing ? (
                  <motion.div
                    key={scene}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -24 }}
                    transition={{ duration: 0.45 }}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-8 text-center"
                  >
                    <span className="inline-flex size-16 items-center justify-center rounded-2xl bg-brand-gradient shadow-glow">
                      <Current className="size-8 text-white" aria-hidden />
                    </span>
                    <p className="font-display text-2xl font-bold text-white sm:text-3xl">{scenes[scene].title}</p>
                    <p className="max-w-md text-white/75">{scenes[scene].body}</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="poster"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-8 text-center"
                  >
                    <p className="max-w-md text-white/80">{hero.demo.caption}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="absolute inset-x-0 bottom-0 flex items-center gap-4 bg-gradient-to-t from-black/60 to-transparent px-5 pb-4 pt-10">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? "Pause demo" : "Play demo"}
                  className="inline-flex size-11 items-center justify-center rounded-full bg-white text-brand-600 shadow-lift transition hover:scale-105"
                >
                  {playing ? <Pause className="size-5" aria-hidden /> : <Play className="ml-0.5 size-5" aria-hidden />}
                </button>
                <div className="flex flex-1 gap-1.5" aria-hidden>
                  {scenes.map((s, i) => (
                    <span key={s.title} className="h-1 flex-1 overflow-hidden rounded-full bg-white/20">
                      <motion.span
                        className="block h-full bg-white"
                        initial={false}
                        animate={{ width: !playing ? "0%" : i < scene ? "100%" : i === scene ? "100%" : "0%" }}
                        transition={{ duration: playing && i === scene ? 2.5 : 0.2, ease: "linear" }}
                      />
                    </span>
                  ))}
                </div>
                <span className="text-xs font-semibold tabular-nums text-white/80">{hero.demo.duration}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
