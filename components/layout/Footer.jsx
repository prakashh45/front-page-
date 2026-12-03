import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footer, site } from "@/lib/content";
import { Logo } from "./Logo";
import { FooterWordmark } from "./FooterWordmark";

export function Footer() {
  return (
    <footer className="relative mt-auto border-t border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_2.6fr]">
        <div className="flex flex-col gap-5">
          <Logo />
          <p className="max-w-sm leading-relaxed">{site.tagline}</p>
          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 transition-colors hover:text-head">
                <Mail className="size-4 text-brand" aria-hidden />
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="inline-flex items-center gap-2.5 transition-colors hover:text-head">
                <Phone className="size-4 text-brand" aria-hidden />
                {site.phone}
              </a>
            </li>
            <li className="inline-flex items-center gap-2.5">
              <MapPin className="size-4 text-brand" aria-hidden />
              {site.address}
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="font-sans text-sm font-bold tracking-normal text-head">{col.title}</h2>
              <ul className="mt-4 flex flex-col gap-3 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="transition-colors hover:text-brand">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      {/* Giant brand wordmark */}
      <FooterWordmark />
      <div className="relative border-t border-line">
        <p className="mx-auto max-w-7xl px-4 py-6 text-center text-sm sm:px-6">{site.copyright}</p>
      </div>
    </footer>
  );
}
