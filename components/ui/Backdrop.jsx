import { cn } from "@/lib/utils";

/**
 * Decorative section background: soft side glows plus thin orbit arcs and a dotted ring.
 * Purely visual (aria-hidden, pointer-events none).
 */
export function Backdrop({ glows = true, orbits = true, className }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {glows && (
        <>
          <div className="absolute -left-48 top-1/4 h-[70%] w-[420px] rounded-full bg-brand/20 blur-[120px] dark:bg-brand/25" />
          <div className="absolute -right-48 top-1/3 h-[70%] w-[420px] rounded-full bg-violet/20 blur-[120px] dark:bg-violet/20" />
        </>
      )}
      {orbits && (
        <svg
          className="absolute left-1/2 top-1/2 h-[130%] w-[130%] min-w-[1100px] -translate-x-1/2 -translate-y-1/2 text-line"
          viewBox="0 0 1400 1000"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
        >
          <ellipse cx="700" cy="560" rx="660" ry="330" stroke="currentColor" strokeWidth="1.2" />
          <ellipse cx="700" cy="560" rx="520" ry="260" stroke="currentColor" strokeWidth="1.2" />
          <ellipse cx="700" cy="560" rx="380" ry="190" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 10" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}
