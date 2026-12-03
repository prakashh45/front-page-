import { Check, Minus } from "lucide-react";
import { comparison, faqs, pricing } from "@/lib/content";
import { formatINR } from "@/lib/utils";
import { Pricing } from "@/components/sections/Pricing";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata = {
  title: "Pricing",
  description:
    "Compare Tuitx Free, Plus, Pro and Enterprise plans. Annual plans for schools and coaching institutes with no hidden fees.",
  alternates: { canonical: "/pricing" },
  openGraph: { title: "Tuitx Pricing", url: "/pricing" },
};

function Cell({ value }) {
  if (value === true)
    return (
      <span className="inline-flex size-6 items-center justify-center rounded-full bg-green/12 text-green">
        <Check className="size-3.5" strokeWidth={3} aria-label="Included" />
      </span>
    );
  if (value === false) return <Minus className="mx-auto size-4 text-muted/60" aria-label="Not included" />;
  return <span className="text-sm font-semibold text-head">{value}</span>;
}

export default function PricingPage() {
  return (
    <>
      <div className="pt-12">
        <Pricing showLink={false} headingAs="h1" />
      </div>

      <section aria-labelledby="compare-title" className="pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="compare-title" className="text-center font-display text-3xl font-extrabold sm:text-4xl">
            Compare every plan
          </h2>
          <div className="mt-10 rounded-card border border-line bg-surface shadow-soft">
            {/* Horizontal scroll on small screens; on desktop the table fits, so the header can stick to the viewport. */}
            <div className="overflow-x-auto lg:overflow-visible">
              <table className="w-full min-w-[720px] border-separate border-spacing-0 text-left">
                <caption className="sr-only">Feature comparison across Free, Plus, Pro and Enterprise plans</caption>
                <thead>
                  <tr>
                    <th scope="col" className="sticky top-[84px] z-10 rounded-tl-card border-b border-line bg-surface/95 px-6 py-5 text-sm font-semibold text-muted backdrop-blur">
                      Features
                    </th>
                    {pricing.plans.map((p, i) => (
                      <th
                        key={p.id}
                        scope="col"
                        className={`sticky top-[84px] z-10 border-b border-line bg-surface/95 px-4 py-5 text-center backdrop-blur ${i === pricing.plans.length - 1 ? "rounded-tr-card" : ""}`}
                      >
                        <span className={`block text-sm font-bold tracking-[0.14em] ${p.popular ? "text-brand dark:text-brand-300" : "text-head"}`}>
                          {p.name}
                        </span>
                        <span className="mt-1 block text-xs font-medium text-muted">
                          {formatINR(p.annual)} {p.forever ? "forever" : "/year"}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                {comparison.map((g) => (
                  <tbody key={g.group}>
                    <tr>
                      <th colSpan={5} scope="colgroup" className="bg-bg-2/70 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-brand dark:text-brand-300">
                        {g.group}
                      </th>
                    </tr>
                    {g.rows.map((r) => (
                      <tr key={r.label} className="transition-colors hover:bg-bg-2/40">
                        <th scope="row" className="border-b border-line px-6 py-4 text-[15px] font-medium text-head/85">
                          {r.label}
                        </th>
                        {r.values.map((v, i) => (
                          <td key={i} className={`border-b border-line px-4 py-4 text-center ${pricing.plans[i].popular ? "bg-brand/[0.04]" : ""}`}>
                            <Cell value={v} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                ))}
                <tfoot>
                  <tr>
                    <td className="px-6 py-6" />
                    {pricing.plans.map((p) => (
                      <td key={p.id} className="px-3 py-6 text-center">
                        <Button href={p.cta.href} variant={p.popular ? "primary" : "ghost"} size="sm" magnetic={false}>
                          {p.cta.label}
                        </Button>
                      </td>
                    ))}
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="pb-8">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 id="faq-title" className="text-center font-display text-3xl font-extrabold sm:text-4xl">
            Frequently asked questions
          </h2>
          <Accordion items={faqs} className="mt-10" />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
