"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { useFinePointer, usePrefersReducedMotion } from "@/hooks/useMediaQuery";

const surface = "rounded-card border border-line bg-surface shadow-soft";

/** Plain design-system card. */
export function Card({ children, className, as: Tag = "div", ...rest }) {
  return (
    <Tag className={cn(surface, className)} {...rest}>
      {children}
    </Tag>
  );
}

/**
 * Card that tilts in 3D toward the cursor with a moving glare.
 * Falls back to a flat card on touch devices and with reduced motion.
 */
export function TiltCard({ children, className, max = 10, glare = true, ...rest }) {
  const ref = useRef(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const enabled = fine && !reduced;

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 220, damping: 20 });
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 220, damping: 20 });
  const glareX = useTransform(px, (v) => `${v * 100}%`);
  const glareY = useTransform(py, (v) => `${v * 100}%`);
  const glareBg = useTransform(
    [glareX, glareY],
    ([x, y]) => `radial-gradient(420px circle at ${x} ${y}, rgba(255,255,255,.18), transparent 45%)`,
  );

  const onMove = (e) => {
    if (!enabled || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={enabled ? { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" } : undefined}
        className={cn(surface, "relative h-full overflow-hidden", className)}
        {...rest}
      >
        {children}
        {glare && enabled && (
          <motion.span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: glareBg }} />
        )}
      </motion.div>
    </div>
  );
}
