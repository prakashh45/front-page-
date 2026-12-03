import Link from "next/link";
import { legal } from "@/lib/content";

export const metadata = {
  title: "Legal",
  description: "Tuitx privacy policy, terms & conditions, refund policy and cookie policy.",
  alternates: { canonical: "/legal" },
  openGraph: { title: "Tuitx Legal", url: "/legal" },
};

export default function LegalPage() {
  return (
    <section className="pb-24 pt-36">
      <div className="mx-auto grid max-w-5xl gap-12 px-4 sm:px-6 lg:grid-cols-[220px_1fr]">
        <nav aria-label="Legal sections" className="lg:sticky lg:top-28 lg:self-start">
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {legal.sections.map((s) => (
              <li key={s.id}>
                <Link
                  href={`#${s.id}`}
                  className="block rounded-lg px-3 py-2 text-sm font-semibold transition-colors hover:bg-bg-2 hover:text-head"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h1 className="font-display text-4xl font-extrabold sm:text-5xl">{legal.title}</h1>
          <p className="mt-3 text-sm">{legal.updated}</p>
          <div className="mt-10 flex flex-col gap-6">
            {legal.sections.map((s) => (
              <article key={s.id} id={s.id} className="rounded-card border border-line bg-surface p-7 shadow-soft sm:p-9">
                <h2 className="text-2xl font-bold">{s.title}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p} className="mt-4 leading-relaxed">
                    {p}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
