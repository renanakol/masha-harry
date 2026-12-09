import { Plus } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FlameIcon } from "./SiteIcons";
import { howIWork } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { SectionTitle } from "./SectionTitle";
import { Note, Pin, Tape } from "./Paper";

/**
 * "איך אני עובדת – שני מומחים בחדר אחד": the two experts as two paper notes
 * (what I bring + what you bring), then the rest of the text as an accordion with flames.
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
    <section id="how" aria-labelledby="how-title" className={page ? "bg-background pb-20 pt-32 md:pb-28 md:pt-40" : "bg-background py-20 md:py-28"}>
      <div className="container">
        <div className="text-center">
          <SectionTitle id="how-title" as={page ? "h1" : "h2"}>{howIWork.title}</SectionTitle>
          <p className="reveal mt-2 text-xl font-medium text-sage-deep md:text-2xl">{howIWork.subtitle}</p>
        </div>

        {/* the two experts */}
        <div className="relative mx-auto mt-14 grid max-w-4xl items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="reveal">
            <Note tilt={-1.5} className="bg-sand px-7 pb-8 pt-11 text-lg font-medium leading-relaxed md:text-xl">
              <Pin className="left-1/2 top-3.5 -translate-x-1/2" />
              {noOrphan(howIWork.me)}
            </Note>
          </div>
          <span
            aria-hidden
            className="mx-auto -my-4 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md md:absolute md:left-1/2 md:top-1/2 md:z-20 md:m-0 md:-translate-x-1/2 md:-translate-y-1/2"
          >
            <Plus className="h-5 w-5" strokeWidth={2.5} />
          </span>
          <div className="reveal">
            <Note tilt={1.5} className="bg-background px-7 pb-9 pt-11 text-lg font-semibold leading-relaxed md:text-xl">
              <Tape className="-top-4 right-1/2 translate-x-1/2 rotate-[3deg]" />
              {noOrphan(howIWork.you)}
            </Note>
          </div>
        </div>

        <Accordion type="single" collapsible defaultValue="p0" className="reveal mx-auto mt-16 max-w-3xl">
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
