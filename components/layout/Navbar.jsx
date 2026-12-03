"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { nav } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Button, handleHashLink } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageMenu } from "./LanguageMenu";
import { MobileMenu } from "./MobileMenu";

/**
 * Sticky navbar. At the top it is a full-width transparent bar; after 20px of scroll it
 * morphs into a centred floating glass pill. Hamburger + full-screen menu below 960px.
 */
export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // The menu is "open on" a path, so navigating anywhere closes it automatically.
  const [openOn, setOpenOn] = useState(null);
  const menuOpen = openOn === pathname;
  const closeMenu = useCallback(() => setOpenOn(null), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 px-3 transition-[padding] duration-500 ease-[cubic-bezier(.22,1,.36,1)] sm:px-4",
          scrolled ? "pt-3" : "pt-0",
        )}
      >
        <nav
          aria-label="Main"
          className={cn(
            "mx-auto flex items-center justify-between gap-4 border transition-[max-width,padding,border-radius,background-color,box-shadow,border-color] duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
            scrolled
              ? "glass max-w-[1120px] rounded-[22px] py-2 pl-4 pr-2 shadow-lift min-[960px]:rounded-pill"
              : "max-w-7xl rounded-none border-transparent px-1 py-4 sm:px-3",
          )}
        >
          <Logo />

          <ul className="hidden items-center gap-1 min-[960px]:flex">
            {nav.links.map((l) => {
              const active = l.href === pathname;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={(e) => handleHashLink(e, l.href)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-pill px-3.5 py-2 text-[15px] font-medium transition-colors hover:bg-brand/[0.06] hover:text-head",
                      active ? "text-head" : "text-muted",
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-2 min-[960px]:flex">
            <LanguageMenu />
            <ThemeToggle />
            <Link
              href={nav.login.href}
              className="px-3 text-[15px] font-semibold text-head transition-colors hover:text-brand"
            >
              {nav.login.label}
            </Link>
            <Button href={nav.cta.href} size="md" className={cn(scrolled && "rounded-pill")}>
              {nav.cta.label}
            </Button>
          </div>

          <div className="flex items-center gap-2 min-[960px]:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpenOn(pathname)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="inline-flex size-10 items-center justify-center rounded-btn border border-line bg-surface/70 text-head"
            >
              <Menu className="size-5" aria-hidden />
            </button>
          </div>
        </nav>
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
