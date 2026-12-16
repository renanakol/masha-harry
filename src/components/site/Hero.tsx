import { brand, hero, testimonials as general, therapyPage } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { cn } from "@/lib/utils";
import { Letters } from "./Letters";

const testimonials = [
  ...general,
  ...therapyPage.testimonials.map((t) => ({ name: t.name, quote: Array.isArray(t.quote) ? t.quote.join(" ") : t.quote })),
];

/**
 * First screen, kept short: Masha's garden photo, her name, what she does,
 * "לא צריך לפתור הכל…" and the testimonials running sideways underneath.
 * Phones: the photo on top, the text under it.
 */
export function Hero() {
  const [t1, latin, t2] = brand.taglineParts;
  return (
    <section id="top" aria-labelledby="brand-title" className="relative isolate overflow-hidden bg-[#fdf3ee] md:flex md:min-h-[100dvh] md:items-center">
      <div className="relative h-[42svh] min-h-[280px] md:absolute md:inset-0 md:-z-10 md:h-auto">
        <img
          src="/img/hero.webp"
          alt="מאשה הארי"
          width={964}
          height={768}
          fetchPriority="high"
          className="h-full w-full object-cover object-[22%_center] md:object-[left_center]"
        />
        {/* soft fade into the page */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#fdf3ee] to-transparent md:hidden" />
        <div aria-hidden className="absolute inset-y-0 right-0 w-[62%] bg-gradient-to-l from-[#fdf3ee]/80 via-[#fdf3ee]/45 to-transparent md:hidden" />
        <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[55%] bg-gradient-to-l from-[#fdf3ee] via-[#fdf3ee]/85 to-transparent md:block" />
      </div>

      <div className="container relative pb-12 md:mt-0 md:pb-32 md:pt-36">
        <div className="max-w-[36rem] md:mr-0 md:w-[50%] lg:w-[46%] min-w-0">
          {/* phones: name and line sit on the photo, on the light wall beside Masha */}
          <div className="-mt-[27svh] w-[58%] md:mt-0 md:w-auto">
          <h1 id="brand-title" className="animate-fade-up">
            <span className="animate-fade-up block text-[2.125rem] font-medium leading-none md:text-[clamp(2.5rem,4.6vw,3.75rem)] tracking-normal text-foreground">{brand.name}</span>
            <span className="mt-2 block text-[13.5px] font-medium leading-snug md:mt-3 md:text-[clamp(1.0625rem,1.6vw,1.375rem)] md:leading-normal tracking-[0.03em] text-sage-deep">
              {t1} <bdi dir="ltr" className="whitespace-nowrap">{latin}</bdi> {t2}
            </span>
          </h1>

          <h2 className="letters-load mt-4 text-balance font-hand text-[1.75rem] font-normal leading-[1.05] text-foreground md:mt-8 md:text-[clamp(2.5rem,4.6vw,3.875rem)]">
            <Letters text={noOrphan(hero.title)} />
          </h2>
          </div>

          {/* testimonials, running sideways (pause on hover) */}
          <div
            aria-label="המלצות"
            role="region"
            dir="ltr"
            className="marquee mt-7 animate-fade-up overflow-hidden [animation-delay:400ms] [mask-image:linear-gradient(to_left,transparent,#000_8%,#000_92%,transparent)] md:mt-14"
          >
            <ul className="marquee-track flex w-max items-stretch">
              {[...testimonials, ...testimonials].map((t, idx) => (
                <li
                  key={idx}
                  dir="rtl"
                  aria-hidden={idx >= testimonials.length}
                  className={cn("ml-4 shrink-0 rounded-sm bg-background/90 px-4 py-3 md:px-5 md:py-4 shadow-sm ring-1 ring-foreground/5", t.quote.length > 300 ? "w-[19rem] md:w-[27rem]" : "w-[15rem] md:w-[20rem]")}
                >
                  <figure className="flex h-full flex-col justify-between gap-3">
                    <blockquote className="text-[13.5px] italic leading-relaxed md:text-[14.5px] text-foreground/85">"{noOrphan(t.quote)}"</blockquote>
                    <figcaption className="text-sm font-semibold text-foreground">{t.name}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
