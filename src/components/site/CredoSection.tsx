import { credo } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { Lead, SectionTitle } from "./SectionTitle";
import { Note, Pin } from "./Paper";
import { FlameBadge, FlameIcon } from "./SiteIcons";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

/**
 * "האני מאמין שלי" (new copy). No photo – it sits between two sections that
 * have one. On wide screens the title, opening and question sit on one side
 * with the pinned note below them; the rest of the text runs beside them.
 */
export function CredoSection() {
  return (
    <section id="credo" aria-labelledby="credo-title" className="bg-background pb-20 pt-10 md:pb-28 md:pt-14">
      <div className="container grid gap-10 md:grid-cols-[0.95fr_1.05fr] md:grid-rows-[auto_auto] md:gap-x-16 md:gap-y-12 lg:gap-x-24">
        {/* right: title, opening and the question */}
        <div className="space-y-6 md:col-start-1 md:row-start-1 md:self-end">
          <SectionTitle id="credo-title" className="text-rose-deep">
            {credo.title}
          </SectionTitle>
          <p className="reveal text-lg leading-relaxed text-foreground/80 md:text-xl">{noOrphan(credo.opening)}</p>
          <blockquote className="reveal relative pr-12 text-[clamp(1.5rem,2.6vw,2.125rem)] font-semibold leading-snug text-foreground md:pr-14">
            <FlameBadge className="absolute right-0 top-1 h-9 w-9 bg-primary/90 md:h-10 md:w-10" />
            {noOrphan(credo.question)}
          </blockquote>
        </div>

        {/* left: the body, with a quiet margin line like a notebook page */}
        <div className="space-y-5 text-[17px] leading-[1.8] text-foreground/80 md:col-start-2 md:row-span-2 md:row-start-1 md:self-center md:border-r-2 md:border-sand md:pr-10 md:text-[1.1875rem] lg:pr-14">
          {/* each paragraph: the first sentence is the trigger, the rest opens below */}
          <Accordion type="single" collapsible className="reveal">
            {credo.paragraphs.map((p, i) => {
              const cut = p.indexOf(". ");
              return (
                <AccordionItem key={p} value={`c${i}`} className="border-b-2 border-dashed border-foreground/10">
                  <AccordionTrigger className="gap-4 py-4 text-right text-[17px] font-semibold leading-snug text-foreground hover:no-underline md:text-[1.1875rem] [&>svg]:shrink-0">
                    <span className="flex items-center gap-4">
                      <FlameIcon className="h-7 w-5 shrink-0 text-rose-deep md:h-8 md:w-6" />
                      <span className="text-pretty">{noOrphan(p.slice(0, cut + 1))}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pr-9 text-[17px] leading-[1.8] text-foreground/80 md:pr-10 md:text-[1.1875rem]">
                    <p className="text-pretty">{noOrphan(p.slice(cut + 2))}</p>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>

          <p className="reveal !mt-9 !mb-4 text-[clamp(1.5rem,2.4vw,2rem)] leading-tight">
            <span className="font-semibold text-foreground">{credo.highlight.ask}</span>{" "}
            <span className="font-hand text-[1.5em] text-rose-deep">{noOrphan(credo.highlight.answer)}</span>
          </p>

          <p className="reveal text-pretty">
            <Lead text={credo.why} />
          </p>
        </div>

        {/* closing lines on a pinned note (brand book): right under the question on
            wide screens, at the end of the text on phones (reading order) */}
        <div className="reveal md:col-start-1 md:row-start-2 md:self-start md:pl-6 lg:pl-12">
          <Note tilt={-1.5} className="space-y-2 bg-sand px-6 pb-7 pt-10 text-lg md:px-9 md:pb-9 md:pt-12 md:text-xl">
            <Pin className="left-1/2 top-3 -translate-x-1/2" />
            <p className="font-semibold">{noOrphan(credo.closing.first)}</p>
            <p className="text-foreground/75">{noOrphan(credo.closing.aside)}</p>
            <p className="font-semibold">{noOrphan(credo.closing.last)}</p>
          </Note>
        </div>
      </div>
    </section>
  );
}
