import { RefreshCcw, Sprout } from "lucide-react";
import { therapyPage as t } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionTitle } from "../SectionTitle";
import { Note, Pin, Tape } from "../Paper";
import { CtaBand, FlameList, OtherService, ServiceHero } from "./Shared";
import { ProcessCycle } from "./ProcessCycle";

/** An accordion that opens one list (the "click to open" sections of the therapy page). */
function OpenList({ id, title, subtitle, items }: { id: string; title: string; subtitle?: string; items: readonly string[] }) {
  return (
    <Accordion type="single" collapsible className="reveal">
      <AccordionItem value={id} className="rounded-[1.75rem] border-0 bg-background shadow-[0_18px_40px_-24px_hsl(20_30%_20%/0.35)]">
        <AccordionTrigger className="gap-6 px-6 py-6 text-right hover:no-underline md:px-10 md:py-8 [&>svg]:h-7 [&>svg]:w-7 [&>svg]:text-rose-deep">
          <span>
            <span id={`${id}-title`} className="block font-hand text-[clamp(2rem,4vw,3rem)] font-normal leading-tight">
              {title}
            </span>
            {subtitle && <span className="mt-1 block text-lg font-semibold text-foreground/80 md:text-xl">{subtitle}</span>}
          </span>
        </AccordionTrigger>
        <AccordionContent className="px-6 pb-8 text-[17px] leading-relaxed md:px-10 md:pb-10 md:text-lg">
          <FlameList items={items} className="grid gap-x-10 md:grid-cols-2 md:space-y-0 md:gap-y-4" />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

export function TherapySections() {
  return (
    <>
      <ServiceHero tone="therapy" title={t.title} latin={t.latin}>
        <p className="reveal text-2xl font-semibold leading-snug md:text-[1.75rem]">{noOrphan(t.subtitle)}</p>
        {t.intro.map((p) => (
          <p key={p} className="reveal text-pretty text-foreground/80">{noOrphan(p)}</p>
        ))}
        <p className="reveal font-hand text-[1.75rem] leading-snug text-rose-deep md:text-[2rem]">{noOrphan(t.insight)}</p>
        <p className="reveal border-r-4 border-primary pr-5 font-semibold">{noOrphan(t.about)}</p>
      </ServiceHero>

      {/* באיזה מקרים – opens */}
      <section aria-labelledby="cases-title" className="fit-content bg-background py-12 md:py-24">
        <div className="container max-w-5xl">
          <OpenList id="cases" title={t.cases.title} items={t.cases.items} />
          <div className="mx-auto mt-10 max-w-3xl space-y-3 text-center text-[17px] leading-relaxed text-foreground/80 md:text-lg">
            {t.cases.after.map((p, i) => (
              <p key={p} className={`reveal text-pretty ${i === 0 ? "text-lg font-semibold text-foreground md:text-xl" : ""}`}>{noOrphan(p)}</p>
            ))}
          </div>
        </div>
      </section>

      {/* two approaches */}
      <section aria-labelledby="approaches-title" className="bg-peach/60 py-14 md:py-28">
        <div className="container max-w-5xl text-center">
          <SectionTitle id="approaches-title" className="text-balance">{t.approaches.title}</SectionTitle>
          <p className="reveal mx-auto mt-5 max-w-3xl text-pretty text-[17px] leading-relaxed text-foreground/80 md:text-lg">{noOrphan(t.approaches.intro)}</p>
          <ul className="mt-10 grid grid-cols-2 gap-3 text-right md:mt-14 md:gap-10">
            {t.approaches.items.map((a, i) => {
              const Icon = i === 0 ? RefreshCcw : Sprout;
              return (
                <li key={a.title} className="reveal" style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
                  <Note tilt={i === 0 ? -1.2 : 1.2} className="h-full bg-background px-3.5 pb-5 pt-8 md:px-9 md:pb-9 md:pt-12">
                    <Tape className="-top-3 right-1/2 h-5 w-14 translate-x-1/2 rotate-[-3deg] md:-top-4 md:h-7 md:w-24" />
                    <span aria-hidden className={`flex h-9 w-9 md:h-12 md:w-12 items-center justify-center rounded-full text-white ${i === 0 ? "bg-blush" : "bg-sage"}`}>
                      <Icon className="h-4 w-4 md:h-6 md:w-6" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-3 text-[15px] font-semibold leading-snug md:mt-5 md:text-2xl">{a.title}</h3>
                    <p className="mt-2 text-pretty text-[13px] leading-relaxed text-foreground/80 md:mt-3 md:text-[17px]">{noOrphan(a.text)}</p>
                  </Note>
                </li>
              );
            })}
          </ul>
          <p className="reveal mx-auto mt-10 max-w-3xl text-balance font-hand md:mt-14 text-[clamp(1.75rem,3.4vw,2.5rem)] leading-snug text-rose-deep">{t.approaches.closing}</p>
        </div>
      </section>

      {/* the process */}
      <section aria-labelledby="process-title" className="bg-background py-14 md:py-28">
        <div className="container">
          <div className="text-center">
            <SectionTitle id="process-title">{t.process.title}</SectionTitle>
            <p className="reveal mt-2 text-xl font-medium text-sage-deep md:text-2xl">{t.process.subtitle}</p>
          </div>
          <div className="mt-12 md:mt-8">
            <ProcessCycle steps={t.process.steps} />
          </div>
        </div>
      </section>

      {/* goals – opens */}
      <section aria-labelledby="goals-title" className="fit-content bg-peach/60 py-12 md:py-24">
        <div className="container max-w-5xl">
          <OpenList id="goals" title={t.goals.title} subtitle={t.goals.subtitle} items={t.goals.items} />
          <p className="reveal mx-auto mt-10 max-w-3xl text-balance text-center text-lg font-semibold leading-relaxed md:text-xl">{noOrphan(t.goals.after)}</p>
        </div>
      </section>

      {/* testimonials */}
      <section aria-label="המלצות" className="fit-content bg-background py-12 md:py-24">
        <div className="container">
          <ul className="-mx-5 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto px-5 pb-4 pt-7 [scrollbar-width:none] md:mx-auto md:grid md:max-w-6xl md:snap-none md:grid-cols-3 md:gap-x-7 md:gap-y-12 md:overflow-visible md:px-0 md:pt-6">
            {t.testimonials.map((q, i) => (
              <li key={q.name} className="reveal w-[82%] shrink-0 snap-center md:w-auto" style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
                <figure className="relative rounded-[1.75rem] bg-peach/60 px-6 pb-6 pt-10 md:px-7 md:pb-7 md:pt-12">
                  {/* a soft rounded quotation mark sitting on the card's edge */}
                  <span aria-hidden className="absolute -top-6 right-7 flex h-12 w-12 items-center justify-center rounded-full bg-blush shadow-md">
                    <svg viewBox="0 0 32 24" className="h-5 w-6 fill-white">
                      <path d="M0 24V14.4C0 6.6 4.3 1.8 12.4 0l1.4 3.4C9.4 4.8 7.3 7.4 7 11h6.2V24H0Zm18.2 0V14.4C18.2 6.6 22.5 1.8 30.6 0L32 3.4c-4.4 1.4-6.5 4-6.8 7.6h6.2V24H18.2Z" />
                    </svg>
                  </span>
                  <blockquote className="space-y-3 text-[15px] leading-relaxed md:text-[16.5px] text-foreground/85">
                    {(Array.isArray(q.quote) ? q.quote : [q.quote]).map((p) => (
                      <p key={p} className="text-pretty">{noOrphan(p)}</p>
                    ))}
                  </blockquote>
                  <figcaption className="mt-4 font-semibold text-sage-deep">{q.name}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* what therapy doesn't include */}
      <section aria-labelledby="not-title" className="fit-content bg-peach/60 py-12 md:py-24">
        <div className="container max-w-4xl">
          <div className="reveal">
            <Note tilt={-0.8} className="bg-sand px-5 pb-6 pt-12 md:px-14 md:pb-12 md:pt-14">
              <Pin className="left-1/2 top-5 -translate-x-1/2" />
              <h2 id="not-title" className="text-center font-hand text-[clamp(2.25rem,4.5vw,3.25rem)] leading-tight">{t.not.title}</h2>
              <div className="mt-5 divide-y divide-dashed divide-foreground/15 text-[15.5px] leading-relaxed md:mt-8 md:text-[17px] text-foreground/85 md:text-lg">
                {t.not.paragraphs.map((p) => (
                  <p key={p} className="text-pretty py-3 md:py-4">{noOrphan(p)}</p>
                ))}
              </div>
            </Note>
          </div>
        </div>
      </section>

      <OtherService current="therapy" />
      <CtaBand text={t.cta} />
    </>
  );
}
