import { Plus } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FlameIcon } from "./SiteIcons";
import { howIWork } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { SectionTitle } from "./SectionTitle";

/**
 * "איך אני עובדת – שני מומחים בחדר אחד": the two experts as two paper notes
 * (what I bring + what you bring) as one card, then the rest of the text as an accordion with flames.
 */
const flameColors = ["text-rose-deep"];

// trigger = the first sentence (or, for a one-sentence paragraph, up to the first comma); the rest opens below
function split(p: string) {
  const dot = p.indexOf(". ");
  if (dot > 0 && dot < p.length - 2) return [p.slice(0, dot + 1), p.slice(dot + 2)];
  const comma = p.indexOf(", ");
  return [p.slice(0, comma), p.slice(comma + 2)];
}

export function HowIWorkSection({ page = false }: { page?: boolean }) {
  return (
    <section id="how" aria-labelledby="how-title" className={page ? "bg-background pb-14 pt-24 md:pb-28 md:pt-40" : "bg-background py-14 md:py-28"}>
      <div className="container">
        <div className="text-center">
          <SectionTitle id="how-title" as={page ? "h1" : "h2"}>{howIWork.title}</SectionTitle>
          <p className="reveal mt-2 text-xl font-medium text-sage-deep md:text-2xl">{howIWork.subtitle}</p>
        </div>

        {/* the two experts: one card, two equal halves joined by a "+" */}
        <div className="reveal relative mx-auto mt-10 grid max-w-4xl grid-cols-2 overflow-hidden rounded-[1.5rem] shadow-[0_18px_44px_-28px_hsl(20_30%_20%/0.45)] md:mt-14 md:rounded-[2rem]">
          <p className="flex items-center justify-center bg-blush/25 px-4 py-7 text-center text-[14px] font-medium md:px-12 md:py-14 md:text-xl leading-relaxed">
            {noOrphan(howIWork.me)}
          </p>
          <p className="flex items-center justify-center bg-sage/25 px-4 py-7 text-center text-[14px] font-semibold md:px-12 md:py-14 md:text-xl leading-relaxed">
            {noOrphan(howIWork.you)}
          </p>
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 z-10 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 md:h-12 md:w-12 items-center justify-center rounded-full bg-background text-rose-deep shadow-md ring-4 ring-background/60"
          >
            <Plus className="h-4 w-4 md:h-6 md:w-6" strokeWidth={2.5} />
          </span>
        </div>

        <Accordion type="single" collapsible defaultValue="p0" className="reveal mx-auto mt-10 max-w-3xl md:mt-16">
          {howIWork.paragraphs.map((p, i) => {
            const [head, rest] = split(p);
            return (
              <AccordionItem key={p} value={`p${i}`} className="border-b-2 border-dashed border-foreground/10">
                <AccordionTrigger className="gap-4 py-5 text-right text-lg font-semibold leading-snug hover:no-underline md:text-xl [&>svg]:shrink-0">
                  <span className="flex items-center gap-4">
                    <FlameIcon className={`h-8 w-6 shrink-0 md:h-9 md:w-7 ${flameColors[i % flameColors.length]}`} />
                    <span className="text-pretty">{noOrphan(head)}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pr-10 text-[17px] leading-[1.8] text-foreground/80 md:pr-11 md:text-lg">
                  <p className="text-pretty">{noOrphan(rest)}</p>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </section>
  );
}
