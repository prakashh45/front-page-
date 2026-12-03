"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { reportsPage } from "@/lib/content";
import { Tabs, tabPanelProps } from "@/components/ui/Tabs";

const colors = ["from-brand-400 to-violet", "from-blue to-brand-400", "from-green to-emerald-400", "from-orange to-gold", "from-pink to-violet"];

/** Report samples with Student / Class / School tabs, each with its own bars and AI insight. */
export function ReportSamples() {
  const [tab, setTab] = useState(reportsPage.tabs[0].id);
  const data = reportsPage.tabs.find((t) => t.id === tab) ?? reportsPage.tabs[0];

  return (
    <div className="flex flex-col items-center">
      <Tabs
        idPrefix="report"
        label="Report level"
        tabs={reportsPage.tabs.map(({ id, label }) => ({ id, label }))}
        value={tab}
        onChange={setTab}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={data.id}
          {...tabPanelProps("report", data.id)}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid w-full gap-5 rounded-card border border-line bg-surface p-6 shadow-lift sm:p-8 lg:grid-cols-[1fr_1.2fr]"
        >
          <div className="flex flex-col">
            <p className="text-sm font-semibold text-brand dark:text-brand-300">{data.meta}</p>
            <h2 className="mt-1 text-2xl font-bold">{data.heading}</h2>
            <div className="mt-6 flex items-end gap-3">
              <span className="font-display text-6xl font-extrabold leading-none text-head">{data.headline.value}</span>
              <span className="mb-1.5 text-sm">{data.headline.label}</span>
            </div>
            <span className="mt-3 w-fit rounded-pill bg-green/12 px-3 py-1 text-xs font-bold text-green">{data.headline.delta}</span>
            <dl className="mt-8 grid grid-cols-3 gap-3">
              {data.kpis.map((k) => (
                <div key={k.label} className="rounded-2xl bg-bg-2 p-3.5">
                  <dt className="text-xs">{k.label}</dt>
                  <dd className="mt-1 font-display text-lg font-bold text-head">{k.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col gap-6">
            <ul className="flex flex-col gap-4">
              {data.bars.map((b, i) => (
                <li key={b.label}>
                  <div className="mb-1.5 flex justify-between text-sm font-semibold">
                    <span className="text-head">{b.label}</span>
                    <span className="tabular-nums">{b.value}%</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-bg-2" role="meter" aria-label={b.label} aria-valuenow={b.value} aria-valuemin={0} aria-valuemax={100}>
                    <motion.div
                      className={`h-full rounded-full bg-gradient-to-r ${colors[i % colors.length]}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${b.value}%` }}
                      transition={{ duration: 1, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl border border-brand/20 bg-brand/[0.06] p-5 dark:bg-brand-400/10">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand dark:text-brand-300">
                <Sparkles className="size-3.5" aria-hidden /> AI Insight
              </p>
              <p className="mt-2 leading-relaxed text-head/85">{data.insight}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
