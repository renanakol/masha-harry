import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { aboutPage, aboutRoute, testimonials as general, therapyPage } from "@/content/site";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "./SectionTitle";
import { Hello } from "./Hello";
import { noOrphan } from "@/lib/typography";
import { cn } from "@/lib/utils";
import { VideoPlaceholder } from "./VideoPlaceholder";

const testimonials = [
  ...general,
  ...therapyPage.testimonials.map((t) => ({ name: t.name, quote: Array.isArray(t.quote) ? t.quote.join(" ") : t.quote })),
];

/**
 * Second screen: Masha's video (a mock-up until she films it) with the
 * testimonials beside it – one at a time, sliding sideways (white box, name,
 * dots and arrows, like the old hero carousel). Swipe on phones.
 */
export function VoicesSection() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;
  const go = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => go(1), 7000);
    return () => window.clearInterval(t);
  }, [paused, go]);

  return (
    <section id="voices" aria-labelledby="about-teaser-title" className="bg-peach/60 py-20 md:py-24">
      <div className="container grid max-w-6xl items-center gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        {/* Masha's video – pass src="/video/…mp4" when it's ready */}
        <VideoPlaceholder label="סרטון של מאשה" className="reveal max-w-[17rem] md:max-w-[19rem]" />

        <div className="min-w-0">
        {/* a short "בואו נכיר", leading to the full page */}
        <div className="space-y-3">
          <SectionTitle id="about-teaser-title" className="text-rose-deep">{aboutPage.title}</SectionTitle>
          <p className="reveal text-pretty text-lg leading-relaxed text-foreground/80 md:text-xl md:leading-relaxed">
            <Hello />
          </p>
          {/* on the left, at the end of the hello */}
          <div className="reveal !mt-4 flex justify-end">
            <Button asChild className="gap-2 rounded-full px-6">
              <Link to={aboutRoute}>
                {aboutPage.title}
                <ArrowLeft aria-hidden className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div
          className="reveal relative mt-12 min-w-0 md:px-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; setPaused(true); }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) go(dx > 0 ? 1 : -1); // RTL: swipe right = next
            touchX.current = null;
          }}
          aria-roledescription="carousel"
        >
          <button type="button" onClick={() => go(-1)} aria-label="ההמלצה הקודמת"
            className="absolute right-0 top-[45%] z-10 hidden -translate-y-1/2 rounded-full p-2 text-foreground/40 transition-colors hover:text-foreground md:block">
            <ChevronRight className="h-7 w-7" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="ההמלצה הבאה"
            className="absolute left-0 top-[45%] z-10 hidden -translate-y-1/2 rounded-full p-2 text-foreground/40 transition-colors hover:text-foreground md:block">
            <ChevronLeft className="h-7 w-7" />
          </button>

          <div className="overflow-hidden">
            <ul className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(${i * 100}%)` }}>
              {testimonials.map((t, idx) => (
                <li key={t.name} aria-hidden={idx !== i} className="flex w-full shrink-0 flex-col justify-center px-1">
                  <figure>
                    <blockquote
                      className={cn(
                        "rounded-sm bg-background px-6 py-6 text-center italic leading-[1.55] text-foreground shadow-sm md:px-8 md:py-7",
                        t.quote.length > 260 ? "text-[clamp(1rem,1.25vw,1.125rem)]" : t.quote.length > 180 ? "text-[clamp(1.0625rem,1.5vw,1.3125rem)]" : "text-[clamp(1.125rem,1.8vw,1.5rem)]",
                      )}
                    >
                      "{noOrphan(t.quote)}"
                    </blockquote>
                    <figcaption className="mt-5 text-center text-lg font-semibold text-foreground">{t.name}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex justify-center gap-2">
            {testimonials.map((t, idx) => (
              <button key={t.name} type="button" onClick={() => setI(idx)} aria-label={`המלצה ${idx + 1}`} aria-current={idx === i}
                className={cn("h-2 w-2 rounded-full transition-colors", idx === i ? "bg-foreground" : "bg-foreground/25 hover:bg-foreground/50")} />
            ))}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
