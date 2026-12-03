"use client";

import Link from "next/link";
import { useRef } from "react";
import { useMagnetic } from "@/hooks/useMagnetic";
import { scrollToTarget } from "@/components/providers/SmoothScroll";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-brand-gradient text-white shadow-glow hover:shadow-glow-lg hover:brightness-110 active:brightness-95",
  ghost: "border border-line bg-surface/70 text-head backdrop-blur hover:border-brand/40 hover:bg-surface",
  outline: "border border-brand/40 text-brand hover:bg-brand/10 dark:text-brand-300",
  white: "bg-white text-brand-600 shadow-lift hover:bg-white/90",
  glass: "border border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20",
};

const sizes = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-[52px] px-7 text-base",
};

const base =
  "relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-btn font-semibold transition-[background,box-shadow,filter,border-color,color] duration-200 disabled:pointer-events-none disabled:opacity-60";

/** Handles "/#section" links: smooth-scroll via Lenis when already on the home page. */
export function handleHashLink(e, href) {
  if (e.defaultPrevented || !href.startsWith("/#") || window.location.pathname !== "/") return;
  e.preventDefault();
  scrollToTarget(href.slice(1));
  window.history.replaceState(null, "", href);
}

/**
 * Button or link with design-system variants. Primary buttons drift toward the cursor (magnetic).
 * Pass `href` to render a link (internal → next/link, http/mailto/tel → <a>).
 */
export function Button({ variant = "primary", size = "md", magnetic, className, children, href, onClick, type, ...rest }) {
  const ref = useRef(null);
  useMagnetic(ref, 0.25, magnetic ?? variant === "primary");
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href !== undefined) {
    if (/^(https?:|mailto:|tel:)/.test(href)) {
      const ext = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
      return (
        <a ref={ref} href={href} className={classes} onClick={onClick} {...ext} {...rest}>
          {children}
        </a>
      );
    }
    return (
      <Link
        ref={ref}
        href={href}
        className={classes}
        onClick={(e) => {
          onClick?.(e);
          handleHashLink(e, href);
        }}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  return (
    <button ref={ref} type={type ?? "button"} className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
