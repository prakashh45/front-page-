import { about } from "@/lib/content";
import { initials } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata = {
  title: "About",
  description:
    "Tuitx is on a mission to give every teacher in India the insight of a personal tutor. Meet the team and the values behind the platform.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Tuitx", url: "/about" },
};

const avatarTones = [
  "from-brand-400 to-brand-600",
  "from-violet to-pink",
  "from-blue to-brand-400",
  "from-green to-emerald-500",
  "from-orange to-gold",
  "from-pink to-violet",
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-36">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-10 h-80 w-[760px] -translate-x-1/2 rounded-full bg-brand/15 blur-[120px]" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHeading as="h1" eyebrow={about.eyebrow} title={about.title} />
          <blockquote className="mx-auto mt-10 max-w-3xl rounded-card border border-line bg-surface p-8 text-center text-lg leading-relaxed text-head/85 shadow-soft sm:p-10 sm:text-xl">
            {about.mission}
          </blockquote>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {about.values.map((v) => (
              <li key={v.title} className="rounded-card border border-line bg-surface p-7 shadow-soft">
                <IconTile name={v.icon} tone={v.tone} size="lg" />
                <h2 className="mt-6 text-lg font-bold">{v.title}</h2>
                <p className="mt-2 leading-relaxed">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="solutions" aria-labelledby="solutions-title" className="bg-bg-2/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="solutions-title" className="text-center font-display text-3xl font-extrabold sm:text-4xl">
            {about.solutionsTitle}
          </h2>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {about.solutions.map((s) => (
              <li key={s.id} id={s.id} className="rounded-card border border-line bg-surface p-7 shadow-soft">
                <IconTile name={s.icon} tone={s.tone} />
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="team-title" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="team-title" className="text-center font-display text-3xl font-extrabold sm:text-4xl">
            {about.teamTitle}
          </h2>
          <ul className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-3">
            {about.team.map((m, i) => (
              <li key={m.name} className="flex flex-col items-center rounded-card border border-line bg-surface p-7 text-center shadow-soft">
                <span
                  className={`inline-flex size-20 items-center justify-center rounded-full bg-gradient-to-br ${avatarTones[i % avatarTones.length]} font-display text-2xl font-bold text-white shadow-glow`}
                  aria-hidden
                >
                  {initials(m.name)}
                </span>
                <h3 className="mt-5 font-sans text-base font-bold tracking-normal">{m.name}</h3>
                <p className="mt-1 text-sm">{m.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="company-title" className="bg-bg-2/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="company-title" className="text-center font-display text-3xl font-extrabold sm:text-4xl">
            {about.companyTitle}
          </h2>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {about.company.map((c) => (
              <li key={c.id} id={c.id} className="flex flex-col rounded-card border border-line bg-surface p-7 shadow-soft">
                <IconTile name={c.icon} tone="brand" />
                <h3 className="mt-5 text-lg font-bold">{c.title}</h3>
                <p className="mt-2 flex-1 leading-relaxed">{c.body}</p>
                <Button href={c.action.href} variant="outline" size="sm" className="mt-6 w-fit">
                  {c.action.label}
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
