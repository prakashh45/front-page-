"use client";

import { motion } from "framer-motion";

const letters = "Tuitx".split("");

/** Large, fully visible brand wordmark at the foot of the page; letters rise in when scrolled into view. */
export function FooterWordmark() {
  return (
    <div aria-hidden className="relative overflow-hidden px-4 pb-4 pt-2">
      <motion.p
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
        className="flex select-none justify-center font-display text-[clamp(96px,22vw,320px)] font-extrabold leading-[0.95] tracking-tight"
      >
        {letters.map((l, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { y: "60%", opacity: 0 },
              show: { y: "0%", opacity: 1, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="inline-block bg-[linear-gradient(180deg,rgba(99,102,241,.55),rgba(168,85,247,.2))] bg-clip-text pb-[0.08em] text-transparent dark:bg-[linear-gradient(180deg,rgba(129,140,248,.6),rgba(168,85,247,.18))]"
          >
            {l}
          </motion.span>
        ))}
      </motion.p>
    </div>
  );
}
