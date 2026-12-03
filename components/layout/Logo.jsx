import Image from "next/image";
import Link from "next/link";
import logo from "@/public/brand/logo.png";
import logoMark from "@/public/brand/logo-mark.png";
import { cn } from "@/lib/utils";

/** Tuitx "T" brand mark (square). */
export function LogoMark({ className, size = 40 }) {
  return (
    <Image
      src={logoMark}
      alt="Tuitx"
      width={size}
      height={size}
      className={cn("h-auto select-none dark:brightness-125", className)}
      style={{ width: size }}
      priority
    />
  );
}

/** Full Tuitx logo (mark + wordmark), linking home. */
export function Logo({ className, onClick, height = 34 }) {
  const width = Math.round((logo.width / logo.height) * height);
  return (
    <Link href="/" onClick={onClick} aria-label="Tuitx home" className={cn("inline-flex shrink-0 items-center", className)}>
      <Image
        src={logo}
        alt="Tuitx"
        width={width}
        height={height}
        className="select-none dark:brightness-[1.35]"
        style={{ width, height }}
        priority
      />
    </Link>
  );
}
