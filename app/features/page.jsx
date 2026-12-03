import { featuresPage } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeaturesExplorer } from "@/components/pages/FeaturesExplorer";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata = {
  title: "Features",
  description:
    "AI quiz generator, live quiz sessions, deep reports, gamification, 9 Indian languages, exam security and more — every Tuitx feature in one place.",
  alternates: { canonical: "/features" },
  openGraph: { title: "Tuitx Features", url: "/features" },
};

export default function FeaturesPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-36">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-10 h-80 w-[760px] -translate-x-1/2 rounded-full bg-brand/15 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading as="h1" eyebrow={featuresPage.eyebrow} title={featuresPage.title} sub={featuresPage.sub} />
          <div className="mt-12">
            <FeaturesExplorer />
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
