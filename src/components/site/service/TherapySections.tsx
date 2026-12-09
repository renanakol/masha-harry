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
      <section aria-labelledby="cases-title" className="fit-content bg-background py-20 md:py-24">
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
      <section aria-labelledby="approaches-title" className="bg-blush/15 py-20 md:py-28">
        <div className="container max-w-5xl text-center">
          <SectionTitle id="approaches-title" className="text-balance">{t.approaches.title}</SectionTitle>
          <p className="reveal mx-auto mt-5 max-w-3xl text-pretty text-[17px] leading-relaxed text-foreground/80 md:text-lg">{noOrphan(t.approaches.intro)}</p>
          <ul className="mt-14 grid gap-12 text-right md:grid-cols-2 md:gap-10">
            {t.approaches.items.map((a, i) => {
              const Icon = i === 0 ? RefreshCcw : Sprout;
              return (
                <li key={a.title} className="reveal" style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
                  <Note tilt={i === 0 ? -1.2 : 1.2} className="h-full bg-background px-7 pb-9 pt-12 md:px-9">
                    <Tape className="-top-4 right-1/2 translate-x-1/2 rotate-[-3deg]" />
                    <span aria-hidden className={`flex h-12 w-12 items-center justify-center rounded-full text-white ${i === 0 ? "bg-blush" : "bg-sage"}`}>
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-5 text-xl font-semibold md:text-2xl">{a.title}</h3>
                    <p className="mt-3 text-pretty text-[17px] leading-relaxed text-foreground/80">{noOrphan(a.text)}</p>
                  </Note>
                </li>
              );
            })}
          </ul>
          <p className="reveal mx-auto mt-14 max-w-3xl text-balance font-hand text-[clamp(1.75rem,3.4vw,2.5rem)] leading-snug text-rose-deep">{t.approaches.closing}</p>
        </div>
      </section>

      {/* the process */}
      <section aria-labelledby="process-title" className="bg-background py-20 md:py-28">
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
      <section aria-labelledby="goals-title" className="fit-content bg-blush/15 py-20 md:py-24">
        <div className="container max-w-5xl">
          <OpenList id="goals" title={t.goals.title} subtitle={t.goals.subtitle} items={t.goals.items} />
          <p className="reveal mx-auto mt-10 max-w-3xl text-balance text-center text-lg font-semibold leading-relaxed md:text-xl">{noOrphan(t.goals.after)}</p>
        </div>
      </section>

      {/* testimonials */}
      <section aria-label="המלצות" className="fit-content bg-background py-20 md:py-24">
        <div className="container">
          <ul className="mx-auto grid max-w-6xl items-start gap-7 md:grid-cols-3">
            {t.testimonials.map((q, i) => (
              <li key={q.name} className="reveal" style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
                <figure className="rounded-[1.75rem] bg-blush/15 px-7 pb-7 pt-6">
                  <span aria-hidden className="block font-hand text-6xl leading-none text-rose-deep/60">"</span>
                  <blockquote className="space-y-3 text-[16.5px] leading-relaxed text-foreground/85">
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
      <section aria-labelledby="not-title" className="fit-content bg-background py-20 md:py-24">
        <div className="container max-w-4xl">
          <div className="reveal">
            <Note tilt={-0.8} className="bg-sand px-7 pb-10 pt-14 md:px-14 md:pb-12">
              <Pin className="left-1/2 top-5 -translate-x-1/2" />
              <h2 id="not-title" className="text-center font-hand text-[clamp(2.25rem,4.5vw,3.25rem)] leading-tight">{t.not.title}</h2>
              <div className="mt-8 divide-y divide-dashed divide-foreground/15 text-[17px] leading-relaxed text-foreground/85 md:text-lg">
                {t.not.paragraphs.map((p) => (
                  <p key={p} className="text-pretty py-4">{noOrphan(p)}</p>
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
