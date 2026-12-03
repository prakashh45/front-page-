import { cn, toneClasses } from "@/lib/utils";

/** Small rounded label, tinted by tone. */
export function Pill({ children, tone = "brand", className }) {
  const t = toneClasses[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-pill px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide",
        t.soft,
        t.text,
        className,
      )}
    >
      {children}
    </span>
  );
}
