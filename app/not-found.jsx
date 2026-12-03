import { notFound } from "@/lib/content";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-4 pb-16 pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <div className="absolute left-1/2 top-1/3 size-[420px] -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]" />
      </div>
      <div className="relative flex flex-col items-center text-center">
        <p className="text-gradient-flow animate-float font-display text-[8rem] font-extrabold leading-none sm:text-[11rem]">
          {notFound.code}
        </p>
        <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">{notFound.title}</h1>
        <p className="mt-3 max-w-md text-lg">{notFound.body}</p>
        <Button href={notFound.cta.href} size="lg" className="mt-9">
          {notFound.cta.label}
        </Button>
      </div>
    </section>
  );
}
