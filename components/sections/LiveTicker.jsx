import { ticker } from "@/lib/content";

function Row({ hidden }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {ticker.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap px-6 text-[15px] font-semibold text-white">
          {t}
          <span aria-hidden className="ml-12 text-white/50">
            ·
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Full-width gradient marquee. Seamless loop (content duplicated), pauses on hover. */
export function LiveTicker() {
  return (
    <section aria-label="Live platform activity" className="group relative overflow-hidden bg-brand-gradient py-4">
      <div aria-hidden className="bg-dots absolute inset-0 opacity-40" />
      <div className="relative flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
