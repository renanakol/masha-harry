import { noOrphan } from "@/lib/typography";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { brand, testimonials as general, therapyPage } from "@/content/site";

// the carousel shows the general testimonials and the therapy ones
const testimonials = [
  ...general,
  ...therapyPage.testimonials.map((t) => ({ name: t.name, quote: Array.isArray(t.quote) ? t.quote.join(" ") : t.quote })),
];
import { cn } from "@/lib/utils";
import { Letters } from "./Letters";

/**
 * Hero – original garden photo; big brand title on the right with the
 * testimonials carousel (white box, name and dots) below it.
 */
export function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;
  const go = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const t = window.setInterval(() => go(1), 6000);
    return () => window.clearInterval(t);
  }, [paused, go]);

  return (
    <section
      id="top"
      aria-labelledby="brand-title"
      className="relative isolate flex min-h-[100dvh] items-end overflow-hidden md:items-center"
    >
      <img
        src="/img/hero.webp"
        alt=""
        aria-hidden
        width={964}
        height={768}
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[30%_center] md:object-center"
      />
      {/* light veil so the quote stays readable on small screens */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-background/70 via-transparent to-transparent md:hidden"
      />

      <div className="container flex justify-start pb-10 pt-24 md:pb-0 md:pt-24">
        <div className="w-full md:w-[46%] lg:w-[40%]">
          <h1
            id="brand-title"
            className="mb-8 animate-fade-up text-center md:mb-10 md:[@media(max-height:780px)]:mb-5"
          >
            <span className="letters-load block font-hand text-[clamp(3.5rem,7vw,6rem)] leading-none md:[@media(max-height:780px)]:text-[4.25rem] text-foreground">
              <Letters text={brand.name} />
            </span>
            <span className="mt-3 block text-[clamp(1.125rem,1.8vw,1.5rem)] font-medium tracking-[0.04em] text-sage-deep">
              {brand.tagline}
            </span>
          </h1>
          <div
            className="relative w-full"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            aria-roledescription="carousel"
          >
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="ההמלצה הקודמת"
              className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 translate-x-full rounded-full p-2 text-foreground/40 transition-colors hover:text-foreground md:block"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="ההמלצה הבאה"
              className="absolute -left-2 top-1/2 z-10 hidden -translate-x-full -translate-y-1/2 rounded-full p-2 text-foreground/40 transition-colors hover:text-foreground md:block"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <div className="grid">
              {testimonials.map((t, idx) => (
                <figure
                  key={t.name}
                  aria-hidden={idx !== i}
                  className={cn(
                    "col-start-1 row-start-1 transition-opacity duration-700",
                    idx === i ? "opacity-100" : "pointer-events-none opacity-0",
                  )}
                >
                  <blockquote className={cn("rounded-sm bg-background/90 px-6 py-6 text-center italic leading-[1.5]", t.quote.length > 260 ? "text-[clamp(1rem,1.35vw,1.25rem)]" : t.quote.length > 200 ? "text-[clamp(1.125rem,1.7vw,1.5rem)]" : "text-[clamp(1.25rem,2.1vw,1.875rem)]", "text-foreground shadow-sm backdrop-blur-sm md:px-8 md:[@media(max-height:780px)]:py-4")}>
                    "{noOrphan(t.quote)}"
                  </blockquote>
                  <figcaption className="mt-6 md:[@media(max-height:780px)]:mt-3 text-center text-lg font-semibold text-foreground">
                    {t.name}
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="mt-6 flex justify-center gap-2">
              {testimonials.map((t, idx) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setI(idx)}
                  aria-label={`המלצה ${idx + 1}`}
                  aria-current={idx === i}
                  className={cn(
                    "h-2 w-2 rounded-full transition-colors",
                    idx === i
                      ? "bg-foreground"
                      : "bg-foreground/25 hover:bg-foreground/50",
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
