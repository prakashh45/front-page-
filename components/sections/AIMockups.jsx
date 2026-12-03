"use client";

import { motion } from "framer-motion";
import { ArrowUp, Check, FileText, Sparkles, TriangleAlert, X } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * Small animated product illustrations for the AI stacking cards.
 * All sit on always-dark glass. They animate once when scrolled into view.
 */

const inView = { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.5 } };
const list = { hidden: {}, show: { transition: { staggerChildren: 0.18, delayChildren: 0.3 } } };
const row = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.45 } } };

function Panel({ children, className }) {
  return <div className={cn("glass-dark w-full rounded-2xl p-5 text-white", className)}>{children}</div>;
}

function Skeleton({ w }) {
  return (
    <span
      className="block h-2.5 animate-skeleton rounded-full bg-[linear-gradient(90deg,rgba(255,255,255,.08),rgba(255,255,255,.22),rgba(255,255,255,.08))] bg-[length:200%_100%]"
      style={{ width: w }}
    />
  );
}

export function TopicMock() {
  return (
    <Panel>
      <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5 text-sm">
        <Sparkles className="size-4 text-violet-300" aria-hidden />
        <span className="font-medium">Photosynthesis · Class 7 · Medium</span>
        <span className="h-4 w-px animate-caret bg-white" aria-hidden />
        <span className="ml-auto rounded-lg bg-brand-gradient px-2.5 py-1 text-xs font-bold">Generate</span>
      </div>
      <motion.ul {...inView} variants={list} className="mt-4 flex flex-col gap-2.5">
        {["Which gas is released during photosynthesis?", "Where does photosynthesis take place?", "What is chlorophyll's role?"].map((q, i) => (
          <motion.li key={q} variants={row} className="flex items-center gap-3 rounded-xl bg-white/[0.06] px-3 py-2.5 text-[13px]">
            <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-lg bg-violet/30 text-[11px] font-bold">Q{i + 1}</span>
            {q}
          </motion.li>
        ))}
      </motion.ul>
      <div className="mt-4 flex items-center justify-between text-xs text-white/70">
        <span className="rounded-pill bg-green/25 px-2.5 py-1 font-bold text-green-300">10 questions ready</span>
        <span>Generated in 8.4s</span>
      </div>
    </Panel>
  );
}

export function DocumentMock() {
  return (
    <Panel>
      <div className="flex items-center gap-3 rounded-xl bg-white/10 px-3 py-2.5">
        <span className="inline-flex size-9 items-center justify-center rounded-lg bg-blue/30 text-blue-300">
          <FileText className="size-5" aria-hidden />
        </span>
        <div className="flex-1">
          <p className="text-sm font-semibold">Chapter-5-Light.pdf</p>
          <p className="text-xs text-white/60">2.4 MB · 18 pages</p>
        </div>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-blue to-brand-400"
          initial={{ width: "8%" }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.6, ease: "easeInOut", delay: 0.2 }}
        />
      </div>
      <p className="mt-2 text-xs font-semibold text-white/70">Extracted 24 questions</p>
      <motion.ul {...inView} variants={list} className="mt-3 flex flex-col gap-2">
        {[
          { t: "MCQ", q: "Light travels in a ___ line." },
          { t: "True / False", q: "A plane mirror forms a real image." },
          { t: "Match", q: "Match the mirror to its use." },
        ].map((x) => (
          <motion.li key={x.q} variants={row} className="flex items-center gap-2.5 rounded-xl bg-white/[0.06] px-3 py-2 text-[13px]">
            <span className="rounded-md bg-blue/30 px-1.5 py-0.5 text-[10px] font-bold uppercase text-blue-200">{x.t}</span>
            {x.q}
          </motion.li>
        ))}
      </motion.ul>
    </Panel>
  );
}

export function NarratorMock() {
  return (
    <Panel>
      <div className="flex items-center gap-3">
        <span className="inline-flex size-10 items-center justify-center rounded-full bg-brand-gradient font-display text-sm font-bold">PS</span>
        <div className="flex-1">
          <p className="text-sm font-semibold">Priya Sharma · Class 10-A</p>
          <p className="text-xs text-white/60">Unit test · Mathematics</p>
        </div>
        <div className="flex rounded-pill bg-white/10 p-0.5 text-[11px] font-bold">
          <span className="rounded-pill bg-white px-2 py-0.5 text-brand-600">EN</span>
          <span className="px-2 py-0.5 text-white/70">हिं</span>
        </div>
      </div>
      <div className="mt-4 rounded-xl bg-white/[0.06] p-4">
        <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-pink-300">
          <Sparkles className="size-3.5" aria-hidden /> AI narrative
        </p>
        <motion.p
          className="mt-2 text-[13px] leading-relaxed text-white/85"
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          whileInView={{ clipPath: "inset(0 0% 0 0)" }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 2.2, ease: "linear", delay: 0.3 }}
        >
          Priya has improved significantly in Science. Algebra is still below class average — mainly quadratic equations. Two focused practice quizzes are recommended this week.
        </motion.p>
        <div className="mt-3 flex flex-col gap-2">
          <Skeleton w="85%" />
          <Skeleton w="60%" />
        </div>
      </div>
    </Panel>
  );
}

export function AdaptiveMock() {
  const answers = [true, true, false, true, true, true];
  return (
    <Panel>
      <p className="text-xs font-bold uppercase tracking-wider text-white/60">Difficulty</p>
      <div className="relative mt-3 grid grid-cols-5 gap-1.5">
        {[1, 2, 3, 4, 5].map((l) => (
          <span key={l} className={cn("h-2.5 rounded-full", l <= 4 ? "bg-gradient-to-r from-orange to-gold" : "bg-white/10")} />
        ))}
        <motion.span
          className="absolute -top-1.5 size-5 rounded-full border-2 border-white bg-orange shadow-[0_0_16px_rgba(234,88,12,.8)]"
          initial={{ left: "0%" }}
          whileInView={{ left: "72%" }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        />
      </div>
      <div className="mt-5 flex items-center justify-between rounded-xl bg-white/[0.06] px-3 py-2.5 text-sm">
        <span>Next question</span>
        <span className="inline-flex items-center gap-1 font-bold text-orange-300">
          <ArrowUp className="size-4" aria-hidden /> Level 4
        </span>
      </div>
      <p className="mt-4 text-xs font-bold uppercase tracking-wider text-white/60">Last 6 answers</p>
      <motion.ul {...inView} variants={list} className="mt-2 flex gap-2">
        {answers.map((ok, i) => (
          <motion.li
            key={i}
            variants={row}
            className={cn(
              "inline-flex size-8 items-center justify-center rounded-lg",
              ok ? "bg-green/25 text-green-300" : "bg-red-500/25 text-red-300",
            )}
          >
            {ok ? <Check className="size-4" strokeWidth={3} aria-hidden /> : <X className="size-4" strokeWidth={3} aria-hidden />}
          </motion.li>
        ))}
      </motion.ul>
    </Panel>
  );
}

export function GradingMock() {
  const rows = [
    { n: "Rahul M.", a: "Oxygen", ok: true, m: "+4" },
    { n: "Sneha P.", a: "Oxygen", ok: true, m: "+4" },
    { n: "Aarav K.", a: "Nitrogen", ok: false, m: "−1" },
  ];
  return (
    <Panel>
      <motion.ul {...inView} variants={list} className="flex flex-col gap-2">
        {rows.map((r) => (
          <motion.li key={r.n} variants={row} className="flex items-center gap-3 rounded-xl bg-white/[0.06] px-3 py-2.5 text-[13px]">
            <span
              className={cn(
                "inline-flex size-6 items-center justify-center rounded-full",
                r.ok ? "bg-green/25 text-green-300" : "bg-red-500/25 text-red-300",
              )}
            >
              {r.ok ? <Check className="size-3.5" strokeWidth={3} aria-hidden /> : <X className="size-3.5" strokeWidth={3} aria-hidden />}
            </span>
            <span className="w-20 font-semibold">{r.n}</span>
            <span className="flex-1 text-white/70">{r.a}</span>
            <span className={cn("font-bold tabular-nums", r.ok ? "text-green-300" : "text-red-300")}>{r.m}</span>
          </motion.li>
        ))}
      </motion.ul>
      <div className="mt-4 flex items-center justify-between rounded-xl bg-green/15 px-3 py-3">
        <span className="text-sm font-semibold">42 answers graded</span>
        <span className="text-xs font-bold text-green-300">in 0.3s</span>
      </div>
    </Panel>
  );
}

export function PredictiveMock() {
  return (
    <Panel>
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-wider text-white/60">Algebra · Class 10-A</p>
        <span className="rounded-pill bg-red-500/20 px-2.5 py-1 text-[11px] font-bold text-red-300">5 at risk</span>
      </div>
      <svg viewBox="0 0 300 90" className="mt-3 h-24 w-full" fill="none" aria-hidden>
        <defs>
          <linearGradient id="pred-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#6366F1" stopOpacity=".45" />
            <stop offset="1" stopColor="#6366F1" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 30 C 40 20, 70 28, 100 26 S 160 34, 190 44 S 250 66, 300 72 L300 90 L0 90Z" fill="url(#pred-fill)" />
        <motion.path
          d="M0 30 C 40 20, 70 28, 100 26 S 160 34, 190 44 S 250 66, 300 72"
          stroke="#818CF8"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.6, ease: "easeInOut", delay: 0.2 }}
        />
        <circle cx="300" cy="72" r="5" fill="#F87171" />
      </svg>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        className="mt-3 flex items-center gap-2.5 rounded-xl bg-red-500/15 px-3 py-2.5 text-[13px]"
      >
        <TriangleAlert className="size-4 shrink-0 text-red-300" aria-hidden />
        Rahul M. is trending down in quadratic equations
      </motion.div>
    </Panel>
  );
}

export const aiMockups = [TopicMock, DocumentMock, NarratorMock, AdaptiveMock, GradingMock, PredictiveMock];
