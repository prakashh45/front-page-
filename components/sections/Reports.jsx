"use client";

import { motion } from "framer-motion";
import { reports } from "@/lib/content";
import { useReveal } from "@/hooks/useReveal";
import { IconTile } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ReportCard } from "./ReportCard";

/** Split section: differentiator copy + six bullets on the left, 3D-tilt report card on the right. */
export function Reports() {
  const { container, item } = useReveal({ stagger: 0.07 });
  return (
    <section id="reports" aria-labelledby="reports-title" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-20 size-[520px] rounded-full bg-violet/10 blur-[130px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <motion.div {...container}>
          <motion.div variants={item}>
            <Badge>{reports.badge}</Badge>
          </motion.div>
          <motion.h2
            variants={item}
            id="reports-title"
            className="mt-5 font-display text-3xl font-extrabold leading-[1.12] sm:text-4xl lg:text-[2.75rem]"
          >
            {reports.title}
          </motion.h2>
          <motion.p variants={item} className="mt-5 max-w-xl text-lg leading-relaxed">
            {reports.sub}
          </motion.p>

          <ul className="mt-9 grid gap-x-6 gap-y-6 sm:grid-cols-2">
            {reports.bullets.map((b) => (
              <motion.li key={b.title} variants={item} className="flex gap-3.5">
                <IconTile name={b.icon} tone={b.tone} size="sm" />
                <div>
                  <h3 className="font-sans text-[15px] font-bold tracking-normal">{b.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed">{b.body}</p>
                </div>
              </motion.li>
            ))}
          </ul>

          <motion.div variants={item} className="mt-10">
            <Button href={reports.cta.href} variant="outline" size="md">
              {reports.cta.label}
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, rotateY: -12 }}
          whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-md [perspective:1200px]"
        >
          <ReportCard />
        </motion.div>
      </div>
    </section>
  );
}
