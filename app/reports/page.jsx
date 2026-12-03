import { reports, reportsPage } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/Icon";
import { ReportSamples } from "@/components/pages/ReportSamples";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata = {
  title: "Report Samples",
  description:
    "See Tuitx student, class and school reports: score trends, topic drilldowns, AI narrative insights and parent-ready PDF report cards.",
  alternates: { canonical: "/reports" },
  openGraph: { title: "Tuitx Report Samples", url: "/reports" },
};

export default function ReportsPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-36">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-10 h-80 w-[760px] -translate-x-1/2 rounded-full bg-violet/15 blur-[120px]" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading as="h1" eyebrow={reportsPage.eyebrow} title={reportsPage.title} sub={reportsPage.sub} />
          <div className="mt-12">
            <ReportSamples />
          </div>
        </div>
      </section>

      <section aria-labelledby="included-title" className="pb-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="included-title" className="text-center font-display text-2xl font-bold sm:text-3xl">
            Included in every Tuitx report
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reports.bullets.map((b) => (
              <li key={b.title} className="flex gap-4 rounded-card border border-line bg-surface p-6 shadow-soft">
                <IconTile name={b.icon} tone={b.tone} />
                <div>
                  <h3 className="font-sans text-base font-bold tracking-normal">{b.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed">{b.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
