import { Check } from "lucide-react";
import { IconTile } from "@/components/ui/Icon";
import { Pill } from "@/components/ui/Pill";
import { cn } from "@/lib/utils";

/** Feature card: tinted icon, pill tag, title, one line. `detailed` adds the detail bullets (features page). */
export function FeatureCard({ feature, detailed = false, compact = false, className }) {
  const usp = feature.id === "deep-reports";
  return (
    <article
      id={detailed ? feature.id : undefined}
      className={cn(
        "group relative flex h-full flex-col rounded-card border bg-surface shadow-soft transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-lift",
        usp ? "border-brand/40 ring-1 ring-brand/20" : "border-line hover:border-brand/30",
        compact ? "p-5" : "p-7",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <IconTile name={feature.icon} tone={feature.tone} size={compact ? "md" : "lg"} />
        <Pill tone={usp ? "brand" : feature.tone}>{feature.tag}</Pill>
      </div>
      <h3 className={cn("font-bold", compact ? "mt-4 text-base" : "mt-6 text-lg")}>{feature.title}</h3>
      <p className={cn("leading-relaxed", compact ? "mt-1.5 text-[13.5px]" : "mt-2.5 text-[15px]")}>{feature.body}</p>
      {detailed && (
        <ul className="mt-5 flex flex-col gap-2.5 border-t border-line pt-5 text-sm">
          {feature.details.map((d) => (
            <li key={d} className="flex gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-green" strokeWidth={3} aria-hidden />
              {d}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
