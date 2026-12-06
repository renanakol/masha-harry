import { credo } from "@/content/site";
import { noOrphan } from "@/lib/typography";
import { SectionTitle } from "./SectionTitle";
import { Note, Pin } from "./Paper";
import { FlameBadge } from "./SiteIcons";

/**
 * "האני מאמין שלי" (new copy). No photo – it sits between two sections that
 * have one. On wide screens the title, opening and question sit on one side
 * with the pinned note below them; the rest of the text runs beside them.
 */
export function CredoSection() {
  return (
    <section id="credo" aria-labelledby="credo-title" className="bg-background py-20 md:py-28">
      <div className="container grid gap-10 md:grid-cols-[0.95fr_1.05fr] md:gap-16 lg:gap-24">
        <div className="space-y-6 md:col-start-1 md:row-start-1">
          <SectionTitle id="credo-title" className="text-primary">
            {credo.title}
          </SectionTitle>
          <p className="reveal text-lg leading-relaxed text-foreground/85 md:text-xl">{noOrphan(credo.opening)}</p>
          <blockquote className="reveal relative pr-12 text-[clamp(1.5rem,2.6vw,2.125rem)] font-semibold leading-snug text-foreground md:pr-14">
            <FlameBadge className="absolute right-0 top-1 h-9 w-9 bg-primary/90 md:h-10 md:w-10" />
            {noOrphan(credo.question)}
          </blockquote>
        </div>

        <div className="max-w-[60ch] space-y-6 text-[17px] leading-relaxed md:col-start-2 md:row-span-2 md:row-start-1 md:pt-4 md:text-lg">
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

        </div>

          {/* closing lines on a pinned note (brand book): under the question on wide
              screens, at the end of the text on phones (reading order) */}
          <div className="reveal md:col-start-1 md:row-start-2 md:self-end md:pl-4 lg:pl-10">
            <Note tilt={-1.2} className="space-y-2 bg-sand px-6 pb-7 pt-10 text-lg md:px-9 md:pb-9 md:pt-12 md:text-xl">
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
