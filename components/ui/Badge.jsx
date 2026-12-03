import { cn } from "@/lib/utils";

/**
 * Rounded announcement badge. `shimmer` adds a light sweep across it.
 */
export function Badge({ children, shimmer = false, className }) {
  return (
    <span
      className={cn(
        "relative inline-flex items-center gap-2 overflow-hidden rounded-pill border border-brand/20 bg-brand/[0.07] px-4 py-1.5 text-[13px] font-semibold text-brand dark:border-brand-400/30 dark:bg-brand-400/10 dark:text-brand-300",
        className,
      )}
    >
      <span className="relative z-10">{children}</span>
      {shimmer && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shimmer bg-gradient-to-r from-transparent via-white/70 to-transparent dark:via-white/25"
        />
      )}
    </span>
  );
}
