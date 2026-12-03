"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

let lenisInstance = null;

const NAV_OFFSET = -80;

/** Smoothly scroll to an element, selector or Y position (falls back to native scrolling). */
export function scrollToTarget(target, opts = {}) {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      offset: typeof target === "number" ? 0 : NAV_OFFSET,
      immediate: opts.immediate,
      duration: 1.2,
    });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: opts.immediate ? "auto" : "smooth" });
    return;
  }
  const el = typeof target === "string" ? document.querySelector(target) : target;
  el?.scrollIntoView({ behavior: opts.immediate ? "auto" : "smooth" });
}

/** Pause / resume page scrolling (used by modals and the mobile menu). */
export function setScrollLocked(locked) {
  if (lenisInstance) {
    if (locked) lenisInstance.stop();
    else lenisInstance.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

/**
 * Wraps the app in Lenis inertia scrolling, driven by GSAP's rAF ticker and synced with ScrollTrigger.
 * Disabled entirely when the user prefers reduced motion.
 */
export function SmoothScroll({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.13, smoothWheel: true });
    lenisInstance = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  // New route: jump to the top (or the hash target) and re-measure every ScrollTrigger.
  useEffect(() => {
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
      const hash = window.location.hash;
      const el = hash ? document.querySelector(hash) : null;
      if (el) scrollToTarget(el, { immediate: true });
      else lenisInstance?.scrollTo(0, { immediate: true });
    }, 80);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
