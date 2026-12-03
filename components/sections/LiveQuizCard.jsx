"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Trophy, Users } from "lucide-react";
import { hero } from "@/lib/content";
import { useLiveQuiz } from "@/hooks/useLiveQuiz";
import { cn } from "@/lib/utils";

const q = hero.quiz;
const medal = ["bg-gold", "bg-slate-400", "bg-orange"];

/** Glass "live quiz" card layered over the hero 3D object. All state comes from useLiveQuiz. */
export function LiveQuizCard({ className }) {
  const { seconds, timeLabel, progress, leaderboard, maxScore, showToast, selected, setSelected } = useLiveQuiz();
  const urgent = seconds <= 5;

  return (
    <div className={cn("relative", className)}>
      <div className="glass relative rounded-card p-5 shadow-lift sm:p-6">
        {/* header */}
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-pill bg-brand/10 px-3 py-1 text-xs font-bold text-brand dark:bg-brand-400/15 dark:text-brand-300">
            <span className="size-2 animate-live-dot rounded-full bg-red-500" aria-hidden />⚡ LIVE — {q.code}
          </span>
          <span
            className={cn(
              "rounded-pill px-3 py-1 font-mono text-sm font-bold tabular-nums transition-colors",
              urgent ? "bg-red-500 text-white" : "bg-red-500/10 text-red-600 dark:text-red-400",
            )}
            aria-label={`Time left ${timeLabel}`}
          >
            {timeLabel}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs font-semibold">
          <span className="text-muted">
            Q{q.questionIndex} / {q.questionTotal} — {q.subject}
          </span>
          <span className="text-gold">{q.points} pts</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-bg-2" aria-hidden>
          <motion.div
            className="h-full rounded-full bg-brand-gradient"
            animate={{ width: `${Math.max(4, progress * 100)}%` }}
            transition={{ duration: 0.9, ease: "linear" }}
          />
        </div>

        <p className="mt-4 font-display text-[17px] font-bold leading-snug text-head">{q.question}</p>

        <div className="mt-4 grid grid-cols-2 gap-2.5" role="radiogroup" aria-label="Answer options">
          {q.options.map((o) => {
            const active = o.key === selected;
            return (
              <motion.button
                key={o.key}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSelected(o.key)}
                whileTap={{ scale: 0.96 }}
                className={cn(
                  "flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-[13px] font-semibold transition-colors",
                  active
                    ? "border-transparent bg-brand-gradient text-white shadow-glow"
                    : "border-line bg-surface/80 text-head hover:border-brand/40",
                )}
              >
                <span
                  className={cn(
                    "inline-flex size-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold",
                    active ? "bg-white/20" : "bg-bg-2 text-muted",
                  )}
                >
                  {o.key}
                </span>
                {o.label}
              </motion.button>
            );
          })}
        </div>

        {/* leaderboard */}
        <div className="mt-5 rounded-2xl border border-line bg-surface/60 p-3.5">
          <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted">
            <Trophy className="size-3.5 text-gold" aria-hidden /> Leaderboard
          </p>
          <ul className="flex flex-col gap-2">
            {leaderboard.map((r, i) => (
              <motion.li key={r.name} layout transition={{ type: "spring", stiffness: 400, damping: 34 }} className="flex items-center gap-2.5 text-[13px]">
                <span className={cn("inline-flex size-5 items-center justify-center rounded-full text-[10px] font-bold text-white", medal[i])}>
                  {i + 1}
                </span>
                <span className="w-16 shrink-0 font-semibold text-head">{r.name}</span>
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-bg-2">
                  <motion.span
                    className="block h-full rounded-full bg-gradient-to-r from-brand-400 to-violet"
                    animate={{ width: `${(r.score / maxScore) * 100}%` }}
                    transition={{ duration: 0.8 }}
                  />
                </span>
                <span className="w-10 text-right font-bold tabular-nums text-head">{r.score}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* floating pills */}
      <div className="absolute -left-3 -top-5 animate-float sm:-left-8">
        <span className="inline-flex items-center gap-2 rounded-pill bg-green px-3.5 py-2 text-xs font-bold text-white shadow-lift">
          <Users className="size-3.5" aria-hidden />
          {q.livePill}
        </span>
      </div>
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="absolute -bottom-6 -right-2 sm:-right-8"
            role="status"
          >
            <span className="inline-flex items-center gap-2 rounded-pill bg-gold px-4 py-2.5 text-xs font-bold text-[#3b2601] shadow-lift">
              {q.badgeToast}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
