import { credo } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { SectionTitle } from "./SectionTitle";

/**
 * "האני מאמין שלי" (new copy). No photo – it sits between two sections that
 * have one. On wide screens the title, opening and question stay pinned on
 * one side while the rest of the text scrolls beside them.
 */
export function CredoSection() {
  return (
    <section id="credo" aria-labelledby="credo-title" className="bg-background py-20 md:py-28">
      <div className="container grid gap-10 md:grid-cols-[0.95fr_1.05fr] md:gap-16 lg:gap-24">
        <div className="space-y-6 md:sticky md:top-28 md:self-start">
          <SectionTitle id="credo-title" className="text-primary">
            {credo.title}
          </SectionTitle>
          <p className="reveal text-lg leading-relaxed text-foreground/85 md:text-xl">{noOrphan(credo.opening)}</p>
          <blockquote className="reveal relative pr-8 text-[clamp(1.5rem,2.6vw,2.125rem)] font-semibold leading-snug text-foreground">
            <span aria-hidden className="absolute -top-3 right-0 font-hand text-6xl leading-none text-primary/70">
              ״
            </span>
            {noOrphan(credo.question)}
          </blockquote>
        </div>

        <div className="max-w-[60ch] space-y-6 text-[17px] leading-relaxed md:pt-4 md:text-lg">
          {credo.paragraphs.map((p) => (
            <p key={p} className="reveal text-pretty">
              {noOrphan(p)}
            </p>
          ))}

          <p className="reveal py-2 text-[clamp(1.5rem,2.4vw,2rem)] leading-tight">
            <span className="font-semibold text-foreground">{credo.highlight.ask}</span>{" "}
            <span className="font-hand text-[1.5em] text-primary">{noOrphan(credo.highlight.answer)}</span>
          </p>

          <p className="reveal text-pretty">{noOrphan(credo.why)}</p>

          <div className="reveal space-y-2 rounded-[2rem] bg-peach/70 p-6 text-lg md:p-8 md:text-xl">
            <p className="font-semibold">{noOrphan(credo.closing.first)}</p>
            <p className="text-foreground/75">{noOrphan(credo.closing.aside)}</p>
            <p className="border-r-4 border-primary pr-4 font-semibold">{noOrphan(credo.closing.last)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
